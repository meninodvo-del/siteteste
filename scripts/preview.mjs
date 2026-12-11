import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const root = resolve(project, process.argv[2] === 'src' ? 'src' : 'dist');
const port = Number(process.env.PORT ?? 3000);
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

async function serve(request, response) {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + sep)) return response.writeHead(404).end();
  const info = await stat(file).catch(() => null);
  if (!info?.isFile()) return response.writeHead(404).end();

  const headers = {
    'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream',
    'Accept-Ranges': 'bytes',
    'Content-Length': info.size,
  };
  if (request.method === 'HEAD') return response.writeHead(200, headers).end();
  if (request.method !== 'GET') return response.writeHead(405, { Allow: 'GET, HEAD' }).end();

  let streamOptions;
  if (request.headers.range) {
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range);
    if (!range || (!range[1] && !range[2])) {
      return response.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end();
    }
    const start = range[1] ? Number(range[1]) : Math.max(0, info.size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
    if (start > end || start >= info.size) {
      return response.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end();
    }
    streamOptions = { start, end };
    headers['Content-Length'] = end - start + 1;
    headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
  }
  response.writeHead(streamOptions ? 206 : 200, headers);
  const stream = createReadStream(file, streamOptions);
  stream.on('error', () => response.destroy());
  response.on('close', () => stream.destroy());
  stream.pipe(response);
}

createServer((request, response) => {
  serve(request, response).catch(() => {
    if (response.headersSent) response.destroy();
    else response.writeHead(400).end();
  });
}).listen(port, '127.0.0.1', () => {
  console.log(`Mykael Veículos em http://127.0.0.1:${port}/`);
});
