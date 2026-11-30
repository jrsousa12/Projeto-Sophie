# Conteúdo (trilhas, lições e geradores)

Regras do domínio de conteúdo, trazidas do `CLAUDE.md` da raiz (protocolo-token, seção 2).

## Questão
```js
{ skill, type: 'num' | 'mc' | 'steps', prompt (HTML), answer, options?, steps?, answerText?, solution (HTML) }
```
- `level` e `trilha` são preenchidos pela sessão (`sessao.js`).
- **Múltipla escolha:** 4 alternativas distintas, que precisam incluir a resposta. A única exceção é "a ordem importa?", com 2. O app **embaralha** as alternativas.
- Toda questão tem **resolução comentada** em `solution`.

## Lição
```js
{ id, titulo, resumo, html, check }
```
O `html` segue sempre a mesma estrutura: explicação → `.formula` → `.exemplo` (exemplo resolvido) → `.armadilha` (erro comum).

## Escrita
- Frações com `frac(num, den)` de `util.js`.
- Multiplicação com `·`, subtração com `−`.
- Texto em PT-BR, tom leve e encorajador.

## Trilha nova
1. Criar `js/content/<trilha>.js` com `SKILLS`, `LICOES`, `GERADORES` e `sessao = criarSessao(GERADORES, '<id>')`.
2. Ativá-la em `index.js`, com `ativa`, `licoes`, `sessao` e `niveis` (descrição de cada nível).
3. Adicionar as medalhas em `js/store.js`. As regras de leitura e de 7+ acertos por nível são geradas automaticamente para cada trilha ativa.
4. Incluir os arquivos novos na lista do `sw.js` e mudar a versão do cache.
5. Cobrir os geradores em `tests/conteudo.test.js`, de preferência com uma conferência independente da resposta (força bruta ou outra fórmula).

## Pontuação
- **XP:** básico 10, intermediário 20, difícil 35. Lição concluída vale 20. Na revisão do caderno de erros vale metade. Cada nível do jogador tem 200 XP.
- **Caderno de erros:** a questão errada entra no caderno e sai depois de 2 acertos na revisão.
