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

function firstEnv(...names) {
  for (const name of names) {
    if (process.env[name]) return process.env[name];
  }
  return '';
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

  const smtpUser = (
    firstEnv('SMTP_USER', 'GMAIL_USER', 'EMAIL_USER', 'MAIL_USER') || 'nbijsoft@gmail.com'
  ).trim();
  const smtpPass = firstEnv('SMTP_PASS', 'SMTP_PASSWORD', 'GMAIL_APP_PASSWORD', 'EMAIL_PASS', 'MAIL_PASS').replace(/\s+/g, '');
  const smtpHost = (firstEnv('SMTP_HOST') || 'smtp.gmail.com').trim();
  const smtpPort = parseInt(firstEnv('SMTP_PORT') || '587', 10);
  const smtpTo = (firstEnv('SMTP_TO', 'MAIL_TO') || smtpUser).trim();

  if (!smtpUser || !smtpPass) {
    context.log.error('SMTP credentials are not configured (SMTP_USER / SMTP_PASS missing).');
    respond(context, 500, { success: false, message: 'Email service is not configured.' });
    return;
  }

  const smtpSecure = firstEnv('SMTP_SECURE') ? firstEnv('SMTP_SECURE').toLowerCase() === 'true' : smtpPort === 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const text = [
    'Hello nBijSoft Smart Solution,',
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
    const enquiryInfo = await transporter.sendMail({
      from: `"nBijSoft Website" <${smtpUser}>`,
      to: smtpTo,
      replyTo: email,
      subject: `New Enquiry from nbijsoft.com: ${service}`,
      text,
    });

    context.log.info(
      `Enquiry email accepted by SMTP for ${enquiryInfo.accepted.join(', ')} (messageId=${enquiryInfo.messageId})`
    );

    try {
      const confirmationText = [
        `Hello ${name},`,
        '',
        'Thank you for contacting nBijSoft Smart Solution.',
        'We have received your enquiry and will get back to you within 24 hours.',
        '',
        `Service Interested: ${service}`,
        `Phone: ${phone}`,
        '',
        'Your Project Details:',
        message,
        '',
        '— nBijSoft Smart Solution',
        'https://nbijsoft.com',
      ].join('\n');

      const confirmationInfo = await transporter.sendMail({
        from: `"nBijSoft Smart Solution" <${smtpUser}>`,
        to: email,
        subject: 'We have received your enquiry — nBijSoft Smart Solution',
        text: confirmationText,
      });

      context.log.info(
        `Confirmation email accepted by SMTP for ${confirmationInfo.accepted.join(', ')} (messageId=${confirmationInfo.messageId})`
      );
    } catch (confirmationError) {
      context.log.error(
        'Confirmation email to visitor failed (enquiry email itself was delivered):',
        confirmationError && confirmationError.message ? confirmationError.message : confirmationError
      );
    }

    respond(context, 200, { success: true });
  } catch (error) {
    context.log.error('Failed to send enquiry email:', error && error.message ? error.message : error);
    respond(context, 502, { success: false, message: 'Failed to send email. Please try again or contact us on WhatsApp.' });
  }
};
