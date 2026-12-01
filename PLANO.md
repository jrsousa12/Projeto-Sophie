# Plano do Conta Comigo

O que **falta fazer**, em ordem. O que já foi feito está em `HISTORICO.md`; as decisões, em `NOTAS.md`.
Ao concluir uma etapa: tirar daqui e resumir no `HISTORICO.md`.

## ⏸️ Testes do dono (o que já está pronto e falta conferir)
- **Modo Chefão** no celular da aluna (e os jogos da Fase 3, se ainda não testou).
- **Sem repetição**: fazer 3 ou 4 rodadas do mesmo nível e ver se as questões mudam.
- **Perguntas novas**: abrir Fatorial, Combinações e Probabilidade nos 3 níveis e ver se estão claras.

## 📝 Proposta A — Banco de questões escritas à mão (aguarda aprovação)
Questões fixas, com contexto do dia a dia no estilo ENEM/vestibular, escritas pelo Claude e **revisadas pelo dono** antes de entrarem no app.
1. **Arquivos**: `js/content/<trilha>/banco-<nível>.js` (9 arquivos, abaixo de 200 linhas). Cada questão no formato de sempre + `id` fixo e `revisada: false`.
2. **Primeiro lote**: 6 por nível em cada trilha = **54 questões** (texto mais longo, com tabela ou situação; múltipla escolha com 5 alternativas como no ENEM, ou resposta numérica).
3. **Revisão do dono**: motor `npm run banco` gera `relatorios/banco.md` (enunciado, alternativas, gabarito e resolução, fácil de ler). O dono marca o que aprova; só entram no app as `revisada: true`.
4. **Onde aparecem**: na prática de cada nível, **1 ou 2 por rodada** de 10; no Chefão, 1 por trilha. A memória evita repetir enquanto houver inéditas.
5. **Conferência**: o teste refaz a conta de cada resposta (força bruta), confere 5 alternativas distintas e o motor de teoria olha as erradas.

## 📝 Proposta B — Listas e metas do professor (aguarda aprovação)
O painel hoje só **recebe** o relatório da aluna. A ideia é o caminho de volta, também pelo WhatsApp, sem servidor.
1. **No painel**: botão "Mandar tarefa" (módulo novo `js/painel-tarefa.js`; `painel.js` já tem 207 linhas). Dois tipos:
   - **Lista**: escolher trilha(s), nível(is) e assuntos (habilidades), quantidade (5 a 20) e prazo opcional.
   - **Meta**: por exemplo, "acertar 7 de 10 no intermediário de Combinações até sexta".
2. **Link**: o painel gera `index.html#t=<tarefa em base64url>` com uma mensagem pronta para o WhatsApp.
3. **No app da aluna**: ao abrir o link, a tarefa fica guardada no progresso (campo novo `tarefas`, compatível com dados antigos) e aparece um cartão **"Tarefa do professor 📋"** no início, com o prazo. As questões são sorteadas pelos geradores (números novos), como no resto do app.
4. **Volta ao professor**: o relatório passa a levar a situação de cada tarefa (feita ou não, acertos, data); o painel mostra ✅/⏳ ao lado de cada uma. Medalha e XP extra ao cumprir.
5. **Testes**: lógica pura testada no Node (`tests/tarefas.test.js`) + passo no teste de navegador (painel gera o link → app abre → aluna faz → relatório volta).

## 💡 Ideias para depois
- Sincronização em tempo real do painel, o que exigiria um backend.
