// Teste no navegador (celular simulado): todas as telas, os 5 jogos, o relatório e o painel.
// Rodar: npm run test:navegador   (FOTOS=pasta salva capturas de tela)
const { servidor, abrir } = require('./ajudantes/navegador.cjs');

(async () => {
  const srv = await servidor();
  const nav = await abrir();
  const { erros, foto } = nav;
  const p = await nav.celular();
  const BASE = srv.url + 'app-conta-comigo/';

  // Boas-vindas e início
  await p.goto(BASE);
  await p.fill('#nome', 'Teste');
  await p.click('form button');
  await p.waitForSelector('.hero');
  await foto(p, '01-inicio');

  // Migração: estado salvo antigo (sem os campos novos) continua abrindo
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('conta-comigo-v1'));
    delete s.tl; s.games = { relampago: { best: 2, plays: 1 } };
    localStorage.setItem('conta-comigo-v1', JSON.stringify(s));
  });
  await p.reload();
  await p.waitForSelector('.hero');

  // Todas as lições de todas as trilhas
  for (const [trilha, ids] of [['fatorial', ['f1', 'f2', 'f3', 'f4', 'f5', 'f6']], ['combinacoes', ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']], ['probabilidade', ['p1', 'p2', 'p3', 'p4', 'p5', 'p6']]]) {
    await p.goto(BASE + `#/trilha/${trilha}`);
    await nav.semRolagemLateral(p, `trilha ${trilha}`);
    for (const id of ids) {
      await p.goto(BASE + `#/licao/${trilha}/${id}`);
      await passarCartoes(p, nav, id);
      await p.locator('#check .opt').first().click();
      await p.click('#check .verificar');
      await p.waitForSelector('#fim .btn');
      await nav.semRolagemLateral(p, `lição ${id}`);
    }
  }
  await foto(p, '02-licao');

  // Minhas colinhas: as 18, todas com ✓ (lições concluídas acima), e o filtro por mundo
  await p.goto(BASE + '#/colinhas');
  if ((await p.locator('.col-item.feita').count()) !== 18) erros.push('Minhas colinhas: deveria mostrar 18 colinhas com ✓');
  await nav.semRolagemLateral(p, '#/colinhas');
  await foto(p, '02-colinhas');
  await p.goto(BASE + '#/trilha/combinacoes');
  await p.click('a[href="#/colinhas/combinacoes"]');
  await p.waitForSelector('.col-item');
  if ((await p.locator('.col-item').count()) !== 6) erros.push('Colinhas de um mundo: deveria mostrar 6');

  // Uma sessão de cada nível em cada trilha
  for (const trilha of ['fatorial', 'combinacoes', 'probabilidade']) {
    for (const nivel of ['basico', 'intermediario', 'dificil']) {
      await p.goto(BASE + `#/praticar/${trilha}/${nivel}`);
      await nav.responderSessao(p, '10', async (i) => {
        if (i === 0 && nivel === 'dificil') await foto(p, `03-feedback-${trilha}`);
      });
    }
  }

  // Caderno de erros e revisão
  await p.goto(BASE + '#/erros');
  await p.click('text=Revisar');
  await p.waitForSelector('#q .q-prompt');

  // Jogo: Fatorial Relâmpago (começa e responde uma tecla)
  await p.goto(BASE + '#/jogo/relampago');
  await p.click('#comecar');
  await p.click('.keypad [data-k="1"]');
  await foto(p, '04-relampago');

  // Jogo: Memória no modo Combinações (abre todos os pares por tentativa)
  await p.goto(BASE + '#/jogo/memoria');
  await p.click('[data-modo="comb"]');
  await p.waitForSelector('[data-modo="comb"][aria-pressed="true"]');
  if ((await p.locator('.carta.virada').count()) !== 16) throw new Error('memória: as 16 cartas deveriam começar abertas (espiada)');
  await foto(p, '04b-memoria-comb');
  await p.waitForSelector('.mem-mesa.jogando', { timeout: 5000 });
  const cartas = () => p.locator('.carta');
  const n = await cartas().count();
  fora: for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!(await cartas().count())) break fora;
      if ((await cartas().nth(i).getAttribute('class')).includes('certa')) break;
      if ((await cartas().nth(j).getAttribute('class')).includes('certa')) continue;
      await cartas().nth(i).click();
      await cartas().nth(j).click();
      await p.waitForTimeout(950);
      if (!(await cartas().count())) break fora;
    }
  }
  await p.waitForSelector('text=Você conseguiu!', { timeout: 5000 });

  // Jogo: Importa a ordem? (15 rodadas)
  await p.goto(BASE + '#/jogo/ordem');
  await p.click('#comecar');
  for (let i = 0; i < 15; i++) {
    await p.waitForSelector('.ordem-botoes button:not([disabled])');
    await p.locator('.ordem-botoes button').nth(i % 2).click();
    await p.waitForTimeout(150);
    if (await p.locator('#seguir').count()) await p.click('#seguir');
    else await p.waitForTimeout(600);
  }
  await p.waitForSelector('text=Fim de jogo!');

  // Jogo: Monte o Espaço Amostral (repetido, falta e completo, nas 5 rodadas)
  await p.goto(BASE + '#/jogo/espaco');
  await p.click('#comecar');
  for (let r = 0; r < 5; r++) {
    await p.waitForSelector('#conferir');
    const etapas = await p.locator('.esp-pos').count();
    const ops = [];
    for (let k = 0; k < etapas; k++) ops.push(await p.locator(`.esp-op[data-p="${k}"]`).allTextContents());
    let combos = [[]];
    for (const o of ops) combos = combos.flatMap((c) => o.map((x) => [...c, x]));
    if (r === 0) { await p.click('#conferir'); await p.waitForSelector('text=/faltam?/'); }
    for (const c of combos) {
      for (let k = 0; k < c.length; k++) await p.click(`.esp-op[data-p="${k}"][data-o="${c[k]}"]`);
      await p.click('#add');
    }
    if (r === 0) await foto(p, '07-espaco');
    await p.click('#conferir');
    await p.click('#prox');
  }
  await p.waitForSelector('text=Fim de jogo!');

  // Jogo: Simulador de Sorte (3 simulações e troca de experimento)
  await p.goto(BASE + '#/jogo/sorte');
  for (const n of ['10', '100', '1000']) await p.click(`.sim-vezes [data-n="${n}"]`);
  await p.click('.sim-aba[data-s="soma"]');
  await p.click('.sim-vezes [data-n="1000"]');
  if ((await p.locator('.sim-linha-g').count()) !== 11) throw new Error('soma de 2 dados deveria ter 11 barras');
  await nav.semRolagemLateral(p, '#/jogo/sorte');
  await foto(p, '08-sorte');

  // Perfil e relatório
  for (const rota of ['#/', '#/jogos', '#/perfil']) {
    await p.goto(BASE + rota);
    await nav.semRolagemLateral(p, rota);
  }
  await foto(p, '05-perfil');
  await p.goto(BASE + '#/relatorio');
  const href = await p.locator('a.whatsapp').getAttribute('href');
  const link = decodeURIComponent(href.split('text=')[1]).match(/http\S+/)[0];
  if (link.length > 6000) erros.push(`link do relatório muito longo: ${link.length} caracteres`);

  // Painel do professor no computador e no celular
  const pc = await nav.computador();
  await pc.goto(link);
  await pc.waitForSelector('.kpis');
  if ((await pc.locator('h3.sub').count()) < 4) erros.push('painel sem as seções por trilha');
  await foto(pc, '06-painel');
  const cel = await nav.celular();
  await cel.goto(link);
  await cel.waitForSelector('.kpis');
  await nav.semRolagemLateral(cel, 'painel no celular');

  await nav.fechar();
  srv.fechar();
  if (erros.length) {
    console.log('FALHOU navegador:\n- ' + erros.join('\n- '));
    process.exit(1);
  }
  console.log(`OK navegador: telas, 5 jogos, relatório (${link.length} caracteres) e painel.`);
})().catch((e) => { console.error('FALHOU navegador:', e.message); process.exit(1); });

