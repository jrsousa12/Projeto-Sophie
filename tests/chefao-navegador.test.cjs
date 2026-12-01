// Teste no navegador do Modo Chefão: prova cronometrada, continuar depois de recarregar,
// sair com confirmação, entregar com questões em branco, tempo esgotado e painel do professor.
// Rodar: node tests/chefao-navegador.test.cjs   (FOTOS=pasta salva capturas de tela)
const { servidor, abrir } = require('./ajudantes/navegador.cjs');

(async () => {
  const srv = await servidor();
  const nav = await abrir();
  const { erros, foto } = nav;
  const BASE = srv.url + 'app-conta-comigo/';
  const confere = (cond, msg) => { if (!cond) erros.push(msg); };

  const p = await nav.celular();
  await p.goto(BASE);
  await p.fill('#nome', 'Sophie');
  await p.click('form button');
  await p.waitForSelector('.chefao-atalho');

  // 1) Entrada e começo da prova.
  await p.click('.chefao-atalho');
  await p.waitForSelector('#comecar');
  await p.click('#comecar');
  await p.waitForSelector('.chefao-mapa');
  confere((await p.locator('.chefao-mapa button').count()) === 15, 'prova sem 15 questões');
  confere(/24:[0-5]\d|25:00/.test(await p.locator('#relogio').innerText()), 'relógio não começou perto de 25:00');
  confere(!(await p.locator('.feedback, .verificar').count()), 'prova mostrou correção ou botão Verificar');

  // Responde as 3 primeiras sem ver correção.
  const responder = async () => {
    const campo = p.locator('#q .num-input');
    if (await campo.count()) await campo.fill('10');
    else await p.locator('#q .opt').first().click();
  };
  for (let k = 0; k < 3; k++) { await responder(); await p.click('#prox'); }
  confere((await p.locator('.chefao-mapa button.feita').count()) === 3, 'mapa não marcou as 3 respondidas');
  await nav.semRolagemLateral(p, 'Modo Chefão');
  await foto(p, '20-chefao-prova');

  // 2) Recarregar: continua na mesma prova, com as respostas guardadas.
  await p.reload();
  await p.waitForSelector('.chefao-mapa');
  confere((await p.locator('.chefao-mapa button.feita').count()) === 3, 'respostas perdidas ao recarregar');
  confere(await p.locator('text=Questão 4 de 15').count(), 'não voltou para a questão em que parou');

  // 3) Sair pede confirmação; "Continuar aqui" mantém a prova.
  await p.click('.topbar .voltar');
  await p.waitForSelector('.janela');
  await p.click('.janela [data-r="0"]');
  await p.waitForTimeout(200);
  confere(p.url().includes('#/chefao') && (await p.locator('.chefao-mapa').count()), 'Continuar aqui saiu da prova');

  // 4) Entregar com questões em branco.
  await p.click('#entregar');
  await p.waitForSelector('.janela');
  confere(/12 questões em branco/.test(await p.locator('.janela').innerText()), 'não avisou das 12 em branco');
  await p.click('.janela [data-r="1"]');
  await p.waitForSelector('.placar');
  confere((await p.locator('.chefao-corr').count()) === 15, 'correção sem as 15 questões');
  confere((await p.locator('.chefao-trilha').count()) === 3, 'resultado sem as 3 trilhas');
  confere((await p.locator('.chefao-corr >> text=em branco').count()) >= 12, 'questões em branco não aparecem na correção');
  await foto(p, '21-chefao-resultado');

  // 5) Tempo esgotado com o app fechado: corrige ao voltar.
  await p.click('#denovo');
  await p.click('#comecar');
  await p.waitForSelector('.chefao-mapa');
  await responder();
  await p.click('.topbar .voltar');
  await p.click('.janela [data-r="1"]');
  await p.waitForSelector('.chefao-atalho');
  await p.evaluate(() => {
    const k = 'conta-comigo-chefao', pr = JSON.parse(localStorage.getItem(k));
    pr.ini = Date.now() - 26 * 60 * 1000;
    localStorage.setItem(k, JSON.stringify(pr));
  });
  await p.reload();
  await p.waitForSelector('.chefao-atalho');
  confere(/tempo acabou/i.test(await p.locator('.chefao-atalho').innerText()), 'atalho não avisou do tempo esgotado');
  await p.click('.chefao-atalho');
  await p.waitForSelector('.placar');
  confere(await p.locator('.aviso-chefao').count(), 'sem aviso de tempo esgotado');
  await p.click('#denovo');
  await p.waitForSelector('.chefao-hist');
  confere((await p.locator('.chefao-hist').count()) === 2, 'histórico sem as 2 tentativas');

  // 6) Painel do professor mostra as tentativas.
  await p.goto(BASE + '#/relatorio');
  const href = await p.locator('a.whatsapp').getAttribute('href');
  const link = decodeURIComponent(href.split('text=')[1]).match(/http\S+/)[0];
  const pc = await nav.computador();
  await pc.goto(link);
  await pc.waitForSelector('.kpis');
  const txt = await pc.locator('body').innerText();
  confere(/Modo Chefão/.test(txt) && /2 tentativas/.test(txt), 'painel sem as tentativas do Chefão');
  await foto(pc, '22-chefao-painel');

  await nav.fechar();
  srv.fechar();
  if (erros.length) {
    console.log('FALHOU chefao-navegador:\n- ' + erros.join('\n- '));
    process.exit(1);
  }
  console.log('OK chefao-navegador: prova, continuar, sair, entregar, tempo esgotado e painel.');
})().catch((e) => { console.error('FALHOU chefao-navegador:', e.message.split('\n')[0]); process.exit(1); });
