import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const port = Number(process.env.PORT || 5500);
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.json':'application/json' };
http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const route = decodeURIComponent(url.pathname);
    const file = route === '/tools/axe.min.js'
      ? resolve(root, 'node_modules/axe-core/axe.min.js')
      : resolve(root, '.' + (route === '/' ? '/index.html' : route));
    if (!file.startsWith(root + sep) || (route.includes('node_modules') && route !== '/tools/axe.min.js')) {
      res.writeHead(403).end('Forbidden'); return;
    }
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control':'no-store' });
    res.end(data);
  } catch { res.writeHead(404).end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Portfolio: http://127.0.0.1:${port}\nAXE audit: http://127.0.0.1:${port}/tools/audit.html`));
