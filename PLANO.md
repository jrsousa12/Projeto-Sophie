# Plano do Conta Comigo

O que **falta fazer**, em ordem. O que já foi feito está em `HISTORICO.md`; as decisões, em `NOTAS.md`.
Ao concluir uma etapa: tirar daqui e resumir no `HISTORICO.md`.

## ⏸️ Testes do dono (o que já está pronto e falta conferir)
- **Visual novo** (caderno de missões) no celular, nos temas claro e escuro: início, trilha, questão, Fliperama, Chefão, perfil, app do professor e página de entrada.
- **Modo Chefão** no celular da aluna (e os jogos da Fase 3, se ainda não testou).
- **Sem repetição**: fazer 3 ou 4 rodadas do mesmo nível e ver se as questões mudam.
- **Perguntas novas**: abrir Fatorial, Combinações e Probabilidade nos 3 níveis e ver se estão claras.

## ✅ App do professor com tarefas (01/12/2026, ramo `painel-professor`; falta o dono testar)
- Ver `HISTORICO.md`. ⏸️ Dono testa: instalar o app do professor no celular, mandar uma lista e uma meta para a aluna pelo WhatsApp e, depois do relatório dela, ver ✅ e ⏳ na aba Tarefas.

## ✅ Proposta A — Banco à mão, 1º lote (01/12/2026; 54 aprovadas pelo dono)
- ⏸️ Dono testa: fazer rodadas de prática e um Chefão e ver se aparecem as questões com situação (1 ou 2 por rodada).
- ✅ 2º lote (01/12/2026): mais 54 questões (b7–b12, i7–i12, d7–d12 em cada trilha), aprovadas pelo dono. Banco com 108 no app.

## 🚧 Repaginar as lições e os relatórios do professor (aprovado em 01/12/2026)
- ✅ **Etapa 1**: lição em cartões (`js/telas/licao.js`, `css/licao.css`), com perguntas rápidas, colinha e teste rápido. Piloto: Fatorial, lição 1. ⏸️ Dono confere no celular.
- ✅ **Etapa 2**: peças que a aluna mexe (`js/pecas/`): n! crescendo (Fatorial 1), árvore de possibilidades (Combinações 1) e tabela 6×6 de dois dados (Probabilidade 1). ⏸️ Dono confere no celular.
- ✅ **Etapa 3**: lições separadas (`<trilha>/licoes/<id>.js`), as 6 de Fatorial em cartões e relatório de revisão (`npm run licoes` → `relatorios/licoes.md`). ⏸️ Dono revisa o relatório.
- ✅ **Etapa 4**: as 6 lições de Combinações em cartões (c2 a c6 reescritas, com 2 perguntas rápidas e colinha cada). ⏸️ Dono revisa em `relatorios/licoes.md`.
- ✅ **Etapa 5**: as 6 lições de Probabilidade em cartões (p2 a p6 reescritas, com 2 perguntas rápidas e colinha cada; p5 ganhou a tabela de dois dados para marcar). ⏸️ Dono revisa em `relatorios/licoes.md`.
- ✅ **Etapa 6**: "Minhas colinhas" (`js/telas/colinhas.js`, rota `#/colinhas`): as 18 colinhas num lugar só, com ✓ nas lições estudadas, filtro por mundo e botão de imprimir. Atalhos no início e em cada trilha. ⏸️ Dono confere no celular.
- ✅ **Etapa 7**: gráfico "Acerto por semana" no relatório do professor (`painel-professor/js/semanas.js`): 8 semanas (segunda a domingo), juntando os dias de todos os relatórios recebidos, com cor por faixa e frase de tendência (subiu, caiu ou estável). ⏸️ Dono confere no celular.
- **Etapas 8 e 9** (professor): os 3 assuntos com mais erros e botão "mandar tarefa sobre isso".

## 💡 Ideias para depois
- Sincronização em tempo real do painel, o que exigiria um backend.
