# Histórico do Conta Comigo

O que **já foi feito**, por fase. O que falta fica em `PLANO.md`; as decisões e o porquê, em `NOTAS.md`.
Ao concluir uma etapa, ela sai do `PLANO.md` e entra aqui (resumida).

### ✅ Fase 1 — Fatorial (concluída)
- **Lições:** o que é fatorial; 0! = 1; contas com fatorial; frações; fatorial com letras; equações.
- **Exercícios:**
  - **básico:** calcular n!, 0! e 1!, pegadinhas de soma e produto, n! = n·(n−1)!;
  - **intermediário:** a!/b!, a!/(b!c!), descobrir n, simplificar expressões com n, diferença de fatoriais, filas;
  - **difícil:** equações (uma delas em passos guiados), simplificações grandes, filas com restrição.
- **Jogos:** Fatorial Relâmpago (60 segundos, teclado próprio) e Memória do Fatorial (6 pares).
- **Gamificação:** XP, sequência de dias, medalhas, caderno de erros, painel do professor e PWA.

### ✅ Recursos gerais (trazidos dos outros projetos do dono)
- Cópia de segurança por código; sair do exercício com confirmação; continuar de onde parou; aviso de versão nova; botão Instalar; treino inteligente; ajustes (letra, tema, sons, vibração); lista/prova para imprimir com gabarito.

### ✅ Fase 2 — Combinações simples (concluída)
- **Lições:** princípio fundamental da contagem; a ordem importa?; arranjos; combinações; propriedades; problemas clássicos.
- **Exercícios:**
  - **básico:** princípio da contagem, senhas, ordem importa?, C(n,p), propriedades;
  - **intermediário:** pódio e cargos, comissões, apertos de mão, combinações complementares, arranjo × combinação, pessoa obrigatória ou proibida;
  - **difícil:** comissões mistas, "pelo menos um", diagonais, triângulos com pontos alinhados, C(n,2) = k, loteria em passos guiados.
- **Jogo:** Importa a ordem? (15 de 26 situações, com explicação quando ela erra).
- **Painel:** estatísticas separadas por trilha.

### ✅ Fase 3, Etapa A — Probabilidade (trilha)
- **Lições:** experimento aleatório e espaço amostral; eventos; P(A) = favoráveis / possíveis; complementar; dois dados e tabela de dupla entrada; probabilidade com combinações.
- **Exercícios:** básico (espaço amostral, moeda, dado, urna); intermediário (soma de dois dados, complementar, "pelo menos uma cara"); difícil (combinações, sem reposição, comitês).
- **Respostas em fração:** tipo `frac` (`js/fracao.js`): aceita equivalentes, decimal e % arredondados.
- Medalhas e testes da trilha.

### ✅ Fase 3, Etapa B — Probabilidade (jogos)
- **Monte o Espaço Amostral** (`js/games/espaco.js` + `espaco-dados.js`): 5 rodadas sorteadas entre 9 experimentos (moedas, dado, filhos, roleta, presidente e vice, sorvete, urna); avisa repetido, impossível e quantos faltam (dica a partir da 2ª conferida); no fim mostra Ω e o porquê do total.
- **Simulador de Sorte** (`js/games/sorte.js` + `sorte-calc.js`): moeda, dado e soma de 2 dados, 10/100/1.000 vezes; gráfico obtido × teórico e histórico da maior diferença (Lei dos Grandes Números).
- Medalhas "Nada escapa" e "Grandes números"; recordes no relatório e no painel; teste `tests/jogos-probabilidade.test.js` e navegador com os 5 jogos.

### ✅ Fase 3, Etapa C — Modo Chefão
- **Simulado cronometrado** (`#/chefao`; `js/chefao.js` + `js/telas/chefao.js` e `chefao-resultado.js`): 12 questões, 4 de cada trilha (1 básica, 2 intermediárias e 1 difícil; sem passo a passo), em 20 minutos (desde 01/12/2026: 15 questões, 5 por trilha com 1/2/2, em 25 minutos).
- Correção **só no fim**, como prova: pode pular e voltar pelo mapa das questões; avisa das questões em branco ao entregar; o tempo esgotado entrega sozinho.
- A prova continua depois de fechar o app (o relógio segue correndo); se o tempo acabou fora, corrige ao voltar.
- Resultado por trilha, correção comentada de cada questão, sugestão da trilha a reforçar. As respostas contam no progresso e os erros vão para o caderno.
- 75% (hoje 12 de 15) derrota o Chefão: +50 XP e medalha "Chefão derrotado" 🐉.
- Histórico das tentativas na tela do Chefão e no painel do professor (data, nota por trilha, tempo).
- Testes: `tests/chefao.test.js` e `tests/chefao-navegador.test.cjs`.

### ✅ Jogo da Memória com combinações
- O jogo virou **Jogo da Memória**, com 3 modos: Fatorial, Combinações (pares como C(6, 2) ↔ 15) e Misturado (3 + 3). O modo escolhido fica guardado; o recorde é um só.
- Pares de combinações em `js/content/combinacoes/jogos.js` e sorteio dos modos em `js/games/memoria-pares.js`, conferidos por contagem de subconjuntos em `tests/combinacoes.test.js`.

