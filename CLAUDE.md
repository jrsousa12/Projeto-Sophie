# Conta Comigo — planejamento e guia do projeto

## Contexto

- App de matemática para uma aluna da **2ª série do ensino médio**. Quem acompanha é o **professor de reforço** dela.
- Temas que estão caindo na escola:
  - **Fatorial e combinações simples**
  - **Probabilidade (espaço amostral)**
- Objetivos:
  - atividades em 3 níveis: **básico, intermediário e difícil**;
  - **explicações em texto**, que são fundamentais;
  - **joguinhos** que ajudem na memorização;
  - um **painel para o professor** acompanhar o desempenho.
- Todo o texto do app é em **português do Brasil**. O tom é leve e encorajador, com o mascote Pipoca 🐶.

## Decisões de arquitetura

- **App web estático (PWA)** em HTML, CSS e JavaScript puro, com módulos ES. Não tem build, framework nem backend.
- Funciona **offline**, com `sw.js` usando a estratégia "rede primeiro". Pode ser instalado na tela inicial do celular.
- O **progresso** fica no `localStorage` do aparelho da aluna (chave `conta-comigo-v1`). Os campos novos precisam continuar funcionando com dados salvos antigos: o `load()` em `js/store.js` mescla o estado salvo com `base()`.
- **Painel do professor sem servidor**:
  - a aluna gera um link `painel.html#r=<relatório em base64url>` e envia pelo WhatsApp;
  - o painel lê esse link e guarda o histórico no `localStorage` do professor (chave `conta-comigo-painel-v1`). Aceita vários alunos.
- **Exercícios gerados por funções** com números sorteados, para evitar que a aluna decore respostas. Toda questão tem resolução comentada.
- **Hospedagem prevista:** GitHub Pages. O professor vai publicar.

## Estrutura

```
index.html / painel.html     app da aluna / painel do professor
css/style.css, css/painel.css
js/app.js                    rotas (hash) e telas
js/quiz.js                   componente de questão (mc, num, steps)
js/store.js                  estado, XP, medalhas, caderno de erros, relatório
js/util.js                   fatorial, combinação, frações em HTML, base64url…
js/content/index.js          catálogo de TRILHAS, NIVEIS e SKILLS
js/content/sessao.js         monta sessões de 10 questões variadas
js/content/<trilha>.js       SKILLS, LICOES, GERADORES e sessao de cada trilha
js/games/*.js                jogos (recebem ctx = { app, St, toast, checar, setCleanup })
tests/conteudo.test.js       valida os geradores (npm test)
sw.js, manifest.json, icons/
```

## Convenções de conteúdo

- **Questão:**
  ```js
  {
    skill, type: 'num' | 'mc' | 'steps', prompt (HTML),
    answer, options?, steps?, answerText?, solution (HTML)
  }
  ```
  `level` e `trilha` são preenchidos pela sessão.
- **Múltipla escolha:** 4 alternativas distintas, que precisam incluir a resposta. A única exceção é "a ordem importa?", com 2.
- **Lição:**
  ```js
  { id, titulo, resumo, html, check }
  ```
  O `html` segue sempre a mesma estrutura:
  - explicação;
  - `.formula`;
  - `.exemplo`, com exemplo resolvido;
  - `.armadilha`, com o erro comum.
- **Frações:** usar `frac(num, den)` de `util.js`. Separar com `·` para multiplicação e `−` para subtração.
- **Ao criar uma trilha nova:**
  1. Ativá-la em `content/index.js`, com `ativa`, `licoes`, `sessao` e `niveis` (descrição de cada nível).
  2. Adicionar as medalhas em `store.js`. As regras de leitura e de 7+ acertos por nível são geradas automaticamente para cada trilha ativa.
  3. Incluir os arquivos novos na lista do `sw.js` e mudar a versão do cache.
  4. Cobrir os geradores em `tests/conteudo.test.js`, de preferência com uma conferência independente da resposta (força bruta ou outra fórmula).
