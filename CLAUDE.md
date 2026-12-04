# Conta Comigo — planejamento e guia do projeto

Segue o **protocolo-token** (economia de contexto e tokens), de cumprimento obrigatório. Comando: `/protocolo-token`.

## 0. Contexto do Projeto

- **O que é**: app de matemática para uma aluna da **2ª série do ensino médio**. Quem acompanha é o **professor de reforço** dela.
- **Temas da escola**: fatorial e combinações simples; probabilidade (espaço amostral).
- **Objetivos**: atividades em 3 níveis (**básico, intermediário, difícil**); **explicações em texto** (fundamentais); **joguinhos** para memorização; **painel do professor**.
- **Stack**: app web estático (PWA) em HTML, CSS e JavaScript puro, com módulos ES. Não tem build, framework nem backend. Publicação **automática** no GitHub Pages pelo GitHub Actions (`.github/workflows/publicar.yml`): a cada envio confere tudo; no ramo principal, publica se passou (ligar uma vez: Settings → Pages → Source: GitHub Actions).
- **Comandos úteis**:
  - Servidor local: `npm start` (http://localhost:8080: página de entrada; aluna em `/app-conta-comigo/`, professor em `/painel-professor/`)
  - Testes rápidos: `npm test` (conteúdo das trilhas e estrutura, menos de 1 segundo)
  - Durante a tarefa: `npm run test:mudou` (só os testes ligados ao que mudou, pelo `tests/mapa.json`)
  - Antes de enviar: `npm run preparar` (comando único: lista offline, catálogo, ícones, motor de teoria, varredura e todos os testes, inclusive os 4 de navegador; cerca de 2 minutos). `npm run conferir` faz o mesmo sem mudar arquivos (é o que o GitHub roda). Só os testes: `npm run test:tudo` (`FOTOS=pasta` salva capturas)
  - Motor de teoria: `npm run teoria` (confere as alternativas de múltipla escolha com as fichas; resumo aqui, detalhes em `relatorios/teoria.md`)
  - Código feito por outra IA: colar o roteiro `ferramentas/roteiro-outra-ia.md` na outra IA e trazer a resposta para cá (eu confiro, encaixo e testo)
  - Lições à mão: `npm run licoes` (relatório de revisão em `relatorios/licoes.md`: cartão por cartão, perguntas rápidas, peças, colinha e teste rápido)
  - Banco à mão: `npm run banco` (relatório de revisão do dono em `relatorios/banco.md`: enunciado, alternativas, gabarito e resolução; só as `revisada: true` entram no app)
  - Motor de variedade: `npm run variedade` (quantas versões diferentes cada tipo de questão gera; meta 15+; detalhes em `relatorios/variedade.md`)
  - Gerados: `npm run offline` (lista do `sw.js` de cada app; o do professor inclui os arquivos da aluna que ele importa), `npm run catalogo` (`CATALOGO.md`), `npm run icones` (PNG de `app-conta-comigo/icons/icon.svg` e `painel-professor/icons/professor.svg`; `npm run preparar` avisa se um SVG mudou)
  - Trilha nova: `npm run nova-trilha -- <id> "Título"` (cria os arquivos a partir de `ferramentas/moldes/trilha/`, com exemplos `[MODELO]`, o teste e a entrada no mapa)
  - Varredura do código: `npm run varrer` (segredos, e-mails, conflitos, `console.log`, links quebrados, espaços; `-- --corrigir` arruma espaços e última linha; detalhes em `relatorios/varredura.md`)
  - Build: não há (o site publicado é montado por `ferramentas/montar-site.sh`)
- **Convenções**: as regras de conteúdo (questões, lições, trilha nova, XP) ficam em `app-conta-comigo/js/content/CLAUDE.md`. **Gerados, não editar à mão**: lista `ARQUIVOS` de `app-conta-comigo/sw.js` e `painel-professor/sw.js`, `CATALOGO.md`, `<app>/icons/*.png` e `<app>/icons/origem.txt`, `relatorios/` (a trava `.claude/hooks/trava-gerados.sh` bloqueia edição à mão). Para saber o que já existe, ler `CATALOGO.md` antes de abrir os arquivos de conteúdo.
- **Próximas tarefas**: ver `PLANO.md` e as pendências em `NOTAS.md`. Banco sem repetição feito (aguarda o dono testar); apps separados (aluna e professor) como no projeto do 9º ano; Proposta A (banco à mão): 1º e 2º lotes aprovados (108 questões no app).
- **Público**: o dono é professor e não programa; explicar em português simples.
- **Idioma**: responder sempre em português do Brasil (PT-BR), inclusive resumos, avisos e mensagens de commit. Todo o texto do app também é em PT-BR, com tom leve e encorajador e o mascote Pipoca 🐶.

### Arquitetura
- **Dois apps separados** (como o projeto do 9º ano): `app-conta-comigo/` (aluna) e `painel-professor/` (professor), cada um com `index.html`, `manifest.json`, `sw.js`, `css/`, `js/` e `icons/` próprios. O professor **lê as trilhas da pasta da aluna** (`../app-conta-comigo/js/...`): uma cópia só do conteúdo. A raiz tem a página de entrada (`index.html`) e os endereços antigos (`painel.html`, `professor/`, `imprimir.html`, e o `sw.js` da raiz, que só apaga o cache antigo e se desliga); o app da aluna instalado na raiz abre direto o app dela.
- Funciona **offline**, com o `sw.js` de cada app usando a estratégia "rede primeiro" (caches `cc-aluna-vN` e `cc-professor-vN`).
- O **progresso** fica no `localStorage` da aluna (chave `conta-comigo-v1`). Fora do progresso (não vão na cópia nem no relatório): `conta-comigo-sessao` (continuar de onde parou), `conta-comigo-chefao` (prova do Modo Chefão em andamento), `conta-comigo-vistas` (enunciados já vistos, `js/memoria.js`), `conta-comigo-ajustes` e `conta-comigo-instalar-fechado`. Campos novos precisam continuar funcionando com dados salvos antigos: o `load()` em `js/store.js` mescla o estado salvo com `base()`.
- **App do professor sem servidor**: a aluna envia pelo WhatsApp o link `painel-professor/index.html#r=<relatório em base64url>`; o professor guarda o histórico no `localStorage` (chave `conta-comigo-painel-v1`) e aceita vários alunos. No caminho de volta, o professor manda `app-conta-comigo/index.html#t=<tarefa>`; a tarefa fica no progresso da aluna (`tarefas`) e a situação volta no relatório (`tf`). Tarefas enviadas: chave `conta-comigo-professor-tarefas`.
- **Exercícios gerados por funções**, com números sorteados, para evitar que a aluna decore respostas.

### Estrutura
```
index.html                   página de entrada (2 cartões); painel.html, professor/, imprimir.html, sw.js: endereços antigos
app-conta-comigo/            APP DA ALUNA: index.html, manifest.json, sw.js, icons/, css/ (tema = cores dos dois apps, base, telas, inicio, trilha, questao, jogos, extras, chefao; tablet = telas grandes, vem por último)
  js/app.js                  rotas (hash) e inicialização
  js/telas/*.js              telas (comum.js: toast, medalhas, trechos de HTML e guarda de saída; janela.js: perguntar(); tarefas.js; lousa.js e rodada.js: peças do visual)
  js/quiz.js, fracao.js      componente de questão (mc, num, frac, steps) / respostas em fração
  js/store.js                estado, XP, medalhas, caderno de erros, relatório
  js/util.js                 fatorial, combinação, frações em HTML, base64url…
  js/backup.js, ondeparou.js cópia de segurança (código CC…) / rodada em andamento
  js/memoria.js              questões já vistas (o sorteio prefere inéditas; prática, Treino e Chefão)
  js/treino.js               treino inteligente: TAMANHO = 15 questões (função pura, testada no Node)
  js/banco.js                banco à mão: 1–2 por rodada de prática, 1 por trilha no Chefão (só as revisadas)
  js/chefao.js               Modo Chefão: 15 questões (5 por trilha, 1/2/2) em 25 min, vence com 75% (telas: telas/chefao*.js)
  js/tarefas.js              tarefas do professor (lista ou meta, link #t=...): lógica pura usada pelos dois apps
  js/ajustes.js, sons.js     letra, tema, sons e vibração
  js/instalar.js, atualizar.js  botão Instalar / service worker e aviso de versão nova
  js/content/                trilhas: index.js, sessao.js, <trilha>.js + pasta <trilha>/ (lições em <trilha>/licoes/, uma por arquivo; + CLAUDE.md)
  js/pecas/                  peças interativas das lições (n!, árvore, dois dados; contas em logica.js)
  js/games/*.js              jogos (recebem ctx = { app, St, toast, checar, setCleanup })
painel-professor/            APP DO PROFESSOR: index.html (abas), imprimir.html, manifest.json, sw.js, icons/, css/ (painel, professor, imprimir)
  js/app.js                  abas Relatórios e Tarefas; relatorios.js, chefao.js, tarefas.js (formulário), tarefas-lista.js, imprimir.js
tests/                       um teste por assunto, ajudantes/ (conferePorGerador, avaliar, anagramas…), mapa.json e rodar.js
ferramentas/                 motores: teoria (+ fichas/), offline, catalogo, icones, varrer, preparar, montar-site.sh
.github/workflows/           conferência a cada envio e publicação no Pages
HISTORICO.md / PLANO.md      feito / a fazer (NOTAS.md: decisões)
```

## Planejamento
- **Feito**: `HISTORICO.md` (Fases 1, 2 e 3 — inclusive o Modo Chefão —, recursos gerais, ferramentas e, em 01/12/2026, mais variedade: 99 tipos de questão, 33/32/34 por trilha; Treino e Chefão com 15).
- **A fazer**: `PLANO.md` — testes do dono (app do professor e apps separados); banco à mão: 1º e 2º lotes aprovados (108 questões).
- **Decisões**: `NOTAS.md`. Ler só o arquivo que a tarefa pede.

---

## 1. Modularização e Limite de Tamanho de Arquivo
- **Limite**: nenhum arquivo de código acima de **300 linhas**; ideal abaixo de **200**.
- **Ação corretiva**: ao ler um arquivo acima do limite, a primeira tarefa é **propor um plano de modularização** antes de qualquer outra edição.
- **Arquivos de dados**: o critério é o tamanho, não as linhas. Nunca ler inteiro; localizar com `grep` e ler só o trecho. Hoje não há dados em linhas enormes; se surgirem, usar o motor de item único (seção 8).
- **Conferência automática**: `tests/estrutura.test.js` falha se algum arquivo de código passar de 300 linhas.
- **Exceções toleradas**: nenhuma ainda.
- **Novas funcionalidades**: já nascem em módulos pequenos, uma responsabilidade por arquivo.

## 2. Hierarquia de Contexto (CLAUDE.md)
- **Raiz**: só regras globais, comandos, convenções e o planejamento.
- **Subdiretórios**: um `CLAUDE.md` por pasta-chave (hoje: `app-conta-comigo/js/content/CLAUDE.md`).
- **Concisão**: bullets e cabeçalhos; nada de prosa longa.

## 3. Edição e Leitura de Código
- **Edições cirúrgicas**: editar o trecho, não reescrever o arquivo.
- **Leitura sob demanda**: só os arquivos e trechos da tarefa, com `grep` e intervalos de linhas. O dono pode indicar arquivos com `@nome`.
- **Plano antes do código**: em tarefas complexas, descrever os passos e validar com o dono antes de mexer.
- **Motores para tarefas repetitivas**: se uma tarefa se repete, criar um script (motor) que a faça e depois só ler o resumo (seção 8).

## 4. Higiene de Comandos
- **Silenciar** comandos barulhentos (`-q`, `--silent`) ou filtrar (`| tail -2`, `| grep -E "(FAIL|OK|Error)"`).
- **Saída concisa**: nunca despejar logs inteiros no contexto.

## 5. Protocolo de Sessão
- **Mudança de assunto** → lembrar o dono de usar `/clear`.
- **Mesma tarefa, conversa longa** → sugerir `/compact` com direcionamento (ex.: `/compact mantenha as decisões e os arquivos alterados`).
- Só o dono pode executar `/clear` e `/compact`.

## 6. Vigia de Contexto
- **Alertar** quando: um arquivo em edição se aproxima de 300 linhas; a conversa acumula informação repetida; houver releitura desnecessária; a mesma tarefa for feita à mão pela 2ª ou 3ª vez (propor um motor).
- **Como**: uma frase com o motivo e a ação (`/compact`, `/clear` ou modularizar).
- **Regra de ouro**: nunca editar arquivo acima do limite sem **perguntar** antes. A decisão é sempre do dono.

## 7. Manutenção deste Arquivo
- Manter abaixo de **200 linhas**; o excedente vai para os `CLAUDE.md` dos subdiretórios.
- Revisar a cada mudança estrutural (nova stack, módulo ou fluxo de build).

## 8. Motores e Automações
Motor = script que faz o trabalho pesado e devolve só um resumo curto. Propor ao dono antes, registrar em "Comandos úteis" (seção 0) e manter pequeno (seção 1).
- **Já existem**: validador de conteúdo por trilha (`tests/<trilha>.test.js`, com conferência independente das respostas); validador de estrutura (`tests/estrutura.test.js`); teste de navegador (`tests/navegador.test.cjs`); testes seletivos (`tests/mapa.json` + `tests/rodar.js`); **motor de variedade** (`ferramentas/variedade.js`); **motor das lições** (`ferramentas/licoes.js`); **motor do banco à mão** (`ferramentas/banco.js` + conferência por força bruta em `tests/banco/`); **motor de teoria** (`ferramentas/teoria.js` + `ferramentas/fichas/<trilha>.json`; calibrar = editar a ficha; o app embaralha as alternativas); **lista offline**, **catálogo** e **ícones** gerados (com conferência); **molde de trilha nova** (`ferramentas/nova-trilha.js` + `ferramentas/moldes/trilha/`); **trava dos gerados**; **comando único** `npm run preparar` (e `npm run conferir`); **varredura do código** (`ferramentas/varrer.js`); **conferência e publicação no GitHub** (`.github/workflows/publicar.yml` + `ferramentas/montar-site.sh`, versão do cache pela impressão digital do site); **barra de contexto** (`.claude/settings.json` + `.claude/hooks/barra-contexto.sh`).
- **Não precisa (por ora)**: motor de item único e trava de leitura, porque não há dados em linhas enormes.
- **Tipos que valem a pena**: comando único de build; validador/auditor; gerador de conteúdo; motor de teoria e de cálculo com uma ficha por área (`motor-teoria.md`); moldes e kit de peças; catálogo/índice; extrator de dados; motor de item único (`motor-questao.md`); correção em lote; gerados automáticos (nunca editar à mão); revisão em lote (capturas de muitas telas de uma vez); memória do projeto (`NOTAS.md`; acima de ~150 linhas, mover o que já foi feito para um histórico).
- **Testes guardados**: todo teste criado numa tarefa vira arquivo permanente, um por assunto (ex.: `tests/<assunto>.test.js`). Antes de criar, procurar um teste existente e ampliá-lo.
- **Testes seletivos**: um mapa "arquivo alterado → testes ligados"; suíte completa só no fim da tarefa ou antes de publicar.
- **Ajudantes comuns de teste**: abrir navegador, simular serviço externo etc. num só módulo usado por todos os testes.
- **Travas e barra**: `.claude/settings.json` + `.claude/hooks/` (barra de contexto e trava dos gerados; receita: `travas-e-barra.md`).

## 9. Recursos de Apoio (criar quando o projeto pedir)
- **Modelos e exemplos**: esqueletos e uma pasta `exemplos/`; começar copiando, nunca do zero.
- **Cache de consultas externas** e **lista de fontes confiáveis**.
- **Registro do que já foi feito** (ex.: `.jsonl`): não refazer nem reconferir.
- **Guias passo a passo**: receitas curtas em `.md` para cada processo repetido.
- **Fonte única da verdade**: cada lista num só arquivo, lido por todos os scripts.
- **Relatórios em arquivo**: saída longa vai para `.md`/`.txt`; na conversa, só o resumo.

## 10. Dicas para o Dono (lembrar quando couber, em uma frase)
- Uma tarefa por conversa; `/clear` ao trocar de assunto.
- Indicar o arquivo com `@nome` quando souber qual é.
- Pedidos diretos ("faça X em Y"); responder "sim" ou "não" às perguntas basta.
- Tarefa simples (corrigir um texto, trocar um valor): `/model` com Sonnet ou Haiku; Opus para planos e tarefas difíceis.
- Olhar a barra de contexto embaixo: perto de 50%, `/compact`; ao terminar o assunto, `/clear`.
- Decisões tomadas ficam anotadas em `NOTAS.md`, para não serem perguntadas de novo.