### ✅ Mais variedade de questões (01/12/2026)
- **45 tipos novos** (5 por nível em cada trilha), de 54 para 99. Ficam em `js/content/<trilha>/novas-basico.js`, `novas-intermediario.js` e `novas-dificil.js`.
- Novidades: anagramas, contas e equações novas com fatorial; arranjos, Stifel, campeonatos, retas e triângulos, comissões com presidente ou restrições; eventos, união (A ou B), roleta, letras de palavras, moedas, “pelo menos um” em vários lançamentos e probabilidade em filas.
- Cada tipo novo tem conferência independente da resposta (força bruta) nos testes de cada trilha.
- **Treino inteligente com 15 questões** e **Modo Chefão com 15 questões (5 por trilha) em 25 minutos**.

### ✅ Projeto (ferramentas e processo)
- Protocolo-token: arquivos pequenos, testes guardados e seletivos (`tests/mapa.json`), barra de contexto, trava dos gerados.
- Motores: teoria, lista offline, catálogo, ícones, molde de trilha nova, comando único `npm run preparar`.
- Varredura do código (`npm run varrer`): segredos, e-mails, conflitos, `console.log`, links quebrados e espaços.
- GitHub Actions (`.github/workflows/publicar.yml`): confere tudo a cada envio e publica no GitHub Pages pelo ramo principal, com versão de cache automática.
- `HISTORICO.md` (feito) separado do `PLANO.md` (a fazer).

### ✅ Banco de questões sem repetição — Etapas 1 e 2 (01/12/2026)
- **Memória do que a aluna viu** (`js/memoria.js`, chave `conta-comigo-vistas`, fora do progresso): guarda até ~2.000 enunciados; o sorteio da prática, do Treino e do Chefão prefere questões inéditas e só repete quando o tipo se esgota. Fora: caderno de erros e lista para imprimir. Teste: `tests/memoria.test.js`.
- **Motor de variedade** (`npm run variedade`, `ferramentas/variedade.js`, relatório em `relatorios/variedade.md`): conta as versões de cada tipo de questão.
- **Os 99 tipos com 15+ versões** (Fatorial, Combinações e Probabilidade): mais números, 2 a 5 jeitos de perguntar e contextos novos. Os testes de cada trilha falham se algum tipo cair abaixo de 15.

### ✅ App do professor com listas e metas (01/12/2026, ramo `painel-professor`)
- O painel virou um **app separado do professor** (`professor/`), com nome, cor e ícone próprios (`icons/professor.svg`), que instala à parte no celular. Abas: 📊 Relatórios, 📋 Tarefas e 🖨️ Imprimir. O endereço antigo `painel.html` redireciona.
- **Tarefas pelo WhatsApp** (`js/tarefas.js`): **lista** (trilhas, níveis, assuntos opcionais, 5 a 20 questões) ou **meta** (acertar X de 10 numa rodada de um nível), com prazo e recado opcionais. O professor gera o link `index.html#t=...` com mensagem pronta.
- **Na aluna** (`js/telas/tarefas.js`): cartão "Tarefas do professor" no início, tela com o recado; questões sorteadas com números novos. Ao cumprir: **+30 XP** e medalhas 📋 "Combinado é combinado" (1ª) e 🏅 "Aluna exemplar" (5).
- **Volta**: o relatório leva a situação das 10 últimas tarefas; o professor vê ✅ feita (com acertos), ⏳ pendente, ⚠️ prazo passou ou 📨 enviada.
- Testes: `tests/tarefas.test.js` e `tests/professor-navegador.test.cjs`.

### ✅ Apps separados, como no projeto do 9º ano (01/12/2026, ramo `apps-separados`; publicado e testado pelo dono)
- **`app-conta-comigo/`** (aluna) e **`painel-professor/`** (professor), cada um com página, manifesto, ícone, modo offline (`sw.js`) e CSS próprios. O professor lê as trilhas da pasta da aluna (uma cópia só do conteúdo).
- **Página de entrada** na raiz com os dois cartões. Endereços antigos continuam valendo: `painel.html`, `professor/` e `imprimir.html` levam ao professor; links de tarefa e o app da aluna já instalado abrem direto o app dela; o `sw.js` da raiz só apaga o cache antigo.
- Motores e testes ajustados às duas pastas (lista offline por app, ícones por app, montagem do site). O `tests/professor-navegador.test.cjs` confere também os endereços antigos, a página de entrada e os 2 apps abrindo sem internet.

