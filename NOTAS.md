# Notas e decisões

Memória do projeto (protocolo-token, seção 8): decisões tomadas e pendências, para não serem perguntadas de novo.

## Decisões
- 30/11/2026: público é uma aluna da 2ª série do ensino médio; acompanhamento pelo professor de reforço via painel.
- 30/11/2026: painel sem servidor; o relatório vai por link no WhatsApp.
- 30/11/2026: publicação no GitHub Pages, feita pelo professor.
- 30/11/2026: protocolo-token aplicado (origem: `jrsousa12/projeto-plataforma-de-fisica`).
- 30/11/2026: o dono aprovou dividir os 4 arquivos acima de 300 linhas (feito: conteúdo por pasta de trilha, `js/telas/`, CSS em 3 arquivos).
- 30/11/2026: o dono aprovou os testes guardados (feito: um teste por assunto, teste de navegador, mapa de testes seletivos).
- 30/11/2026: o dono pediu o motor de teoria (conferência automática das alternativas) e a barra de contexto (feitos), e os motores que faltavam: lista offline, catálogo, ícones e comando único `npm run preparar` (feitos).
- 30/11/2026: o dono pediu mais 3 motores (feitos): molde de trilha nova (`npm run nova-trilha`), conferência dos ícones no `npm run preparar` e trava dos arquivos gerados.
- 30/11/2026: motor de item único e trava de leitura não se aplicam (não há dados em linhas enormes).

## Para revisar com o dono
- Fichas do motor de teoria (`ferramentas/fichas/*.json`): ideias erradas escritas pelo Claude; o dono deve conferir se batem com os erros que vê nas aulas. A de Probabilidade será usada na Fase 3.
