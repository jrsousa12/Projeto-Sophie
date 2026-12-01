# Catálogo do conteúdo

> Gerado por `npm run catalogo`. Não editar à mão.

## Fatorial (`fatorial`)

**Lições**

- `f1` O que é fatorial? — A definição de n! e de onde ela vem.
- `f2` Por que 0! = 1? — Os casos especiais 0! e 1!.
- `f3` Contas com fatorial — Somar, subtrair e multiplicar sem cair em pegadinha.
- `f4` Frações com fatorial — Expandir o maior até aparecer o menor e cortar.
- `f5` Fatorial com letras — Simplificar expressões como (n + 1)! / n!.
- `f6` Equações com fatorial — Simplificar, montar a equação e descartar o que não serve.

**Exercícios** (gerador → habilidade: exemplo)

- Básico:
  - `calcN` → Calcular fatorial (num): Calcule 5!
  - `zeroUm` → 0! e 1! (mc): Quanto vale 0!?
  - `somaArmadilha` → Somas, produtos e diferenças (mc): 4! + 2! é igual a:
  - `produtoArmadilha` → Somas, produtos e diferenças (mc): Quanto vale 3 · 3!?
  - `recursiva` → n! = n · (n − 1)! (num): Complete: 7! = 7 · ___!
- Intermediário:
  - `fracSimples` → Simplificar frações com fatorial (num): Calcule 11!/9!
  - `fracDupla` → Simplificar frações com fatorial (num): Calcule 5!/(3! · 2!)
  - `inverso` → Descobrir n a partir de n! (num): Se n! = 5.040, quanto vale n?
  - `letrasMC` → Fatorial com letras (n) (mc): Simplifique: n!/((n − 2)!)
  - `diferenca` → Somas, produtos e diferenças (num): Calcule 5! − 4!
  - `fila` → Problemas de filas (permutações) (num): De quantas formas diferentes 4 atletas podem chegar em uma corrida (sem empates)?
- Difícil:
  - `eqPassos` → Equações com fatorial (steps): Resolva a equação ((n + 1)!)/((n − 1)!) = 56
  - `eqNN2` → Equações com fatorial (num): Resolva: n!/((n − 2)!) = 72. Quanto vale n?
  - `eqN2` → Equações com fatorial (num): Resolva: (n + 2)! = 12 · n!. Quanto vale n?
  - `simpSoma` → Somas, produtos e diferenças (num): Calcule (7! + 8!)/7!
  - `fracGrande` → Simplificar frações com fatorial (num): Calcule 15!/(13! · 2!)
  - `filaJuntos` → Problemas de filas (permutações) (num): 4 amigos, entre eles Ana e Bia, vão tirar uma foto lado a lado. De quantas formas eles po…
  - `filaPrimeiro` → Problemas de filas (permutações) (num): 6 pessoas vão formar uma fila, mas a mais velha precisa ser a primeira. Quantas filas dif…

## Combinações simples (`combinacoes`)

**Lições**

- `c1` Princípio fundamental da contagem — Quando as escolhas são feitas em etapas, multiplique.
- `c2` A ordem importa? — A pergunta que decide entre arranjo e combinação.
- `c3` Arranjos simples — Escolher p de n quando a ordem importa.
- `c4` Combinações simples — Escolher p de n quando a ordem não importa.
- `c5` Propriedades e atalhos — C(n, 0), C(n, 1) e as combinações complementares.
- `c6` Problemas clássicos — Apertos de mão, diagonais, comissões mistas e “pelo menos um”.

**Exercícios** (gerador → habilidade: exemplo)

- Básico:
  - `pfc` → Princípio fundamental da contagem (num): Uma pessoa tem 2 camisetas, 2 bermudas e 2 pares de tênis. Quantos looks diferentes ela p…
  - `senha` → Princípio fundamental da contagem (num): Quantas senhas de 3 dígitos (de 0 a 9) existem sem repetir dígitos?
  - `ordemMC` → Decidir se a ordem importa (mc): Escolher 3 pessoas para formar uma comissão. A ordem importa?
  - `cSimples` → Calcular C(n, p) (num): Calcule C(4, 2)
  - `cProp` → Propriedades de C(n, p) (num): Quanto vale C(26, 26)?
- Intermediário:
  - `arranjo` → Arranjos simples (num): Um clube com 7 sócios vai eleger um presidente e um tesoureiro. Quantos resultados são po…
  - `comissao` → Problemas de combinação (num): De quantas formas uma comissão de 2 alunos pode ser escolhida numa turma de 9?
  - `apertos` → Problemas de combinação (num): Numa reunião com 11 pessoas, cada uma cumprimenta todas as outras com um aperto de mão, u…
  - `propSim` → Propriedades de C(n, p) (num): Calcule C(22, 20)
  - `decisao` → Decidir se a ordem importa (mc): Entre 6 alunos, serão escolhidos 2 representantes com a mesma função. Quantas escolhas sã…
  - `fixa` → Combinações com restrição (num): Uma comissão de 3 pessoas será escolhida entre 7. Quantas comissões são possíveis se o Ca…
