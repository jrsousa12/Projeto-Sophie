# Notas e decisões

Memória do projeto (protocolo-token, seção 8): decisões tomadas e pendências, para não serem perguntadas de novo.

## Decisões
- 30/11/2026: público é uma aluna da 2ª série do ensino médio; acompanhamento pelo professor de reforço via painel.
- 30/11/2026: painel sem servidor; o relatório vai por link no WhatsApp.
- 30/11/2026: publicação no GitHub Pages, feita pelo professor.
- 30/11/2026: protocolo-token aplicado (origem: `jrsousa12/projeto-plataforma-de-fisica`).

## Pendentes de decisão do dono (protocolo-token)
1. Dividir os arquivos acima de 300 linhas, ou registrá-los como exceção:
   - `js/content/fatorial.js` (494) → `fatorial-licoes.js` + `fatorial-exercicios.js` + `fatorial-jogos.js`
   - `js/content/combinacoes.js` (471) → `combinacoes-licoes.js` + `combinacoes-exercicios.js` (+ situações do jogo)
   - `js/app.js` (428) → `telas/inicio.js`, `telas/trilha.js`, `telas/sessao.js`, `telas/perfil.js` + `app.js` só com as rotas
   - `css/style.css` (320) → `base.css` + `quiz.css` + `jogos.css`
2. Guardar o teste de navegador (hoje fora do projeto) em `tests/navegador.test.cjs`, com ajudante comum, e separar os testes por trilha com testes seletivos.
3. Motor de teoria com uma ficha por trilha (ideias erradas comuns) para conferir as alternativas de múltipla escolha.
4. Barra de contexto no projeto (`.claude/settings.json` + `.claude/hooks/barra-contexto.sh`).
