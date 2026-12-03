// Gera public/curriculo-renata-pires.pdf a partir de curriculo/curriculo.html
// usando o Chrome (ou o Edge) em modo headless. Uso: npm run curriculo
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const html = path.join(here, 'curriculo.html');
const out = path.join(here, '..', 'public', 'curriculo-renata-pires.pdf');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error('Não achei o Chrome nem o Edge. Defina CHROME_PATH com o caminho do navegador.');
  process.exit(1);
}

execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--virtual-time-budget=3000', // espera as fontes carregarem
  `--print-to-pdf=${out}`,
  pathToFileURL(html).href,
], { stdio: 'inherit' });
console.log(`PDF gerado: ${path.relative(process.cwd(), out)}`);