- Difícil:
  - `mista` → Combinações com restrição (num): Um grupo tem 7 rapazes e 5 moças. Quantas comissões podem ser formadas com 2 rapazes e 1 …
  - `peloMenos` → Combinações com restrição (num): Há 4 rapazes e 3 moças. Quantas comissões de 4 pessoas têm pelo menos uma moça?
  - `diagonais` → Problemas de combinação (num): Quantas diagonais tem um dodecágono (12 lados)?
  - `triangulos` → Combinações com restrição (num): São marcados 11 pontos em um plano. Exatamente 4 deles estão sobre uma mesma reta, e não …
  - `eqC2` → Calcular C(n, p) (num): Se C(n, 2) = 10, quanto vale n?
  - `loteriaPassos` → Problemas de combinação (steps): Numa loteria, o apostador marca 3 números entre 1 e 25. Quantos jogos diferentes existem?

## Probabilidade (`probabilidade`)

**Lições**

- `p1` Experimento aleatório e espaço amostral — Antes de calcular chances, liste tudo o que pode acontecer.
- `p2` Eventos — Evento é uma parte do espaço amostral: o que você quer que aconteça.
- `p3` Calculando P(A) — Probabilidade = casos favoráveis ÷ casos possíveis.
- `p4` Evento complementar — Às vezes é mais fácil calcular a chance de NÃO acontecer.
- `p5` Dois dados e a tabela de dupla entrada — Com dois dados, são 36 resultados: monte a tabela e conte.
- `p6` Probabilidade com combinações — Quando a ordem não importa, conte os casos com C(n, p).

**Exercícios** (gerador → habilidade: exemplo)

- Básico:
  - `espaco` → Espaço amostral (num): Lançamos 4 moedas ao mesmo tempo. Quantos elementos tem o espaço amostral?
  - `listarEspaco` → Espaço amostral (mc): Qual é o espaço amostral para uma moeda duas vezes?
  - `dado` → Calcular P(A) (frac): Ao lançar um dado comum, qual a probabilidade de sair um número primo?
  - `urna` → Calcular P(A) (frac): Uma urna tem 7 vermelhas e 9 verdes. Sorteando uma bola, qual a probabilidade de ela ser …
  - `carta` → Calcular P(A) (frac): De um baralho comum de 52 cartas, tiramos uma ao acaso. Qual a probabilidade de ser uma f…
- Intermediário:
  - `somaDados` → Dois dados (frac): Lançando dois dados comuns, qual a probabilidade de a soma ser 3?
  - `dadosEvento` → Dois dados (frac): Lançando dois dados comuns, qual a probabilidade de os dois números serem pares?
  - `complementar` → Evento complementar (frac): A probabilidade de um time vencer o próximo jogo é 95%. Qual a probabilidade de ele não v…
  - `peloMenos` → Evento complementar (frac): Lançamos 4 moedas. Qual a probabilidade de sair pelo menos uma coroa?
  - `duasMoedasMC` → Dois dados (mc): Para duas moedas, qual a probabilidade de sair uma cara e uma coroa (em qualquer ordem)?
