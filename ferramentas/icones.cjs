// Motor dos ícones: gera os PNG 192 e 512 de cada figura: app-conta-comigo/icons/icon.svg e painel-professor/icons/professor.svg.
//   node ferramentas/icones.cjs             (precisa do Playwright; os PNG são GERADOS, não editar à mão)
//   node ferramentas/icones.cjs --conferir  → só confere se os PNG foram gerados do icon.svg atual
// icons/origem.txt guarda a "impressão digital" do SVG usado na última geração (também GERADO).
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

// [pasta, nome]: cada pasta guarda os PNG e o origem.txt (impressão digital do SVG usado).
const FIGURAS = [['app-conta-comigo/icons', 'icon'], ['painel-professor/icons', 'professor']].map(([d, nome]) => {
  const pasta = path.join(__dirname, '..', d);
  const svg = fs.readFileSync(path.join(pasta, `${nome}.svg`), 'utf8');
  return { pasta, nome, svg, digital: crypto.createHash('sha256').update(svg).digest('hex'), origem: path.join(pasta, 'origem.txt') };
});
const lerOrigem = (f) => (fs.existsSync(f.origem) ? fs.readFileSync(f.origem, 'utf8').match(/[0-9a-f]{64}/)?.[0] : null);

if (process.argv.includes('--conferir')) {
  const ok = FIGURAS.every((f) => lerOrigem(f) === f.digital && [192, 512].every((l) => fs.existsSync(path.join(f.pasta, `${f.nome}-${l}.png`))));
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
  for (const f of FIGURAS) for (const lado of [192, 512]) {
    const p = await navegador.newPage({ viewport: { width: lado, height: lado } });
    // Ícone quadrado e cheio: o celular aplica o próprio arredondamento.
    const html = f.svg.replace('<svg ', `<svg width="${lado}" height="${lado}" `).replace(/rx="\d+"/, 'rx="0"');
    await p.setContent(`<html><body style="margin:0">${html}</body></html>`);
    await p.screenshot({ path: path.join(f.pasta, `${f.nome}-${lado}.png`) });
  }
  await navegador.close();
  for (const f of FIGURAS) fs.writeFileSync(f.origem, `GERADO por ferramentas/icones.cjs: impressão digital (sha256) do ${f.nome}.svg usado nos PNG.\n${f.digital}\n`);
  console.log(`Ícones gerados: ${FIGURAS.map((f) => `${f.nome}-192/512.png`).join(', ')}.`);
})();
