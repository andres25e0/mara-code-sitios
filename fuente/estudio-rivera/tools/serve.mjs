// Servidor estático optimizado, sin dependencias externas.
// Incluye compresión Brotli/Gzip, caché HTTP inmutable para recursos con hash,
// validación ETag (304 Not Modified) y cabeceras de seguridad estándar.
//   node tools/serve.mjs                 → sirve el proyecto en http://localhost:5173
//   node tools/serve.mjs --root dist     → sirve la compilación de producción
//   node tools/serve.mjs --port 8080
//   node tools/serve.mjs --allow-render-save
//        habilita POST /__render/save?name=archivo.webp (solo para tools/render.html),
//        que guarda imágenes generadas del modelo en assets/renders/
import { createServer } from 'node:http';
import { readFile, writeFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants as zlibConstants, gzipSync } from 'node:zlib';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const root = resolve(projectRoot, arg('--root', '.'));
const port = Number(arg('--port', process.env.PORT || 5173));
const allowSave = args.includes('--allow-render-save');
const isDist = basename(root).toLowerCase() === 'dist';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.webmanifest', '.xml', '.svg', '.txt']);
const HASHED_ASSET = /-[A-Z0-9]{8}\.(js|css)$/i;
const responseCache = new Map(); // file -> { etag, raw, gzip, br }

const CSP = [
  "default-src 'self'",
  isDist ? "script-src 'self'" : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join('; ');

const SECURITY_HEADERS = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'SAMEORIGIN',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'cross-origin-opener-policy': 'same-origin',
  'content-security-policy': CSP,
};

function cacheControlFor(pathname, ext) {
  if (ext === '.woff2' || (isDist && HASHED_ASSET.test(pathname))) {
    return 'public, max-age=31536000, immutable';
  }
  if (ext === '.jpg' || ext === '.webp' || ext === '.png' || ext === '.svg' || ext === '.ico') {
    return isDist ? 'public, max-age=86400, stale-while-revalidate=604800' : 'public, max-age=3600';
  }
  return 'no-cache';
}

async function saveRender(req, res, url) {
  const name = (url.searchParams.get('name') || '').trim();
  if (!/^[a-z0-9-]+\.(webp|png|jpg)$/.test(name)) {
    res.writeHead(400).end('Nombre no válido');
    return;
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const dir = join(projectRoot, 'assets', 'renders');
  await mkdir(dir, { recursive: true });
  const body = Buffer.concat(chunks);
  await writeFile(join(dir, name), body);
  console.log(`  render guardado: assets/renders/${name} (${(body.length / 1024).toFixed(0)} KB)`);
  res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, name, bytes: body.length }));
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (req.method === 'POST' && url.pathname === '/__render/save') {
      if (!allowSave) {
        res.writeHead(403).end('Guardado de renders deshabilitado');
        return;
      }
      await saveRender(req, res, url);
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405).end();
      return;
    }
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = normalize(join(root, pathname));
    if (!file.startsWith(root + sep) && file !== root) {
      res.writeHead(403).end();
      return;
    }
    const info = await stat(file).catch(() => null);
    if (!info || !info.isFile()) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS }).end('No encontrado');
      return;
    }

    const ext = extname(file).toLowerCase();
    const etag = `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;
    const headers = {
      ...SECURITY_HEADERS,
      'content-type': types[ext] || 'application/octet-stream',
      'cache-control': cacheControlFor(pathname, ext),
      etag,
      'last-modified': info.mtime.toUTCString(),
    };

    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, headers).end();
      return;
    }

    let entry = responseCache.get(file);
    if (!entry || entry.etag !== etag) {
      entry = { etag, raw: await readFile(file), gzip: null, br: null };
      responseCache.set(file, entry);
    }

    let payload = entry.raw;
    if (COMPRESSIBLE.has(ext) && entry.raw.length >= 1024) {
      const accept = String(req.headers['accept-encoding'] || '');
      headers.vary = 'Accept-Encoding';
      if (accept.includes('br')) {
        if (!entry.br) entry.br = brotliCompressSync(entry.raw, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 5 } });
        payload = entry.br;
        headers['content-encoding'] = 'br';
      } else if (accept.includes('gzip')) {
        if (!entry.gzip) entry.gzip = gzipSync(entry.raw, { level: 6 });
        payload = entry.gzip;
        headers['content-encoding'] = 'gzip';
      }
    }

    headers['content-length'] = payload.length;
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : payload);
  } catch (err) {
    res.writeHead(500).end(String(err));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Estudio Rivera → http://localhost:${port}/  (raíz: ${root}${isDist ? ' · producción' : ''})`);
  if (allowSave) console.log('Guardado de renders habilitado (tools/render.html).');
});
