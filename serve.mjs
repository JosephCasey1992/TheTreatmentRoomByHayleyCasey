import 'dotenv/config';
import { createServer } from 'http';
import { readFile, mkdir, readdir } from 'fs/promises';
import { mkdirSync } from 'fs';
import { extname, join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { gzipSync } from 'zlib';
import nodemailer from 'nodemailer';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

const mime = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.webp': 'image/webp', '.woff2': 'font/woff2',
};

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ionos.co.uk',
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

function esc(v) {
  return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

async function handleSendMessage(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = JSON.parse(Buffer.concat(chunks).toString());
  const { firstName, lastName, email, phone, treatment, previousPmu, message } = body;

  await transporter.sendMail({
    from: `"The Treatment Room Website" <${process.env.SMTP_USER}>`,
    to: 'hello@hayleycasey.co.uk',
    replyTo: email,
    subject: `New enquiry from ${firstName} ${lastName} — ${treatment}`,
    text: [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Treatment: ${treatment}`,
      `Previous PMU: ${previousPmu}`,
      `Message:\n${message}`,
    ].join('\n'),
    html: `
      <p><strong>Name:</strong> ${esc(firstName)} ${esc(lastName)}</p>
      <p><strong>Email:</strong> <a href="mailto:${esc(email)}">${esc(email)}</a></p>
      <p><strong>Phone:</strong> ${esc(phone)}</p>
      <p><strong>Treatment:</strong> ${esc(treatment)}</p>
      <p><strong>Previous PMU:</strong> ${esc(previousPmu)}</p>
      <p><strong>Message:</strong><br>${esc(message).replace(/\n/g, '<br>')}</p>
    `,
  });
}

const imgExts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.ico', '.woff2', '.svg']);
const textExts = new Set(['.html', '.css', '.js', '.json', '.mjs']);

const server = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/send-message') {
    try {
      await handleSendMessage(req);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
    } catch (err) {
      console.error('Mail error:', err.message);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false }));
    }
    return;
  }

  // Strip the query string (e.g. ?utm_source=…) and resolve folder URLs to index.html,
  // mirroring Apache: /thank-you → 301 /thank-you/ → /thank-you/index.html
  const [rawPath, rawQuery] = req.url.split('?');
  let url = decodeURIComponent(rawPath);
  if (!url.endsWith('/') && !extname(url)) {
    try {
      await readFile(join(__dirname, url, 'index.html'));
      res.writeHead(301, { Location: url + '/' + (rawQuery ? '?' + rawQuery : '') });
      res.end();
      return;
    } catch {}
  }
  if (url.endsWith('/')) url += 'index.html';
  const filePath = join(__dirname, url);
  const ext = extname(filePath).toLowerCase();
  const acceptsGzip = (req.headers['accept-encoding'] || '').includes('gzip');

  const cacheControl = ext === '.html'
    ? 'no-cache'
    : imgExts.has(ext)
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=86400';

  try {
    const data = await readFile(filePath);
    const headers = {
      'Content-Type': mime[ext] || 'application/octet-stream',
      'Cache-Control': cacheControl,
    };
    if (textExts.has(ext) && acceptsGzip) {
      const compressed = gzipSync(data);
      headers['Content-Encoding'] = 'gzip';
      headers['Content-Length'] = compressed.length;
      res.writeHead(200, headers);
      res.end(compressed);
    } else {
      res.writeHead(200, headers);
      res.end(data);
    }
  } catch {
    try {
      const data = await readFile(join(__dirname, 'index.html'));
      const headers = { 'Content-Type': 'text/html', 'Cache-Control': 'no-cache' };
      if (acceptsGzip) {
        const compressed = gzipSync(data);
        headers['Content-Encoding'] = 'gzip';
        headers['Content-Length'] = compressed.length;
        res.writeHead(200, headers);
        res.end(compressed);
      } else {
        res.writeHead(200, headers);
        res.end(data);
      }
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  }
});

server.listen(PORT, () => console.log(`✓ Running at http://localhost:${PORT}`));
