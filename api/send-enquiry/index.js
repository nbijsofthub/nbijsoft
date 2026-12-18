const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

function loadLocalEnv() {
  const candidates = [
    path.join(__dirname, '..', '..', '.env.local'),
    path.join(__dirname, '..', '.env.local'),
    path.join(process.cwd(), '.env.local'),
  ];

  for (const file of candidates) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      for (const line of content.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq = trimmed.indexOf('=');
        if (eq === -1) continue;
        const key = trimmed.slice(0, eq).trim();
        let value = trimmed.slice(eq + 1).trim();
        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1);
        }
        if (!(key in process.env) && value) {
          process.env[key] = value;
        }
      }
      break;
    } catch {
      continue;
    }
  }
}

function respond(context, status, body) {
  context.res = {
    status,
    headers: { 'Content-Type': 'application/json' },
    body,
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async function (context, req) {
  loadLocalEnv();

  let data = req.body || {};
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch {
      data = {};
    }
  }

  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const phone = String(data.phone || '').trim();
  const service = String(data.service || '').trim();
  const message = String(data.message || '').trim();

  if (
    !name ||
    name.length > 100 ||
    !EMAIL_RE.test(email) ||
    email.length > 254 ||
    phone.replace(/\D/g, '').length < 10 ||
    phone.length > 30 ||
    !service ||
    service.length > 200 ||
    message.length < 20 ||
    message.length > 5000
  ) {
    respond(context, 400, { success: false, message: 'Please fill the enquiry form correctly.' });
    return;
  }

  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpHost = (process.env.SMTP_HOST || '').trim();
  const smtpPort = Number(process.env.SMTP_PORT || '587');
  const smtpSecureSetting = (process.env.SMTP_SECURE || '').trim().toLowerCase();
  const smtpTo = (process.env.SMTP_TO || smtpUser).trim();

  if (
    !smtpHost ||
    !smtpUser ||
    !smtpPass ||
    !smtpTo ||
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65535 ||
    (smtpSecureSetting && smtpSecureSetting !== 'true' && smtpSecureSetting !== 'false')
  ) {
    context.log.error('SMTP settings are missing or invalid.');
    respond(context, 503, { success: false, message: 'Email delivery is not configured yet.' });
    return;
  }

  const smtpSecure = smtpSecureSetting ? smtpSecureSetting === 'true' : smtpPort === 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: { user: smtpUser, pass: smtpPass },
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });

  const text = [
    'Hello nBijSoft Digital Solutions,',
    '',
    'You have a new enquiry from your website (nbijsoft.com):',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Service Interested: ${service}`,
    '',
    'Project Details:',
    message,
    '',
    'Please contact me regarding this enquiry. Thank you!',
  ].join('\n');

  try {
    const confirmationText = [
      `Hello ${name},`,
      '',
      'Thank you for contacting nBijSoft Digital Solutions.',
      'We have received your enquiry and will get back to you within 24 hours.',
      '',
      `Service Interested: ${service}`,
      `Phone: ${phone}`,
      '',
      'Your Project Details:',
      message,
      '',
      '— nBijSoft Digital Solutions',
      'https://nbijsoft.com',
    ].join('\n');

    const deliveries = await Promise.allSettled([
      transporter.sendMail({
        from: `"nBijSoft Website" <${smtpUser}>`,
        to: smtpTo,
        replyTo: email,
        subject: `New Enquiry from nbijsoft.com: ${service}`,
        text,
      }),
      transporter.sendMail({
        from: `"nBijSoft Digital Solutions" <${smtpUser}>`,
        to: email,
        subject: 'We have received your enquiry — nBijSoft Digital Solutions',
        text: confirmationText,
      }),
    ]);

    const deliveryErrors = deliveries.flatMap((delivery) => {
      if (delivery.status === 'rejected') return [delivery.reason];

      const { accepted = [], rejected = [] } = delivery.value;
      if (accepted.length === 0 || rejected.length > 0) {
        return [new Error(`SMTP accepted ${accepted.length} recipient(s) and rejected ${rejected.length}.`)];
      }

      return [];
    });

    if (deliveryErrors.length > 0) {
      throw new AggregateError(deliveryErrors, 'SMTP did not accept all enquiry emails.');
    }

    context.log.info('Enquiry notification and visitor confirmation were accepted by SMTP.');
    respond(context, 200, { success: true });
  } catch (error) {
    const errorMessage = error instanceof AggregateError
      ? error.errors.map((reason) => reason instanceof Error ? reason.message : String(reason)).join('; ')
      : error && error.message ? error.message : String(error);
    context.log.error('Failed to send enquiry email:', errorMessage);
    respond(context, 502, { success: false, message: 'Failed to send email. Please try again or contact us on WhatsApp.' });
  }
};
