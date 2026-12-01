// Teste no navegador das novidades: sair com confirmação, continuar de onde parou,
// treino inteligente, ajustes, cópia de segurança, botão instalar e folha para imprimir.
// Rodar: node tests/recursos-navegador.test.cjs   (FOTOS=pasta salva capturas de tela)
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
  await p.waitForSelector('.hero');

  // 1) Sair com confirmação: responde 1 questão e tenta voltar.
  await p.goto(BASE + '#/praticar/fatorial/basico');
  await p.waitForSelector('#q .q-prompt');
  await p.click('.topbar .voltar');
  await p.waitForTimeout(200);
  confere(!(await p.locator('.janela').count()), 'pediu confirmação antes de responder qualquer questão');
  await p.goto(BASE + '#/praticar/fatorial/basico');
  await p.click('#nova').catch(() => {});
  await p.waitForSelector('#q .q-prompt');
  await nav.responderUma(p);
  await p.click('#next button');
  await p.waitForSelector('text=Questão 2 de 10');
  await p.click('.topbar .voltar');
  await p.waitForSelector('.janela');
  await p.waitForTimeout(300);
  await foto(p, '10-sair');
  await p.click('.janela [data-r="0"]');
  await p.waitForTimeout(200);
  confere(p.url().includes('#/praticar/fatorial/basico'), 'Continuar aqui não manteve a aluna no exercício');
  confere(await p.locator('text=Questão 2 de 10').count(), 'Continuar aqui trocou a questão');
  await p.click('.topbar .voltar');
  await p.click('.janela [data-r="1"]');
  await p.waitForSelector('.licao-item, .card');
  confere(p.url().endsWith('#/trilha/fatorial'), 'Sair não levou para a trilha');

  // 2) Continuar de onde parou: cartão no início e retomada na questão 2.
  await p.goto(BASE + '#/');
  await p.waitForSelector('.continuar');
  await foto(p, '11-continuar');
  await p.click('.continuar');
  await p.click('#continuar');
  await p.waitForSelector('text=Questão 2 de 10');
  await p.reload();
  await p.waitForSelector('#continuar');
  await p.click('#continuar');
  await nav.responderSessao(p, '10', null, 9);
  await p.goto(BASE + '#/');
  await p.waitForSelector('.hero');
  confere(!(await p.locator('.continuar').count()), 'cartão Continuar ficou depois de terminar');

  // 3) Treino inteligente
  await p.goto(BASE + '#/treino');
  await nav.responderSessao(p, '10', null, 15);
  confere((await p.locator('.placar').innerText()).includes('/15'), 'treino sem 15 questões');

  // 4) Ajustes: tema escuro, letra maior e sons
  await p.goto(BASE + '#/ajustes');
  await p.click('[data-k="tema"][data-v="escuro"]');
  await p.click('[data-k="letra"][data-v="maior"]');
  await p.uncheck('[data-k="sons"]');
  await foto(p, '12-ajustes');
  await p.reload();
  await p.waitForSelector('.escolhas');
  const html = await p.evaluate(() => [document.documentElement.dataset.tema, document.documentElement.dataset.letra, getComputedStyle(document.body).backgroundColor]);
  confere(html[0] === 'escuro' && html[1] === 'maior', `ajustes não ficaram guardados: ${html}`);
  confere(html[2] === 'rgb(17, 14, 34)', `tema escuro não pintou o fundo: ${html[2]}`);
  confere(!(await p.isChecked('[data-k="sons"]')), 'sons não ficou desligado');
  for (const rota of ['#/', '#/perfil', '#/ajustes', '#/copia']) {
    await p.goto(BASE + rota);
    await p.waitForTimeout(150);
    await nav.semRolagemLateral(p, `${rota} com letra maior`);
  }
  await p.goto(BASE + '#/ajustes');
  await p.click('[data-k="tema"][data-v="claro"]');
  await p.click('[data-k="letra"][data-v="normal"]');

  // 5) Cópia de segurança: copia o código e recupera em outro "celular".
  await p.goto(BASE + '#/copia');
  await p.waitForFunction(() => document.querySelector('#meu').value.startsWith('CC'));
  const codigo = await p.inputValue('#meu');
  const xp = await p.evaluate(() => JSON.parse(localStorage.getItem('conta-comigo-v1')).xp);
  const outro = await nav.celular();
  await outro.goto(BASE);
  await outro.fill('#nome', 'Outra');
  await outro.click('form button');
  await outro.goto(BASE + '#/copia');
  await outro.fill('#colar', 'qualquer coisa');
  await outro.click('#usar');
  await outro.waitForSelector('#msg:has-text("CC")');
  await outro.fill('#colar', codigo);
  await outro.click('#usar');
  await outro.waitForSelector('.janela');
  await foto(outro, '13-copia');
  await outro.click('.janela [data-r="1"]');
  await outro.waitForSelector('.hero');
  confere((await outro.locator('.hero h1').innerText()).includes('Sophie'), 'cópia não trouxe o nome');
  const xp2 = await outro.evaluate(() => JSON.parse(localStorage.getItem('conta-comigo-v1')).xp);
  confere(xp > 0 && xp2 === xp, `cópia não trouxe o XP (${xp} → ${xp2})`);

  // 6) Botão instalar: aparece quando o navegador oferece a instalação.
  await p.goto(BASE + '#/');
  await p.waitForSelector('.hero');
  confere(!(await p.locator('.cartao-instalar').isVisible()), 'cartão Instalar visível sem o navegador oferecer');
  await p.evaluate(() => {
    const e = new Event('beforeinstallprompt', { cancelable: true });
    e.prompt = () => (window.pediuInstalar = true);
    e.userChoice = Promise.resolve({ outcome: 'accepted' });
    window.dispatchEvent(e);
  });
  await p.click('.cartao-instalar [data-instalar]');
  confere(await p.evaluate(() => window.pediuInstalar), 'botão Instalar não chamou o navegador');

  // 7) Folha para imprimir (professor, no computador)
  const pc = await nav.computador();
  await pc.goto(srv.url + 'painel-professor/imprimir.html');
  await pc.waitForSelector('.q-imp');
  await pc.check('input[name="trilha"][value="probabilidade"]');
  await pc.check('input[value="prova"]');
  await pc.check('input[name="resolucao"]');
  await pc.fill('input[name="qtd"]', '20');
  await pc.click('text=Sortear outra');
  confere((await pc.locator('.q-imp').count()) === 20, 'folha sem 20 questões');
  confere((await pc.locator('.gabarito li').count()) === 20, 'gabarito sem 20 respostas');
  confere(await pc.locator('.cabecalho').count(), 'prova sem cabeçalho');
  const gab = await pc.locator('.gabarito').innerText();
  confere(!/undefined|NaN|-1\)/.test(gab), 'gabarito com resposta quebrada');
  await foto(pc, '14-imprimir');

  await nav.fechar();
  srv.fechar();
  if (erros.length) {
    console.log('FALHOU recursos-navegador:\n- ' + erros.join('\n- '));
    process.exit(1);
  }
  console.log('OK recursos-navegador: sair, continuar, treino, ajustes, cópia de segurança, instalar e imprimir.');
})().catch((e) => { console.error('FALHOU recursos-navegador:', e.message); process.exit(1); });
