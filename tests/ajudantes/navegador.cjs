// Ajudantes comuns dos testes no navegador: servidor local, celular simulado e checagens.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const RAIZ = path.join(__dirname, '..', '..');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };

// Servidor de arquivos estáticos numa porta livre. Devolve { url, fechar }.
function servidor() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      let f = path.join(RAIZ, decodeURIComponent(req.url.split('?')[0]));
      if (f.endsWith(path.sep)) f = path.join(f, 'index.html');
      fs.readFile(f, (err, dados) => {
        if (err) { res.writeHead(404); return res.end(); }
        res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' });
        res.end(dados);
      });
    });
    s.listen(0, () => ok({ url: `http://localhost:${s.address().port}/`, fechar: () => s.close() }));
  });
}

// Abre o navegador e devolve ajudantes ligados à lista de erros.
async function abrir() {
  let playwright;
  try { playwright = require('playwright'); } catch {
    console.log('PULADO navegador: Playwright não está instalado neste computador.');
    process.exit(0);
  }
  const { chromium, devices } = playwright;
  const navegador = await chromium.launch();
  const erros = [];
  const FOTOS = process.env.FOTOS; // pasta para salvar capturas de tela (opcional)

  async function celular() {
    const c = await navegador.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' });
    const p = await c.newPage();
    p.on('pageerror', (e) => erros.push('erro na página: ' + e.message));
    p.on('console', (m) => m.type() === 'error' && erros.push('console: ' + m.text()));
    return p;
  }

  async function computador() {
    const c = await navegador.newContext({ viewport: { width: 1100, height: 1400 }, serviceWorkers: 'block' });
    const p = await c.newPage();
    p.on('pageerror', (e) => erros.push('erro no painel: ' + e.message));
    return p;
  }

  const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: path.join(FOTOS, nome + '.png') }); };

  async function semRolagemLateral(p, rota) {
    const w = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (w > 0) erros.push(`rolagem horizontal em ${rota}: ${w}px`);
  }

  // Responde a questão aberta (passo a passo incluído) com uma resposta fixa.
  async function responderUma(p, resposta = '10') {
    await p.waitForSelector('#q .q-prompt');
    for (let passo = 0; passo < 4; passo++) {
      const v = p.locator('#q .verificar');
      if (!(await v.count())) break;
      const campo = p.locator('#q .num-input:not([disabled])');
      if (await campo.count()) await campo.fill(resposta);
      else await p.locator('#q .opt:not([disabled])').first().click();
      await v.first().click();
      await p.waitForTimeout(420);
    }
    await p.waitForSelector('#next button');
  }

  // Responde as `n` questões que faltam na sessão aberta e espera o resultado.
  async function responderSessao(p, resposta = '10', aoResponder, n = 10) {
    for (let i = 0; i < n; i++) {
      await responderUma(p, resposta);
      if (aoResponder) await aoResponder(i);
      await p.click('#next button');
    }
    await p.waitForSelector('.placar');
  }

  async function fechar() { await navegador.close(); }

  return { celular, computador, foto, semRolagemLateral, responderUma, responderSessao, erros, fechar };
}

module.exports = { servidor, abrir };
