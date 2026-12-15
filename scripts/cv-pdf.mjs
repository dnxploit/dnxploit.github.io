// Genera public/cv/CV-Daniel-Perez.pdf a partir de /cv/imprimir/.
// Uso: npm run cv:pdf   (requiere Google Chrome o Chromium instalado;
// alternativa manual: abrir /cv/imprimir/ y Ctrl+P > Guardar como PDF).
import { execFileSync, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync, readFileSync, statSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve, join, extname, dirname } from 'node:path';

const PORT = 4329;
const out = resolve('public/cv/CV-Daniel-Perez.pdf');
mkdirSync(dirname(out), { recursive: true });
const chrome = [
  process.env.CHROME_PATH,
  'google-chrome', 'chromium', 'chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((c) => {
  if (!c) return false;
  if (c.includes('/') ) return existsSync(c);
  try { execFileSync(process.platform === 'win32' ? 'where' : 'which', [c], { stdio: 'ignore' }); return true; } catch { return false; }
});
if (!chrome) { console.error('No encuentro Chrome/Chromium. Define CHROME_PATH.'); process.exit(1); }

// Servidor estático mínimo sobre dist/ (lo genera `astro build`).
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png' };
const server = createServer((req, res) => {
  let file = join(resolve('dist'), decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(PORT, r));
try {
  // Asíncrono: el servidor de arriba corre en este mismo proceso.
  await promisify(execFile)(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--no-pdf-header-footer',
    `--print-to-pdf=${out}`, `http://localhost:${PORT}/cv/imprimir/`,
  ]);
  console.log(`PDF generado: ${out}`);
} finally {
  server.close();
}
