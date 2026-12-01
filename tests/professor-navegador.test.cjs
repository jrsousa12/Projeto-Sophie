// Teste no navegador do app do professor e das tarefas: o professor monta uma lista e uma meta,
// a aluna abre os links, faz a lista, manda o relatório e o professor vê ✅ e ⏳. Link antigo painel.html continua valendo.
// Rodar: node tests/professor-navegador.test.cjs   (FOTOS=pasta salva capturas de tela)
const { servidor, abrir } = require('./ajudantes/navegador.cjs');

(async () => {
  const srv = await servidor();
  const nav = await abrir();
  const { erros, foto } = nav;
  const BASE = srv.url;
  const confere = (cond, msg) => { if (!cond) erros.push(msg); };

  // 1) Professor (sem relatórios ainda) monta uma lista de 5 questões com prazo e recado.
  const pc = await nav.computador();
  await pc.goto(BASE + 'professor/index.html#/tarefas');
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
  confere(/index\.html#t=/.test(linkLista) && !linkLista.includes('professor/'), `link da tarefa errado: ${linkLista}`);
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

  // 4) Relatório volta ao professor: 1 feita, 1 pendente.
  await p.goto(BASE + 'index.html#/relatorio');
  const href = await p.locator('a.whatsapp').getAttribute('href');
  const link = decodeURIComponent(href.split('text=')[1]).match(/http\S+/)[0];
  confere(link.includes('professor/index.html#r='), `relatório não aponta para o app do professor: ${link}`);
  await pc.goto(link);
  await pc.waitForSelector('.kpis');
  confere(await pc.locator('text=Tarefas do professor (1 de 2 feitas)').count(), 'relatório sem o resumo das tarefas');
  await pc.click('#abas a[data-aba="tarefas"]');
  await pc.waitForSelector('#lista .tarefa-p');
  confere((await pc.locator('#lista .selo.ok').count()) === 1 && (await pc.locator('#lista .selo.pend').count()) === 1, 'aba Tarefas sem ✅ e ⏳');
  confere(!(await pc.locator('#ft [name="novo"]').isVisible()), 'campo "Nome do aluno" aparece com o aluno já escolhido');
  await foto(pc, '32-professor-situacao');

  // 5) Endereço antigo painel.html leva ao app do professor (com o relatório).
  await pc.goto(BASE + 'painel.html' + link.slice(link.indexOf('#')));
  await pc.waitForSelector('.kpis');
  confere(pc.url().includes('professor/index.html'), 'painel.html não levou ao app do professor');

  // 6) App do professor no celular, sem rolagem lateral.
  const cel = await nav.celular();
  await cel.goto(BASE + 'professor/index.html#/tarefas');
  await cel.waitForSelector('#ft');
  await nav.semRolagemLateral(cel, 'professor/tarefas no celular');

  await nav.fechar();
  srv.fechar();
  if (erros.length) {
    console.log('FALHOU professor-navegador:\n- ' + erros.join('\n- '));
    process.exit(1);
  }
  console.log('OK professor-navegador: lista e meta pelo link, aluna cumpre, relatório volta com ✅ e ⏳.');
})().catch((e) => { console.error('FALHOU professor-navegador:', e.message); process.exit(1); });
