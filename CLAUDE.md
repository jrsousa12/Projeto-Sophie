# Conta Comigo — planejamento e guia do projeto

Segue o **protocolo-token** (economia de contexto e tokens), de cumprimento obrigatório. Comando: `/protocolo-token`.

## 0. Contexto do Projeto

- **O que é**: app de matemática para uma aluna da **2ª série do ensino médio**. Quem acompanha é o **professor de reforço** dela.
- **Temas da escola**: fatorial e combinações simples; probabilidade (espaço amostral).
- **Objetivos**: atividades em 3 níveis (**básico, intermediário, difícil**); **explicações em texto** (fundamentais); **joguinhos** para memorização; **painel do professor**.
- **Stack**: app web estático (PWA) em HTML, CSS e JavaScript puro, com módulos ES. Não tem build, framework nem backend. Publicação prevista no GitHub Pages (o professor publica).
- **Comandos úteis**:
  - Servidor local: `npm start` (http://localhost:8080)
  - Testes rápidos: `npm test` (conteúdo das trilhas e estrutura, menos de 1 segundo)
  - Durante a tarefa: `npm run test:mudou` (só os testes ligados ao que mudou, pelo `tests/mapa.json`)
  - Antes de publicar: `npm run preparar` (comando único: lista offline, catálogo, motor de teoria e todos os testes, inclusive os 2 de navegador; cerca de 2 minutos). Só os testes: `npm run test:tudo` (`FOTOS=pasta` salva capturas)
  - Motor de teoria: `npm run teoria` (confere as alternativas de múltipla escolha com as fichas; resumo aqui, detalhes em `relatorios/teoria.md`)
  - Gerados: `npm run offline` (lista do `sw.js`), `npm run catalogo` (`CATALOGO.md`), `npm run icones` (PNG a partir do SVG; `npm run preparar` avisa se o SVG mudou)
  - Trilha nova: `npm run nova-trilha -- <id> "Título"` (cria os arquivos a partir de `ferramentas/moldes/trilha/`, com exemplos `[MODELO]`, o teste e a entrada no mapa)
  - Build e lint: não há
- **Convenções**: as regras de conteúdo (questões, lições, trilha nova, XP) ficam em `js/content/CLAUDE.md`. **Gerados, não editar à mão**: lista `ARQUIVOS` do `sw.js`, `CATALOGO.md`, `icons/*.png` e `icons/origem.txt`, `relatorios/` (a trava `.claude/hooks/trava-gerados.sh` bloqueia edição à mão). Para saber o que já existe, ler `CATALOGO.md` antes de abrir os arquivos de conteúdo.
- **Próximas tarefas**: ver "Planejamento por fases" (Fase 3) e as decisões pendentes em `NOTAS.md`.
- **Público**: o dono é professor e não programa; explicar em português simples.
- **Idioma**: responder sempre em português do Brasil (PT-BR), inclusive resumos, avisos e mensagens de commit. Todo o texto do app também é em PT-BR, com tom leve e encorajador e o mascote Pipoca 🐶.

### Arquitetura
- Funciona **offline**, com `sw.js` usando a estratégia "rede primeiro".
- O **progresso** fica no `localStorage` da aluna (chave `conta-comigo-v1`). Fora do progresso (não vão na cópia nem no relatório): `conta-comigo-sessao` (continuar de onde parou), `conta-comigo-ajustes` e `conta-comigo-instalar-fechado`. Campos novos precisam continuar funcionando com dados salvos antigos: o `load()` em `js/store.js` mescla o estado salvo com `base()`.
- **Painel sem servidor**: a aluna envia pelo WhatsApp o link `painel.html#r=<relatório em base64url>`. O painel guarda o histórico no `localStorage` do professor (chave `conta-comigo-painel-v1`) e aceita vários alunos.
- **Exercícios gerados por funções**, com números sorteados, para evitar que a aluna decore respostas.

### Estrutura
```
index.html / painel.html     app da aluna / painel do professor
imprimir.html                lista ou prova para imprimir, com gabarito (link no painel)
css/base.css, telas.css, jogos.css, extras.css, painel.css, imprimir.css
js/app.js                    rotas (hash) e inicialização
js/telas/*.js                telas (comum.js: toast, medalhas, trechos de HTML e guarda de saída; janela.js: perguntar())
js/quiz.js                   componente de questão (mc, num, frac, steps)
js/fracao.js                 respostas em fração (equivalentes, decimal e %)
js/store.js                  estado, XP, medalhas, caderno de erros, relatório
js/util.js                   fatorial, combinação, frações em HTML, base64url…
js/backup.js, ondeparou.js   cópia de segurança (código CC…) / rodada em andamento
js/treino.js                 escolha do treino inteligente (função pura, testada no Node)
js/ajustes.js, sons.js       letra, tema, sons e vibração (preferências do aparelho)
js/instalar.js, atualizar.js botão Instalar / service worker e aviso de versão nova
js/imprimir.js               folha para imprimir
js/content/                  trilhas: index.js, sessao.js, <trilha>.js + pasta <trilha>/ (+ CLAUDE.md)
js/games/*.js                jogos (recebem ctx = { app, St, toast, checar, setCleanup })
tests/                       um teste por assunto, ajudantes/, mapa.json e rodar.js
ferramentas/                 motores: teoria (+ fichas/), offline, catalogo, icones, preparar
sw.js, manifest.json, icons/
```

## Planejamento por fases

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

### ⏳ Fase 3 — Probabilidade (em andamento: trilha pronta; faltam os jogos e o Modo Chefão)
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
- ✅ **Respostas em fração:** tipo `frac` (`js/fracao.js`): equivalentes, decimal e % arredondados.
- ✅ **Lições e exercícios** dos 3 níveis, medalhas e testes (Etapa A).
- **Jogos (Etapa B):**
  - **Monte o Espaço Amostral:** ela marca todos os resultados possíveis; o jogo avisa se faltou algum ou se ela repetiu.
  - **Simulador de Sorte:** lançar moedas e dados 10, 100 e 1.000 vezes e comparar a frequência com a probabilidade teórica, em gráfico.
- **Modo Chefão (Etapa C):** simulado cronometrado misturando as 3 trilhas, com resultado por trilha.

### 💡 Ideias para depois
- Jogo da Memória também com pares de combinações, por exemplo C(6,2) ↔ 15.
- Professor criar listas de exercícios específicas ou definir a próxima meta da aluna.
- Sincronização em tempo real do painel, o que exigiria um backend.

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
- **Subdiretórios**: um `CLAUDE.md` por pasta-chave (hoje: `js/content/CLAUDE.md`).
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
- **Já existem**: validador de conteúdo por trilha (`tests/<trilha>.test.js`, com conferência independente das respostas); validador de estrutura (`tests/estrutura.test.js`); teste de navegador (`tests/navegador.test.cjs`); testes seletivos (`tests/mapa.json` + `tests/rodar.js`); **motor de teoria** (`ferramentas/teoria.js` + `ferramentas/fichas/<trilha>.json`; calibrar = editar a ficha; o app embaralha as alternativas); **lista offline**, **catálogo** e **ícones** gerados (com conferência); **molde de trilha nova** (`ferramentas/nova-trilha.js` + `ferramentas/moldes/trilha/`); **trava dos gerados**; **comando único** `npm run preparar`; **barra de contexto** (`.claude/settings.json` + `.claude/hooks/barra-contexto.sh`).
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
