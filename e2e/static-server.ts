/**
 * A plain static file server for dist/, as Cloudflare serves the website (wrangler.jsonc): `/x/`
 * serves `x/index.html`, `/x` redirects to `/x/`, unknown paths get 404.html with status 404, and
 * every response carries the headers of dist/_headers. Used by the end-to-end tests instead of
 * `astro preview`, which starts in the background when it runs without a terminal (website D11).
 *
 * Usage: node e2e/static-server.ts <port>
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { headersFor, parseHeaders } from './headers-file.ts';

const dist = join(import.meta.dirname, '..', 'dist');
const port = Number(process.argv[2] ?? 4400);
const rules = parseHeaders(readFileSync(join(dist, '_headers'), 'utf8'));

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  let file = normalize(join(dist, path));
  if (!file.startsWith(dist)) {
    response.writeHead(400).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) {
      response.writeHead(301, { location: `${path}/` }).end();
      return;
    }
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) {
    response
      .writeHead(404, { ...headersFor(rules, path), 'content-type': TYPES['.html']! })
      .end(readFileSync(join(dist, '404.html')));
    return;
  }
  response
    .writeHead(200, {
      ...headersFor(rules, path),
      'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
    })
    .end(readFileSync(file));
}).listen(port, () => console.log(`Serving ${dist} at http://localhost:${port}/`));
