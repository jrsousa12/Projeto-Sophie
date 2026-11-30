// Motor dos ícones: gera icons/icon-192.png e icon-512.png a partir de icons/icon.svg.
//   node ferramentas/icones.cjs             (precisa do Playwright; os PNG são GERADOS, não editar à mão)
//   node ferramentas/icones.cjs --conferir  → só confere se os PNG foram gerados do icon.svg atual
// icons/origem.txt guarda a "impressão digital" do SVG usado na última geração (também GERADO).
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const pasta = path.join(__dirname, '..', 'icons');
const svg = fs.readFileSync(path.join(pasta, 'icon.svg'), 'utf8');
const digital = crypto.createHash('sha256').update(svg).digest('hex');
const ORIGEM = path.join(pasta, 'origem.txt');
const lerOrigem = () => (fs.existsSync(ORIGEM) ? fs.readFileSync(ORIGEM, 'utf8').match(/[0-9a-f]{64}/)?.[0] : null);

if (process.argv.includes('--conferir')) {
  const ok = lerOrigem() === digital && [192, 512].every((l) => fs.existsSync(path.join(pasta, `icon-${l}.png`)));
  console.log(ok ? 'OK ícones: PNG gerados a partir do icon.svg atual.' : 'FALHOU ícones: o icon.svg mudou depois da última geração (rode npm run icones)');
  process.exit(ok ? 0 : 1);
}

(async () => {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch {
    console.log('Playwright não está instalado neste computador; ícones não gerados.');
    process.exit(1);
  }
  const navegador = await chromium.launch();
  for (const lado of [192, 512]) {
    const p = await navegador.newPage({ viewport: { width: lado, height: lado } });
    // Ícone quadrado e cheio: o celular aplica o próprio arredondamento.
    const html = svg.replace('<svg ', `<svg width="${lado}" height="${lado}" `).replace(/rx="\d+"/, 'rx="0"');
    await p.setContent(`<html><body style="margin:0">${html}</body></html>`);
    await p.screenshot({ path: path.join(pasta, `icon-${lado}.png`) });
  }
  await navegador.close();
  fs.writeFileSync(ORIGEM, `GERADO por ferramentas/icones.cjs: impressão digital (sha256) do icon.svg usado nos PNG.\n${digital}\n`);
  console.log('Ícones gerados: icons/icon-192.png e icons/icon-512.png.');
})();