// Lição em cartões: responde as perguntas rápidas e avança até o teste rápido (no 2º cartão, testa o Voltar).
async function passarCartoes(p, nav, id) {
  if (!(await p.locator('.lc-cartao').count())) return;
  for (let n = 0; n < 15 && !(await p.locator('#check').count()); n++) {
    if (await p.locator('.lc-q .verificar').count()) {
      if (!(await p.locator('.lc-prox').isDisabled())) throw new Error(`lição ${id}: Próximo liberado antes de responder`);
      await p.locator('.lc-q .opt').first().click();
      await p.click('.lc-q .verificar');
    }
    await mexerNaPeca(p, nav, id);
    await nav.semRolagemLateral(p, `lição ${id}, cartão ${n + 1}`);
    if (n === 0 || (await p.locator('.colinha, .lc-q .feedback').count())) await p.waitForTimeout(350), await nav.foto(p, `02-licao-${id}-cartao${n + 1}`);
    await p.click('.lc-prox');
    if (n === 0) {
      await p.click('.lc-volta');
      await p.click('.lc-prox');
    }
  }
  if (!(await p.locator('#check').count())) throw new Error(`lição ${id}: não chegou ao teste rápido`);
}

// Peças interativas: mexe em cada uma e confere a resposta na tela.
async function mexerNaPeca(p, nav, id) {
  if (await p.locator('.pf-range').count()) {
    await p.locator('.pf-range').evaluate((r) => { r.value = '5'; r.dispatchEvent(new Event('input')); });
    if (!(await p.textContent('.pf-conta')).includes('120')) throw new Error(`lição ${id}: 5! não mostrou 120`);
  }
  if (await p.locator('.arv-abrir').count()) {
    while (await p.locator('.arv-abrir').isVisible()) await p.click('.arv-abrir');
    const folhas = await p.locator('.arv-no.fim').count();
    if (!(await p.textContent('.arv-conta')).includes(`= ${folhas}`)) throw new Error(`lição ${id}: árvore com conta errada`);
  }
  if (await p.locator('.pd-casa').count()) {
    // Marca as casas do 1º desafio da lição (lido do próprio conteúdo).
    const trilha = { f: 'fatorial', c: 'combinacoes', p: 'probabilidade' }[id[0]];
    const licao = (await import(`../app-conta-comigo/js/content/${trilha}/licoes/${id}.js`)).default;
    const desafio = licao.cartoes.find((c) => c.peca && c.peca.tipo === 'dados').peca.desafios[0];
    const { casasDoEvento } = await import('../app-conta-comigo/js/pecas/logica.js');
    for (const c of casasDoEvento(desafio.teste)) await p.click(`.pd-casa[data-c="${c}"]`);
    await p.click('.pd-conferir');
    if (!(await p.textContent('.pd-conta')).includes('Certinho')) throw new Error(`lição ${id}: "${desafio.texto}" não conferiu`);
  }
  if (await p.locator('.peca').count()) await p.waitForTimeout(350), await nav.foto(p, `02-licao-${id}-peca`);
}
