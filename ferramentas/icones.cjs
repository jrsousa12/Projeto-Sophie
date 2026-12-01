// Motor dos ícones: gera os PNG 192 e 512 de cada figura: icons/icon.svg (app da aluna) e icons/professor.svg (app do professor).
//   node ferramentas/icones.cjs             (precisa do Playwright; os PNG são GERADOS, não editar à mão)
//   node ferramentas/icones.cjs --conferir  → só confere se os PNG foram gerados do icon.svg atual
// icons/origem.txt guarda a "impressão digital" do SVG usado na última geração (também GERADO).
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const pasta = path.join(__dirname, '..', 'icons');
const FIGURAS = ['icon', 'professor'];
const svgs = FIGURAS.map((f) => fs.readFileSync(path.join(pasta, `${f}.svg`), 'utf8'));
const digital = crypto.createHash('sha256').update(svgs.join('\n')).digest('hex');
const ORIGEM = path.join(pasta, 'origem.txt');
const lerOrigem = () => (fs.existsSync(ORIGEM) ? fs.readFileSync(ORIGEM, 'utf8').match(/[0-9a-f]{64}/)?.[0] : null);

if (process.argv.includes('--conferir')) {
  const ok = lerOrigem() === digital && FIGURAS.every((f) => [192, 512].every((l) => fs.existsSync(path.join(pasta, `${f}-${l}.png`))));
  console.log(ok ? 'OK ícones: PNG gerados a partir dos SVG atuais.' : 'FALHOU ícones: um SVG mudou depois da última geração (rode npm run icones)');
  process.exit(ok ? 0 : 1);
}

(async () => {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch {
    console.log('Playwright não está instalado neste computador; ícones não gerados.');
    process.exit(1);
  }
  const navegador = await chromium.launch();
  for (const [k, svg] of svgs.entries()) for (const lado of [192, 512]) {
    const p = await navegador.newPage({ viewport: { width: lado, height: lado } });
    // Ícone quadrado e cheio: o celular aplica o próprio arredondamento.
    const html = svg.replace('<svg ', `<svg width="${lado}" height="${lado}" `).replace(/rx="\d+"/, 'rx="0"');
    await p.setContent(`<html><body style="margin:0">${html}</body></html>`);
    await p.screenshot({ path: path.join(pasta, `${FIGURAS[k]}-${lado}.png`) });
  }
  await navegador.close();
  fs.writeFileSync(ORIGEM, `GERADO por ferramentas/icones.cjs: impressão digital (sha256) dos SVG usados nos PNG.\n${digital}\n`);
  console.log(`Ícones gerados: ${FIGURAS.map((f) => `${f}-192/512.png`).join(', ')}.`);
})();
