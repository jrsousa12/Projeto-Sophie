# Plano do Conta Comigo

O que **falta fazer**, em ordem. O que já foi feito está em `HISTORICO.md`; as decisões, em `NOTAS.md`.
Ao concluir uma etapa: tirar daqui e resumir no `HISTORICO.md`.

## ✅ Fase 3 concluída (ver `HISTORICO.md`)
- Falta só o dono testar o Modo Chefão no celular da aluna.

## 🗂️ Banco de questões sem repetição (decidido em 01/12/2026)
Medição: ~5.700 enunciados no total, mas 35 dos 99 tipos geram 8 ou menos (Fatorial básico inteiro: 56). E o app não lembra o que a aluna já viu entre uma rodada e outra.

### Etapa 1 — Memória do que ela viu (✅ feita em 01/12/2026; falta o dono testar)
- Módulo novo `js/memoria.js` (o `store.js` já tem 262 linhas). Chave própria `conta-comigo-vistas`, fora do progresso (não vai no relatório nem na cópia). Guarda impressão digital curta do enunciado → data; limite de ~2.000 (sai a mais antiga).
- Marca como vista ao responder (prática, Treino) e ao entregar o Chefão.
- `criarSessao` recebe a memória: para cada tipo sorteado, tenta até 10 versões e fica com uma inédita; se todas já foram vistas, usa a vista há mais tempo (repete só ao esgotar). Continua função pura, testada no Node.
- Vale para prática por nível, Treino e Chefão. Fora: caderno de erros (repete de propósito) e lista para imprimir (é do professor).
- Teste `tests/memoria.test.js` (simula várias rodadas e confere que não repete enquanto houver inéditas) + entrada no `tests/mapa.json`.
- ⏸️ Dono testa: fazer 3 ou 4 rodadas do mesmo nível e ver se as questões mudam.

### Etapa 2 — Ampliar os tipos pobres
- Motor `npm run variedade` (`ferramentas/variedade.js`): conta as versões de cada tipo; detalhes em `relatorios/variedade.md`. Meta: todo tipo com **15+ versões**; depois de cumprida, vira conferência (o teste falha se algum tipo cair abaixo).
- Ampliar: mais números onde a conta continua viável à mão; onde os números são poucos por natureza (0!, 1!…), 3 ou 4 jeitos diferentes de perguntar e contextos novos. Conferências independentes dos testes acompanham as frases novas.
- ✅ Motor feito (01/12/2026). Medição com meta 15: 65 tipos abaixo (Fatorial 30, Combinações 20, Probabilidade 15).
- ✅ Fatorial feito (01/12/2026): os 33 tipos com 15+ versões (mais números, 2 a 5 jeitos de perguntar, palavras, nomes, matérias e cenas novas). O `tests/fatorial.test.js` falha se algum tipo cair abaixo de 15.
- ⏸️ Dono confere: abrir o Fatorial nos 3 níveis e ver se as perguntas novas estão claras.
- ✅ Combinações feito (01/12/2026): os 33 tipos com 15+ versões (números maiores onde a conta segue boa à mão; senhas com vogais, letras e gabarito de V ou F; pódios e cargos em contextos novos; `C(n, 2)` na múltipla escolha). O `tests/combinacoes.test.js` falha se algum tipo cair abaixo de 15.
- ⏸️ Dono confere: abrir Combinações nos 3 níveis e ver se as perguntas novas estão claras.
- ✅ Probabilidade feito (01/12/2026): os 33 tipos com 15+ versões (mais objetos para listar o espaço amostral, cartas e naipes novos, moedas e dados com 2 ou 3 jeitos de perguntar, "pelo menos uma" e "duas iguais" na múltipla escolha das duas moedas, nomes e banco na fila). O `tests/probabilidade.test.js` falha se algum tipo cair abaixo de 15.
- ⏸️ Dono confere: abrir Probabilidade nos 3 níveis e ver se as perguntas novas estão claras.
- ✅ Meta da Etapa 2 cumprida: os 99 tipos com 15+ versões.

## 💡 Ideias para depois
- Banco de questões escritas à mão (contexto do dia a dia, estilo vestibular/ENEM), revisadas pelo dono (Etapa 3 do plano do banco; adiada em 01/12/2026).
- Professor criar listas de exercícios específicas ou definir a próxima meta da aluna.
- Sincronização em tempo real do painel, o que exigiria um backend.