- **XP:** básico 10, intermediário 20, difícil 35. Lição concluída vale 20. Na revisão do caderno de erros vale metade. Cada nível do jogador tem 200 XP.
- **Caderno de erros:** a questão errada entra no caderno e sai depois de 2 acertos na revisão.

## Como testar

```bash
npm start     # servidor em http://localhost:8080
npm test      # gera e confere milhares de questões
```

Para conferir as telas, use Playwright com a emulação `devices['Pixel 7']`. Verifique o console sem erros, a ausência de rolagem horizontal e o painel aberto pelo link do relatório.

## Planejamento por fases

### ✅ Fase 1 — Fatorial (concluída)
- **Lições:** o que é fatorial; 0! = 1; contas com fatorial; frações; fatorial com letras; equações.
- **Exercícios:**
  - **básico:** calcular n!, 0! e 1!, pegadinhas de soma e produto, n! = n·(n−1)!;
  - **intermediário:** a!/b!, a!/(b!c!), descobrir n, simplificar expressões com n, diferença de fatoriais, filas;
  - **difícil:** equações (uma delas em passos guiados), simplificações grandes, filas com restrição.
- **Jogos:** Fatorial Relâmpago (60 segundos, teclado próprio) e Memória do Fatorial (6 pares).
- **Gamificação:** XP, sequência de dias, medalhas, caderno de erros, painel do professor e PWA.

### ✅ Fase 2 — Combinações simples (concluída)
- **Lições:** princípio fundamental da contagem; a ordem importa?; arranjos; combinações; propriedades; problemas clássicos.
- **Exercícios:**
  - **básico:** princípio da contagem, senhas, ordem importa?, C(n,p), propriedades;
  - **intermediário:** pódio e cargos, comissões, apertos de mão, combinações complementares, arranjo × combinação, pessoa obrigatória ou proibida;
  - **difícil:** comissões mistas, "pelo menos um", diagonais, triângulos com pontos alinhados, C(n,2) = k, loteria em passos guiados.
- **Jogo:** Importa a ordem? (15 de 26 situações, com explicação quando ela erra).
- **Painel:** estatísticas separadas por trilha.

### ⏳ Fase 3 — Probabilidade (próxima)
- **Lições previstas:**
  1. Experimento aleatório e espaço amostral (moedas, dados, urnas)
  2. Eventos (evento certo, impossível, complementar)
  3. P(A) = casos favoráveis / casos possíveis (frações, decimais, %)
  4. Evento complementar: P(não A) = 1 − P(A)
  5. Dois dados e tabelas de dupla entrada
  6. Probabilidade com combinações (ex.: 2 ases do baralho = C(4,2)/C(52,2) = 1/221; Mega-Sena = 1/50.063.860)
- **Exercícios por nível:**
  - **básico:** listar ou contar o espaço amostral, probabilidades simples com moeda, dado e urna;
  - **intermediário:** soma de dois dados, complementar, "pelo menos uma cara";
  - **difícil:** probabilidade com combinações, retiradas sem reposição, comitês.
- **Respostas em fração:** aceitar respostas equivalentes (2/4 = 1/2) e também decimal ou porcentagem. Isso exige um novo tipo de resposta em `quiz.js`.
- **Jogos:**
  - **Monte o Espaço Amostral:** ela marca todos os resultados possíveis; o jogo avisa se faltou algum ou se ela repetiu.
  - **Simulador de Sorte:** lançar moedas e dados 10, 100 e 1.000 vezes e comparar a frequência com a probabilidade teórica, em gráfico.
- **Modo Chefão:** simulado cronometrado misturando as 3 trilhas, com resultado por trilha.

### 💡 Ideias para depois
- Jogo da Memória também com pares de combinações, por exemplo C(6,2) ↔ 15.
- Professor criar listas de exercícios específicas ou definir a próxima meta da aluna.
- Sincronização em tempo real do painel, o que exigiria um backend.