- Difícil:
  - `urnaJunto` → Probabilidade com combinações (frac): Uma urna tem 5 bolas brancas e 3 pretas. Retirando 3 bolas de uma vez, qual a probabilida…
  - `comite` → Probabilidade com combinações (frac): Um grupo tem 4 homens e 5 mulheres. Sorteando uma comissão de 3 pessoas, qual a probabili…
  - `semReposicao` → Retiradas com e sem reposição (frac): Uma caixa tem 4 bolas vermelhas e 6 azuis. Retiramos duas bolas, uma depois da outra, sem…
  - `comVsSem` → Retiradas com e sem reposição (frac): Uma urna tem 5 bolas verdes e 5 amarelas. Tiramos uma bola, devolvemos à urna e tiramos o…
  - `duasCartas` → Probabilidade com combinações (frac): De um baralho de 52 cartas, tiramos 2 cartas ao acaso. Qual a probabilidade de serem duas…
  - `peloMenosUma` → Probabilidade com combinações (frac): Numa turma com 3 meninas e 3 meninos, sorteiam-se 2 alunos para uma apresentação. Qual a …
  - `loteria` → Probabilidade com combinações (frac): Numa loteria, são sorteados 3 números entre 26. Fazendo uma aposta simples (escolhendo 3 …
  - `cartasPassos` → Probabilidade com combinações (steps): Tiramos 2 cartas de um baralho de 52. Vamos calcular a chance de saírem duas cartas de ou…
  - `erroMC` → Retiradas com e sem reposição (mc): Uma urna tem 6 bolas brancas e 2 pretas. Tirando duas bolas sem reposição, qual a probabi…

## Habilidades

- `f-calculo` Calcular fatorial
- `f-zero` 0! e 1!
- `f-operacoes` Somas, produtos e diferenças
- `f-recursiva` n! = n · (n − 1)!
- `f-fracao` Simplificar frações com fatorial
- `f-letras` Fatorial com letras (n)
- `f-inverso` Descobrir n a partir de n!
- `f-equacao` Equações com fatorial
- `f-aplicacao` Problemas de filas (permutações)
- `c-pfc` Princípio fundamental da contagem
- `c-ordem` Decidir se a ordem importa
- `c-arranjo` Arranjos simples
- `c-formula` Calcular C(n, p)
- `c-propriedade` Propriedades de C(n, p)
- `c-problemas` Problemas de combinação
- `c-restricao` Combinações com restrição
- `p-espaco` Espaço amostral
- `p-eventos` Eventos
- `p-simples` Calcular P(A)
- `p-complementar` Evento complementar
- `p-dados` Dois dados
- `p-comb` Probabilidade com combinações
- `p-reposicao` Retiradas com e sem reposição

## Jogos

- `js/games/espaco-dados.js` — // Monte o Espaço Amostral: experimentos e regras (funções puras, testadas no Node).
- `js/games/espaco.js` — Monte o Espaço Amostral — marque todos os resultados possíveis.
- `js/games/memoria-pares.js` — // Memória: sorteio dos pares de cada modo (função pura, testada no Node).
- `js/games/memoria.js` — // Jogo da Memória — encontre os pares expressão ↔ valor (fatorial, combinações ou misturado).
- `js/games/ordem.js` — Importa a ordem? — arranjo ou combinação, decida rápido.
- `js/games/relampago.js` — Fatorial Relâmpago — 60 segundos de contas rápidas.
- `js/games/sorte-calc.js` — // Simulador de Sorte: sorteios e contas (funções puras, testadas no Node).
- `js/games/sorte.js` — Simulador de Sorte — lançar muitas vezes e comparar com a probabilidade teórica.

## Medalhas

- 📖 `primeira-licao` Primeira lição — Concluiu uma lição
- 📚 `fatorial-leitora` Leitora dedicada — Concluiu todas as lições de Fatorial
- 🥉 `fatorial-basico` Básico no bolso — 7+ acertos no Básico de Fatorial
- 🥈 `fatorial-intermediario` Subindo de nível — 7+ acertos no Intermediário de Fatorial
- 🥇 `fatorial-dificil` Fatorial dominado — 7+ acertos no Difícil de Fatorial
- 📗 `combinacoes-leitora` Leitora de combinações — Concluiu todas as lições de Combinações
- 🧩 `combinacoes-basico` Primeiros grupos — 7+ acertos no Básico de Combinações
- 🎯 `combinacoes-intermediario` Comissão aprovada — 7+ acertos no Intermediário de Combinações
- 👑 `combinacoes-dificil` Mestra das combinações — 7+ acertos no Difícil de Combinações
- 📘 `probabilidade-leitora` Leitora das chances — Concluiu todas as lições de Probabilidade
- 🪙 `probabilidade-basico` Cara ou coroa — 7+ acertos no Básico de Probabilidade
- 🎲 `probabilidade-intermediario` Rainha dos dados — 7+ acertos no Intermediário de Probabilidade
- 🍀 `probabilidade-dificil` Mestra da sorte — 7+ acertos no Difícil de Probabilidade
- 🔥 `sequencia10` Em chamas — 10 acertos seguidos
- ⚡ `relampago15` Raio — 15+ pontos no Fatorial Relâmpago
- 🧠 `memoria` Memória de elefante — Jogo da Memória em até 12 jogadas
- 🔀 `ordem13` Olho clínico — 13+ acertos no Importa a ordem?
- 🧺 `espaco5` Nada escapa — 5 rodadas sem erro no Monte o Espaço Amostral
- 📊 `sorte1000` Grandes números — Lançou 1.000 vezes no Simulador de Sorte
- 🐉 `chefao` Chefão derrotado — 9+ acertos (de 12) no Modo Chefão
- 🧹 `faxina` Faxina — Zerou o caderno de erros
- 📅 `streak3` Constância — Estudou 3 dias seguidos
