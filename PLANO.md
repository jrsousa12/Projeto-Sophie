# Plano do Conta Comigo

O que **falta fazer**, em ordem. O que já foi feito está em `HISTORICO.md`; as decisões, em `NOTAS.md`.
Ao concluir uma etapa: tirar daqui e resumir no `HISTORICO.md`.

## ⏸️ Testes do dono (o que já está pronto e falta conferir)
- **Modo Chefão** no celular da aluna (e os jogos da Fase 3, se ainda não testou).
- **Sem repetição**: fazer 3 ou 4 rodadas do mesmo nível e ver se as questões mudam.
- **Perguntas novas**: abrir Fatorial, Combinações e Probabilidade nos 3 níveis e ver se estão claras.

## ✅ App do professor com tarefas (01/12/2026, ramo `painel-professor`; falta o dono testar)
- Ver `HISTORICO.md`. ⏸️ Dono testa: instalar o app do professor no celular, mandar uma lista e uma meta para a aluna pelo WhatsApp e, depois do relatório dela, ver ✅ e ⏳ na aba Tarefas.

## ✅ Apps separados (01/12/2026, ramo `apps-separados`; falta publicar e o dono testar)
- ⏸️ Dono testa: abrir a página de entrada, instalar os 2 apps e conferir que o ícone antigo da aluna abre o app dela.

## 📝 Proposta A — Banco de questões escritas à mão (aprovada em 01/12/2026: 5 alternativas, 54 questões no 1º lote) — próxima
Questões fixas, com contexto do dia a dia no estilo ENEM/vestibular, escritas pelo Claude e **revisadas pelo dono** antes de entrarem no app.
1. **Arquivos**: `js/content/<trilha>/banco-<nível>.js` (9 arquivos, abaixo de 200 linhas). Cada questão no formato de sempre + `id` fixo e `revisada: false`.
2. **Primeiro lote**: 6 por nível em cada trilha = **54 questões** (texto mais longo, com tabela ou situação; múltipla escolha com 5 alternativas como no ENEM, ou resposta numérica).
3. **Revisão do dono**: motor `npm run banco` gera `relatorios/banco.md` (enunciado, alternativas, gabarito e resolução, fácil de ler). O dono marca o que aprova; só entram no app as `revisada: true`.
4. **Onde aparecem**: na prática de cada nível, **1 ou 2 por rodada** de 10; no Chefão, 1 por trilha. A memória evita repetir enquanto houver inéditas.
5. **Conferência**: o teste refaz a conta de cada resposta (força bruta), confere 5 alternativas distintas e o motor de teoria olha as erradas.

## 💡 Ideias para depois
- Sincronização em tempo real do painel, o que exigiria um backend.
