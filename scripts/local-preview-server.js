const http = require('http');
const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const outDir = path.join(rootDir, 'out');
const portArgumentIndex = process.argv.indexOf('--port');
const portValue = portArgumentIndex >= 0
  ? process.argv[portArgumentIndex + 1]
  : process.env.LOCAL_PREVIEW_PORT || '3000';
const port = Number.parseInt(portValue, 10);
const sendEnquiry = require(path.join(rootDir, 'api', 'send-enquiry', 'index.js'));

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Preview port must be an integer between 1 and 65535.');
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  if (urlPath.startsWith('/api/send-enquiry')) {
    if (req.method !== 'POST') {
      sendJson(res, 405, { success: false, message: 'Method not allowed.' });
      return;
    }

    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 1024 * 1024) {
        sendJson(res, 413, { success: false, message: 'Request too large.' });
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', async () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        const context = { log: console, res: null };
        await sendEnquiry(context, { body });
        const result = context.res || { status: 500, body: { success: false, message: 'Email service is not configured.' } };
        sendJson(res, result.status, result.body);
      } catch (error) {
        console.error('Local API error:', error);
        sendJson(res, 500, { success: false, message: 'Failed to send email.' });
      }
    });
    return;
  }

  const relativePath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = path.join(outDir, relativePath);

  if (!filePath.startsWith(outDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      res.writeHead(200, { 'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
      return;
    }

    if (!path.extname(relativePath)) {
      res.writeHead(200, { 'Content-Type': mimeTypes['.html'] });
      fs.createReadStream(path.join(outDir, 'index.html')).pipe(res);
      return;
    }

    res.writeHead(404);
    res.end('Not found');
  });
});

server.listen(port, () => {
  console.log(`Local preview: http://localhost:${port}`);
  console.log('POST /api/send-enquiry is handled by api/send-enquiry (SMTP settings from .env.local).');
  console.log('Run `npm run build` first so out/ is up to date.');
});
