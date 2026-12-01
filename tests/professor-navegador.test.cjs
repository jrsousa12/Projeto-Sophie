// Teste no navegador do app do professor e das tarefas: o professor monta uma lista e uma meta,
// a aluna abre os links, faz a lista, manda o relatório e o professor vê ✅ e ⏳. Endereços antigos e a página de entrada também.
// Rodar: node tests/professor-navegador.test.cjs   (FOTOS=pasta salva capturas de tela)
const { servidor, abrir } = require('./ajudantes/navegador.cjs');

(async () => {
  const srv = await servidor();
  const nav = await abrir();
  const { erros, foto } = nav;
  const RAIZ = srv.url;
  const BASE = RAIZ + 'app-conta-comigo/';
  const PROF = RAIZ + 'painel-professor/';
  const confere = (cond, msg) => { if (!cond) erros.push(msg); };

  // 1) Professor (sem relatórios ainda) monta uma lista de 5 questões com prazo e recado.
  const pc = await nav.computador();
  await pc.goto(PROF + 'index.html#/tarefas');
  await pc.waitForSelector('#ft');
  confere(await pc.locator('#abas a.ativo[data-aba="tarefas"]').count(), 'aba Tarefas não ficou marcada');
  await pc.fill('#ft [name="novo"]', 'Sophie');
  await pc.fill('#ft [name="n"]', '5');
  await pc.fill('#ft [name="p"]', '2099-12-31');
  await pc.fill('#ft [name="r"]', 'Capricha, você consegue! 💪');
  confere((await pc.locator('#sks input').count()) >= 3, 'lista sem os assuntos para escolher');
  await pc.click('#ft button.primary');
  await pc.waitForSelector('.pronto');
  const linkLista = await pc.locator('.link-tarefa').inputValue();
  const wa = decodeURIComponent(await pc.locator('.pronto a.whatsapp').getAttribute('href'));
  confere(wa.includes(linkLista) && wa.includes('Oi, Sophie!'), 'mensagem do WhatsApp sem o link ou sem o nome');
  confere(linkLista.startsWith(BASE + 'index.html#t='), `link da tarefa errado: ${linkLista}`);
  await foto(pc, '30-professor-tarefa');

  // Uma meta: acertar 7 de 10 no Básico de Fatorial.
  await pc.check('#ft [name="k"][value="m"]');
  await pc.waitForSelector('#ft select[name="a"]');
  await pc.click('#ft button.primary');
  await pc.waitForFunction((a) => document.querySelector('.link-tarefa')?.value !== a, linkLista);
  const linkMeta = await pc.locator('.link-tarefa').inputValue();
  confere((await pc.locator('#lista .tarefa-p').count()) === 2, 'lista de tarefas enviadas sem as 2');
  confere((await pc.locator('#lista .selo.env').count()) === 2, 'tarefas recém-enviadas deveriam aparecer como "Enviada"');

  // 2) Aluna abre o link da lista antes de ter nome; depois abre o da meta.
  const p = await nav.celular();
  await p.goto(linkLista);
  await p.fill('#nome', 'Sophie');
  await p.click('form button');
  await p.waitForSelector('.tarefa-card');
  await p.goto(linkMeta);
  await p.waitForSelector('#ir');
  confere(/Ir para a prática/.test(await p.locator('#ir').innerText()), 'meta sem o botão para a prática');
  await p.goto(BASE + 'index.html#/');
  await p.waitForSelector('.tarefa-card');
  confere((await p.locator('.tarefa-card').count()) === 2, 'início sem os 2 cartões de tarefa');
  await nav.semRolagemLateral(p, 'início com tarefas');
  await foto(p, '31-aluna-tarefas');

  // 3) Faz a lista: recado aparece, 5 questões, tarefa cumprida com bônus e medalha.
  await p.click('.tarefa-card:has-text("Lista")');
  await p.waitForSelector('#ir');
  confere(await p.locator('text=Capricha, você consegue!').count(), 'recado do professor não apareceu');
  await p.click('#ir');
  await nav.responderSessao(p, '10', null, 5);
  const S = await p.evaluate(() => JSON.parse(localStorage.getItem('conta-comigo-v1')));
  const feita = S.tarefas.find((t) => t.k === 'l');
  confere(feita?.ok && feita.q === 5, 'lista não ficou como feita');
  confere(S.medals.tarefa1, 'sem a medalha "Combinado é combinado"');
  await p.goto(BASE + 'index.html#/');
  await p.waitForSelector('.tarefa-card');
  confere((await p.locator('.tarefa-card').count()) === 1, 'lista feita ainda aparece como pendente');

  // 4) Relatório volta ao professor: 1 feita, 1 pendente. Antes, a aluna "erra" 9 de 10 em Arranjos.
  await p.evaluate(() => {
    const S = JSON.parse(localStorage.getItem('conta-comigo-v1'));
    S.skills['c-arranjo'] = [1, 10];
    localStorage.setItem('conta-comigo-v1', JSON.stringify(S));
  });
  await p.reload();
  await p.goto(BASE + 'index.html#/relatorio');
  const href = await p.locator('a.whatsapp').getAttribute('href');
  const link = decodeURIComponent(href.split('text=')[1]).match(/http\S+/)[0];
  confere(link.startsWith(PROF + 'index.html#r='), `relatório não aponta para o app do professor: ${link}`);
  await pc.goto(link);
  await pc.waitForSelector('.kpis');
  confere(await pc.locator('text=Tarefas do professor (1 de 2 feitas)').count(), 'relatório sem o resumo das tarefas');
  confere((await pc.locator('.semanas .semana').count()) === 8, 'relatório sem o gráfico de acerto por semana (8 colunas)');
  // Etapas 8 e 9: Arranjos é o 1º dos assuntos com mais erros, e o botão prepara a tarefa.
  confere((await pc.locator('.assuntos li').first().innerText()).includes('Arranjos simples'), 'Arranjos não ficou em 1º nos assuntos com mais erros');
  await foto(pc, '31b-professor-assuntos');
  await pc.locator('.assuntos li a.btn').first().click();
  await pc.waitForSelector('#ft .alerta.ok');
  const marcado = async (nome) => pc.$$eval(`#ft [name="${nome}"]:checked`, (cs) => cs.map((c) => c.value));
  confere(JSON.stringify(await marcado('tr')) === '["combinacoes"]', `trilha errada na tarefa preparada: ${await marcado('tr')}`);
  confere(JSON.stringify(await marcado('sk')) === '["c-arranjo"]', `assunto errado na tarefa preparada: ${await marcado('sk')}`);
  confere((await marcado('nv')).length >= 1, 'tarefa preparada sem nível');
  await foto(pc, '31c-professor-tarefa-preparada');
  confere((await pc.locator('#ft select[name="al"]').inputValue()) === 'Sophie', 'tarefa preparada sem a aluna escolhida');
  await pc.click('#abas a[data-aba="relatorios"]');
  await pc.waitForSelector('.kpis');
  await pc.click('#abas a[data-aba="tarefas"]');
  await pc.waitForSelector('#lista .tarefa-p');
  confere(!(await pc.locator('#ft .alerta.ok').count()), 'aba Tarefas comum ficou com a tarefa preparada');
  confere((await pc.locator('#lista .selo.ok').count()) === 1 && (await pc.locator('#lista .selo.pend').count()) === 1, 'aba Tarefas sem ✅ e ⏳');
  confere(!(await pc.locator('#ft [name="novo"]').isVisible()), 'campo "Nome do aluno" aparece com o aluno já escolhido');
  await foto(pc, '32-professor-situacao');

  // 5) Endereços antigos levam ao app certo: painel.html e professor/ (relatório), raiz com #t= (tarefa).
  const hashRel = link.slice(link.indexOf('#'));
  for (const velho of ['painel.html', 'professor/index.html', 'index.html']) {
    await pc.goto(RAIZ + velho + hashRel);
    await pc.waitForSelector('.kpis');
    confere(pc.url().startsWith(PROF + 'index.html'), `${velho} não levou ao app do professor`);
  }
  const outro = await nav.celular();
  await outro.goto(RAIZ + 'index.html' + linkMeta.slice(linkMeta.indexOf('#')));
  await outro.waitForSelector('#nome');
  confere(outro.url().startsWith(BASE + 'index.html'), 'link antigo de tarefa na raiz não levou ao app da aluna');

  // 6) Página de entrada com os 2 apps.
  await outro.goto(RAIZ);
  confere((await outro.locator('a.cartao').count()) === 2, 'página de entrada sem os 2 cartões');
  await foto(outro, '33-entrada');
  await nav.semRolagemLateral(outro, 'página de entrada');

  // 7) App do professor no celular, sem rolagem lateral.
  const cel = await nav.celular();
  await cel.goto(PROF + 'index.html#/tarefas');
  await cel.waitForSelector('#ft');
  await nav.semRolagemLateral(cel, 'professor/tarefas no celular');

  // 8) Cada app é instalável sozinho (manifesto próprio) e abre sem internet (service worker próprio ligado).
  const { chromium } = require('playwright');
  const b2 = await chromium.launch();
  for (const [url, seletor] of [[BASE + 'index.html', '#nome'], [PROF + 'index.html#/tarefas', '#ft']]) {
    const ctx = await b2.newContext();
    const pg = await ctx.newPage();
    await pg.goto(url);
    await pg.evaluate(() => navigator.serviceWorker.ready);
    await pg.reload();
    await pg.waitForSelector(seletor);
    await pg.waitForTimeout(300);
    // Instalável sozinho: o Chrome não aponta erro e usa o manifesto da própria pasta.
    const cdp = await ctx.newCDPSession(pg);
    const { installabilityErrors: e } = await cdp.send('Page.getInstallabilityErrors');
    const { url: manif } = await cdp.send('Page.getAppManifest');
    confere(!e.length, `${url} não é instalável: ${JSON.stringify(e)}`);
    confere(manif === new URL('manifest.json', url).href, `${url} usa o manifesto errado: ${manif}`);
    await ctx.setOffline(true);
    await pg.reload();
    confere(await pg.locator(seletor).count(), `${url} não abriu sem internet`);
    await ctx.close();
  }
  await b2.close();

  await nav.fechar();
  srv.fechar();
  if (erros.length) {
    console.log('FALHOU professor-navegador:\n- ' + erros.join('\n- '));
    process.exit(1);
  }
  console.log('OK professor-navegador: lista e meta pelo link, aluna cumpre, relatório volta com ✅ e ⏳, endereços antigos, 2 apps instaláveis e offline.');
})().catch((e) => { console.error('FALHOU professor-navegador:', e.message); process.exit(1); });
