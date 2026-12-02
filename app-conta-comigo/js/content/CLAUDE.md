# Conteúdo (trilhas, lições e geradores)

Regras do domínio de conteúdo, trazidas do `CLAUDE.md` da raiz (protocolo-token, seção 2).
Os caminhos `js/...` daqui são dentro de `app-conta-comigo/` (o app do professor lê estas trilhas de lá).

## Questão
```js
{ skill, type: 'num' | 'mc' | 'frac' | 'steps', prompt (HTML), answer, options?, steps?, answerText?, solution (HTML) }
```
- **Fração (`frac`):** `answer` é a fração simplificada em texto (`'1/2'`, `'1/50.063.860'`, `'1'`); use `pFrac()` de `probabilidade/exercicios-base.js` ou `fracTexto()` de `js/fracao.js`. Aceita equivalentes (2/4, com dica para simplificar), decimal (mín. 2 casas) e % (mín. 1 casa).
- `level` e `trilha` são preenchidos pela sessão (`sessao.js`).
- **Múltipla escolha:** 4 alternativas distintas, que precisam incluir a resposta. A única exceção é "a ordem importa?", com 2. O app **embaralha** as alternativas. As erradas devem ser **erros típicos** do caso (não sorteadas de uma lista genérica); o motor de teoria sugere os que faltam.
- Toda questão tem **resolução comentada** em `solution`.

## Tipos extras de uma trilha
- Além de `exercicios-base.js` e `exercicios-dificil.js`, cada trilha tem `novas-basico.js`, `novas-intermediario.js` e `novas-dificil.js` (5 tipos cada). O `js/content/<trilha>.js` junta tudo em `GERADORES`.
- Tipo novo: conferência independente em `tests/<trilha>.test.js` via `conferePorGerador()` (o teste falha se um gerador ficar sem conferência).

## Banco à mão (Proposta A)
- Arquivos `<trilha>/banco-basico.js`, `banco-intermediario.js`, `banco-dificil.js`; o `<trilha>.js` exporta `BANCO` e o `index.js` o liga à trilha (`banco`).
- Questão fixa: `{ id: 'fat-b1', revisada: false, skill, type: 'mc' | 'num' | 'frac', prompt, options?, answer, solution }`. Prefixos `fat`/`cmb`/`prb` + `b`/`i`/`d`.
- Múltipla escolha com **5 alternativas** (estilo ENEM), erradas = erros típicos. Tabela no enunciado: `<table class="tabela">`.
- Questão nova precisa de conferência por força bruta em `tests/banco/<trilha>.js` (o teste falha sem ela). Só aparece no app com `revisada: true` (aprovação do dono via `npm run banco`).

## Lição
```js
// formato novo (cartões, tela em js/telas/licao.js):
{ id, titulo, resumo, cartoes: [{ titulo?, html, peca? } | { pergunta: <questão mc> }], colinha, check }
// formato antigo (texto corrido), até a lição ser reescrita:
{ id, titulo, resumo, html, check }
```
- Cartões: 4 a 10, uma ideia curta em cada; ao menos 1 **pergunta rápida** (mc, 4 alternativas, sem XP e sem caderno de erros). Depois vêm a **colinha** (resumo curto em `<ul>`) e o teste rápido `check` (vale XP).
- **Peças interativas** (`peca`, em `js/pecas/`, contas em `logica.js`): `{ tipo: 'fatorial', inicio?, max?, objeto?, nome? }`, `{ tipo: 'arvore', unidade?, etapas: [{ nome, itens }] }` (2 ou 3 etapas, até 24 caminhos) e `{ tipo: 'dados', desafios: [{ texto, teste: (a, b) => bool }] }`.
- Os blocos `.formula`, `.exemplo` (exemplo resolvido) e `.armadilha` (erro comum) continuam obrigatórios, em algum cartão (ou no `html`). Os testes conferem tudo isso.

## Escrita
- Frações com `frac(num, den)` de `util.js`.
- Multiplicação com `·`, subtração com `−`.
- Texto em PT-BR, tom leve e encorajador.

## Trilha nova
0. **Começar pelo molde**: `npm run nova-trilha -- <id> "Título"` faz os passos 1 e 6 com exemplos `[MODELO]` (o teste falha se a trilha for ativada com eles).
1. Criar a pasta `js/content/<trilha>/` com `licoes.js`, `exercicios-base.js` (básico e intermediário) e `exercicios-dificil.js`, cada um abaixo de 200 linhas. O arquivo `js/content/<trilha>.js` só junta as partes: `SKILLS`, `GERADORES` e `sessao = criarSessao(GERADORES, '<id>')`.
2. Ativá-la em `index.js`, com `ativa`, `licoes`, `sessao` e `niveis` (descrição de cada nível).
3. Adicionar as medalhas em `js/store.js`. As regras de leitura e de 7+ acertos por nível são geradas automaticamente para cada trilha ativa.
4. Criar a ficha `ferramentas/fichas/<trilha>.json` (6 a 10 ideias erradas comuns + erros de conta), conferida pelo dono.
5. Rodar `npm run preparar`: atualiza a lista offline do `sw.js` (com nova versão do cache) e o `CATALOGO.md`, confere as alternativas pelo motor de teoria e roda todos os testes.
6. Criar `tests/<trilha>.test.js` usando `tests/ajudantes/questoes.js`, com conferência independente da resposta (força bruta ou outra fórmula) e um contador que falha se as conferências pararem de acontecer. Registrar o teste em `tests/mapa.json`.

## Pontuação
- **XP:** básico 10, intermediário 20, difícil 35. Lição concluída vale 20. Na revisão do caderno de erros vale metade. Cada nível do jogador tem 200 XP.
- **Caderno de erros:** a questão errada entra no caderno e sai depois de 2 acertos na revisão.
