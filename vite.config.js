import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';

// O minificador do CSS devolve travessões, setas e acentos como caracteres UTF-8. Se algum navegador ler o arquivo
// com outra codificação, o "—" vira "â€”". Aqui todo caractere fora do ASCII nos CSS do build vira o código
// equivalente (\2014 ), que vale em qualquer codificação. O nome do arquivo ganha um hash do conteúdo novo, para
// nenhum navegador ficar com a versão antiga em cache, e o index.html passa a apontar para ele.
const cssAscii = {
  name: 'css-ascii',
  enforce: 'post',
  generateBundle(_, bundle) {
    const renamed = [];
    for (const [key, file] of Object.entries(bundle)) {
      if (file.type !== 'asset' || !file.fileName.endsWith('.css')) continue;
      const src = typeof file.source === 'string' ? file.source : new TextDecoder().decode(file.source);
      const out = src.replace(/[^\x00-\x7f]/gu, (ch) => `\\${ch.codePointAt(0).toString(16)} `);
      if (out === src) continue;
      const hash = createHash('sha256').update(out).digest('base64url').slice(0, 8);
      const name = file.fileName.replace(/-[\w-]{8}\.css$/, `-${hash}.css`);
      file.source = out;
      if (name === file.fileName) continue;
      renamed.push([file.fileName, name]);
      delete bundle[key];
      this.emitFile({ type: 'asset', fileName: name, source: out });
    }
    for (const file of Object.values(bundle)) {
      if (file.type !== 'asset' || !file.fileName.endsWith('.html')) continue;
      let html = typeof file.source === 'string' ? file.source : new TextDecoder().decode(file.source);
      for (const [from, to] of renamed) html = html.split(from).join(to);
      file.source = html;
    }
  },
};

export default defineConfig({ plugins: [cssAscii] });
