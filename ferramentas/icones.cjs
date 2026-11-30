// Motor dos ícones: gera icons/icon-192.png e icon-512.png a partir de icons/icon.svg.
//   node ferramentas/icones.cjs   (precisa do Playwright; os PNG são GERADOS, não editar à mão)
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch {
    console.log('Playwright não está instalado neste computador; ícones não gerados.');
    process.exit(1);
  }
  const pasta = path.join(__dirname, '..', 'icons');
  const svg = fs.readFileSync(path.join(pasta, 'icon.svg'), 'utf8');
  const navegador = await chromium.launch();
  for (const lado of [192, 512]) {
    const p = await navegador.newPage({ viewport: { width: lado, height: lado } });
    // Ícone quadrado e cheio: o celular aplica o próprio arredondamento.
    const html = svg.replace('<svg ', `<svg width="${lado}" height="${lado}" `).replace(/rx="\d+"/, 'rx="0"');
    await p.setContent(`<html><body style="margin:0">${html}</body></html>`);
    await p.screenshot({ path: path.join(pasta, `icon-${lado}.png`) });
  }
  await navegador.close();
  console.log('Ícones gerados: icons/icon-192.png e icons/icon-512.png.');
})();