### ✅ Banco de questões escritas à mão — Proposta A, 1º lote (01/12/2026)
- **54 questões fixas** no estilo ENEM (situações do dia a dia, uma com tabela): 6 por nível em cada trilha, em `js/content/<trilha>/banco-<nível>.js`. Múltipla escolha com **5 alternativas** (erradas = erros típicos) ou resposta numérica/fração, sempre com resolução comentada.
- **Só entram as aprovadas** (`revisada: true`). Na prática de cada nível, **1 ou 2 por rodada** de 10; no Chefão, **1 por trilha** (`js/banco.js`). A memória prefere as inéditas.
- **Revisão do dono**: `npm run banco` gera `relatorios/banco.md` (enunciado, alternativas A–E, gabarito e resolução). Também roda no `npm run preparar`.
- **Conferência**: `tests/banco.test.js` refaz cada gabarito por **força bruta** (lista todos os casos, sem fórmula; `tests/banco/<trilha>.js` e `tests/ajudantes/contagem.js`), confere 5 alternativas distintas e que nenhuma errada também esteja certa. O motor de teoria passou a olhar as alternativas do banco.
- Em 01/12/2026, o dono aprovou as 54 questões do 1º lote (todas com `revisada: true`).

### ✅ Visual premium "caderno de missões" (01/12/2026, em 5 partes, cada uma conferida)
- **Cores num arquivo só**: `app-conta-comigo/css/tema.css` (claro, escuro automático e escuro escolhido), usado pelos dois apps e pela página de entrada. Professor: mesma base com verde-azulado como cor de ação (`.app-professor`).
- **Base**: fundo quadriculado, botões que afundam ao tocar, menu flutuante com ícones desenhados; aba "Erros" virou **Caderno**; jogos viraram **Fliperama**.
- **Início** (`telas/lousa.js`, `css/inicio.css`): lousa com fórmulas de giz, inicial da aluna, selo e título do nível, XP dourado e **missão do dia** (15 questões no dia); trilhas como **mundos** coloridos com anel e medalhas bronze/prata/ouro (7+ acertos no nível).
- **Trilha** (`css/trilha.css`): faixa do mundo, caminho de lições e desafios por nível com medalha.
- **Questão** (`telas/rodada.js`, `css/questao.css`): barra da rodada em pedacinhos, alternativas com letra que viram ✓/✕, elogios variados, resultado com 1 a 3 estrelas.
- **Fliperama, Chefão (arena e troféu), perfil (lousa e medalhas douradas), boas-vindas, página de entrada e app do professor** no mesmo estilo.
- Fonte especial ficou de fora (rede bloqueada); usa a letra do aparelho.

### ✅ Lições em cartões e relatórios do professor (01/12/2026, 9 etapas)
- **Lições** (etapas 1–5): as 18 lições em cartões (`js/telas/licao.js`), uma por arquivo (`<trilha>/licoes/`), com perguntas rápidas, colinha e teste rápido; peças que a aluna mexe (`js/pecas/`: n! crescendo, árvore, tabela de dois dados). Revisão: `npm run licoes`.
- **Minhas colinhas** (etapa 6): `#/colinhas`, as 18 colinhas num lugar só, com filtro e botão de imprimir.
- **Acerto por semana** (etapa 7): `painel-professor/js/semanas.js`, 8 semanas juntando todos os relatórios, com frase de tendência.
- **Assuntos com mais erros** (etapas 8 e 9): `painel-professor/js/assuntos.js`, os 3 assuntos com mais erros no relatório, cada um com o botão "Mandar tarefa sobre isso", que abre a aba Tarefas já com aluna, trilha, níveis, assunto e recado preenchidos (link `#/tarefas?al=…&sk=…`). Testes: `tests/assuntos.test.js` e `professor-navegador.test.cjs`.

### ✅ Jogo da Memória e Simulador de Sorte repaginados (01/12/2026)
- **Memória**: 8 pares (16 cartas, grade 4 × 4) sobre uma mesa; espiada com todas as cartas abertas e contagem 3, 2, 1 antes de valer; placar (pares, jogadas, recorde); verso com o Pipoca; etiqueta "conta" ou "valor" em cada carta. Recorde recomeça (era de 6 pares); medalha "Memória de elefante" passa a ser em até 16 jogadas.
- **Simulador de Sorte**: "Mesa da Sorte" de feltro onde a moeda é jogada e os dados rolam em 3D (`js/games/sorte-mesa.js`, `css/jogos-mesa.css`); contador de lançamentos; o gráfico aparece quando param; o último lançamento mostrado também entra na contagem.

### ✅ Tablet e telas grandes (04/12/2026)
- `app-conta-comigo/css/tablet.css` (vem por último; o celular não muda): a partir de 700px tudo fica 20% maior (soma com a letra dos Ajustes); tablet deitado ganha coluna mais larga, mundos, lições, desafios e alternativas em duas colunas, "Mais jeitos de treinar" em 4 colunas, Fliperama 2 por linha, medalhas 3 (em pé) ou 4 (deitado) por linha e Jogo da Memória com cartas que cabem na altura.
- App do professor (`professor.css`) e página de entrada também ficam maiores no tablet. No Início, "Caderno de erros" foi para o lado do "Fliperama" (sem buraco na grade).
