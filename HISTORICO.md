# Histórico do Conta Comigo

O que **já foi feito**, por fase. O que falta fica em `PLANO.md`; as decisões e o porquê, em `NOTAS.md`.
Ao concluir uma etapa, ela sai do `PLANO.md` e entra aqui (resumida).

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

### ✅ Fase 3, Etapa A — Probabilidade (trilha)
- **Lições:** experimento aleatório e espaço amostral; eventos; P(A) = favoráveis / possíveis; complementar; dois dados e tabela de dupla entrada; probabilidade com combinações.
- **Exercícios:** básico (espaço amostral, moeda, dado, urna); intermediário (soma de dois dados, complementar, "pelo menos uma cara"); difícil (combinações, sem reposição, comitês).
- **Respostas em fração:** tipo `frac` (`js/fracao.js`): aceita equivalentes, decimal e % arredondados.
- Medalhas e testes da trilha.

### ✅ Fase 3, Etapa B — Probabilidade (jogos)
- **Monte o Espaço Amostral** (`js/games/espaco.js` + `espaco-dados.js`): 5 rodadas sorteadas entre 9 experimentos (moedas, dado, filhos, roleta, presidente e vice, sorvete, urna); avisa repetido, impossível e quantos faltam (dica a partir da 2ª conferida); no fim mostra Ω e o porquê do total.
- **Simulador de Sorte** (`js/games/sorte.js` + `sorte-calc.js`): moeda, dado e soma de 2 dados, 10/100/1.000 vezes; gráfico obtido × teórico e histórico da maior diferença (Lei dos Grandes Números).
- Medalhas "Nada escapa" e "Grandes números"; recordes no relatório e no painel; teste `tests/jogos-probabilidade.test.js` e navegador com os 5 jogos.

### ✅ Projeto (ferramentas e processo)
- Protocolo-token: arquivos pequenos, testes guardados e seletivos (`tests/mapa.json`), barra de contexto, trava dos gerados.
- Motores: teoria, lista offline, catálogo, ícones, molde de trilha nova, comando único `npm run preparar`.
- Varredura do código (`npm run varrer`): segredos, e-mails, conflitos, `console.log`, links quebrados e espaços.
- GitHub Actions (`.github/workflows/publicar.yml`): confere tudo a cada envio e publica no GitHub Pages pelo ramo principal, com versão de cache automática.
- `HISTORICO.md` (feito) separado do `PLANO.md` (a fazer).
