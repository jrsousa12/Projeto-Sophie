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
  - `calcN` → Calcular fatorial (num): Quanto vale 5!?
  - `zeroUm` → 0! e 1! (num): Calcule 2! − 0!
  - `somaArmadilha` → Somas, produtos e diferenças (mc): Quanto vale 4! + 3!?
  - `produtoArmadilha` → Somas, produtos e diferenças (mc): Quanto vale 3 · 4!?
  - `recursiva` → n! = n · (n − 1)! (num): Complete: 9 · 8! = ___!
  - `fatMC` → Calcular fatorial (mc): Quanto vale 5!?
  - `produtoFat` → Somas, produtos e diferenças (num): Quanto vale o produto 3! · 4!?
  - `igualA` → n! = n · (n − 1)! (mc): Qual destas expressões vale o mesmo que 4!?
  - `proximo` → n! = n · (n − 1)! (num): Sabendo que 8! = 40.320, quanto vale 9!?
  - `anagrama` → Anagramas (num): Quantos anagramas tem a palavra CHUVA? (Anagrama é qualquer troca de ordem das letras, me…
- Intermediário:
  - `fracSimples` → Simplificar frações com fatorial (num): Calcule 4!/3!
  - `fracDupla` → Simplificar frações com fatorial (num): Simplifique e calcule 4!/(2! · 2!)
  - `inverso` → Descobrir n a partir de n! (num): Se n! = 720, quanto vale n?
  - `letrasMC` → Fatorial com letras (n) (mc): A expressão n!/((n − 1)!) é igual a:
  - `diferenca` → Somas, produtos e diferenças (num): Calcule 5! − 4! sem calcular cada fatorial (dica: evidência).
  - `fila` → Problemas de filas (permutações) (num): De quantas formas diferentes 5 livros diferentes podem ser arrumados em uma prateleira?
  - `anagramaFixo` → Anagramas (num): Quantos anagramas da palavra AMOR começam com a letra A?
  - `letrasMC2` → Fatorial com letras (n) (mc): Escreva de forma mais simples: (n + 1)! − n!
  - `inversoMenos` → Descobrir n a partir de n! (num): Descubra n sabendo que (n − 1)! = 24.
  - `ordensMC` → Problemas de filas (permutações) (mc): De quantas ordens diferentes 4 bandeiras diferentes podem ser penduradas lado a lado?
  - `diferenca2` → Somas, produtos e diferenças (num): Quanto vale 6! − 4!?
- Difícil:
  - `eqPassos` → Equações com fatorial (steps): Resolva a equação ((n + 1)!)/((n − 1)!) = 20
  - `eqNN2` → Equações com fatorial (num): Resolva: n!/((n − 2)!) = 30. Quanto vale n?
  - `eqN2` → Equações com fatorial (num): Se (n + 2)! = 56 · n!, qual é o valor de n?
  - `simpSoma` → Somas, produtos e diferenças (num): Calcule (10! − 9!)/9!
  - `fracGrande` → Simplificar frações com fatorial (num): Simplifique e calcule 17!/(15! · 2!)
  - `filaJuntos` → Problemas de filas (permutações) (num): 4 amigos, entre eles Ana e Bia, vão tirar uma foto lado a lado. De quantas formas eles po…
  - `filaPrimeiro` → Problemas de filas (permutações) (num): 5 pessoas vão formar uma fila, mas a mais nova precisa ser a última. Quantas filas difere…
  - `razao` → Simplificar frações com fatorial (num): Qual é o valor de 8!/(7! + 6!)
  - `eqN3` → Equações com fatorial (num): Encontre o valor natural de n: ((n − 1)!)/((n − 3)!) = 12.
  - `eqSoma` → Equações com fatorial (num): Resolva: (n + 1)! + n! = 14 · n!. Quanto vale n?
  - `anagramaJuntas` → Anagramas (num): Quantos anagramas da palavra PEDRA têm as letras P e E juntas, nessa ordem (PE)?
  - `blocos` → Problemas de filas (permutações) (num): Uma prateleira vai receber 3 livros de Matemática e 4 de História, todos diferentes. De q…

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
  - `pfc` → Princípio fundamental da contagem (num): Uma pessoa tem 5 camisetas, 3 bermudas e 3 pares de tênis. Quantos looks diferentes ela p…
  - `senha` → Princípio fundamental da contagem (num): Quantos códigos de 3 letras (usando as 26 letras do alfabeto) existem podendo repetir let…
  - `ordemMC` → Decidir se a ordem importa (mc): Marcar 6 números em um jogo da Mega-Sena. A ordem importa?
  - `cSimples` → Calcular C(n, p) (num): Calcule C(7, 4)
  - `cProp` → Propriedades de C(n, p) (num): Quanto vale C(12, 12)?
  - `caminhos` → Princípio fundamental da contagem (num): Da cidade A até a cidade B há 5 estradas, e de B até C há 4 estradas. Quantos roteiros de…
  - `senhaRepete` → Princípio fundamental da contagem (num): Quantos códigos de 2 letras (usando as 26 letras do alfabeto) existem se as letras podem …
  - `cMC` → Calcular C(n, p) (mc): Quanto vale C(9, 2)?
  - `arranjoCalc` → Arranjos simples (num): Calcule A(4, 4)
  - `complementarMC` → Propriedades de C(n, p) (mc): Qual destas combinações é igual a C(13, 2)?
- Intermediário:
  - `arranjo` → Arranjos simples (num): Um time com 5 jogadores vai escolher um capitão e um vice-capitão. Quantos resultados são…
  - `comissao` → Problemas de combinação (num): Uma prova tem 11 questões e você deve escolher 2 para responder. De quantas formas pode e…
  - `apertos` → Problemas de combinação (num): Numa reunião com 7 pessoas, cada uma cumprimenta todas as outras com um aperto de mão, um…
  - `propSim` → Propriedades de C(n, p) (num): Calcule C(24, 22)
  - `decisao` → Decidir se a ordem importa (mc): Entre 11 alunos, serão escolhidos um representante e um vice-representante. Quantas escol…
  - `fixa` → Combinações com restrição (num): Uma comissão de 3 pessoas será escolhida entre 8. Quantas comissões são possíveis se o Ca…
  - `numerosDistintos` → Arranjos simples (num): Usando só os dígitos 1, 2, 3, 4, 5, 6, quantos números de 2 algarismos distintos podemos …
  - `stifel` → Propriedades de C(n, p) (num): Calcule C(8, 3) + C(8, 4)
  - `retasPontos` → Problemas de combinação (num): São marcados 6 pontos num plano, sem 3 deles alinhados. Quantos retas diferentes passam p…
  - `campeonato` → Problemas de combinação (num): Num campeonato com 9 times, cada time enfrenta cada um dos outros uma única vez. Quantos …
  - `podioMC` → Arranjos simples (mc): Numa prova de natação com 11 nadadores, quantos pódios diferentes (ouro, prata e bronze) …
- Difícil:
  - `mista` → Combinações com restrição (num): Um grupo tem 4 rapazes e 5 moças. Quantas comissões podem ser formadas com 3 rapazes e 2 …
  - `peloMenos` → Combinações com restrição (num): Há 6 rapazes e 3 moças. Quantas comissões de 4 pessoas têm pelo menos uma moça?
  - `diagonais` → Problemas de combinação (num): Quantas diagonais tem um dodecágono (12 lados)?
  - `triangulos` → Combinações com restrição (num): São marcados 7 pontos em um plano. Exatamente 3 deles estão sobre uma mesma reta, e não h…
  - `eqC2` → Calcular C(n, p) (num): Se C(n, 2) = 105, quanto vale n?
  - `loteriaPassos` → Problemas de combinação (steps): Numa loteria, o apostador marca 3 números entre 1 e 22. Quantos jogos diferentes existem?
  - `comissaoPresidente` → Combinações com restrição (num): Entre 7 pessoas, será formada uma comissão de 4 membros, e um deles será o presidente. De…
  - `naoJuntas` → Combinações com restrição (num): Uma comissão de 3 pessoas será escolhida entre 6, mas Ana e Bia não podem estar juntas na…
  - `maximoUma` → Combinações com restrição (num): Um grupo tem 7 rapazes e 4 moças. Quantas comissões de 4 pessoas podem ser formadas com n…
  - `eqA2` → Arranjos simples (num): Se A(n, 2) = 30, quanto vale n?
  - `ladosDiagonais` → Problemas de combinação (num): Um polígono convexo tem 9 diagonais. Quantos lados ele tem?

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
  - `espaco` → Espaço amostral (num): Jogamos 2 moedas ao mesmo tempo. Quantos elementos tem o espaço amostral?
  - `listarEspaco` → Espaço amostral (mc): Qual é o espaço amostral para 2 questões de certo (C) ou errado (E) respondidas no chute?
  - `dado` → Calcular P(A) (frac): Ao lançar um dado comum, qual a probabilidade de sair um múltiplo de 3?
  - `urna` → Calcular P(A) (frac): Uma urna tem 6 amarelas e 5 vermelhas. Sorteando uma bola, qual a probabilidade de ela se…
  - `carta` → Calcular P(A) (frac): De um baralho comum de 52 cartas, tiramos uma ao acaso. Qual a probabilidade de ser um va…
  - `eventoContar` → Eventos (num): Ao lançar um dado comum, quantos resultados formam o evento “sair um número ímpar”?
  - `roleta` → Calcular P(A) (frac): Uma roleta tem 10 setores iguais, numerados de 1 a 10. Girando a roleta, qual a probabili…
  - `letraPalavra` → Calcular P(A) (frac): Sorteamos ao acaso uma das letras da palavra CARACOL (cada posição tem a mesma chance). Q…
  - `certoImpossivel` → Eventos (mc): Ao lançar um dado comum, qual a probabilidade de sair um número de 1 a 6?
  - `turma` → Calcular P(A) (frac): Numa turma de 32 alunos, 8 praticam esporte. Sorteando um aluno ao acaso, qual a probabil…
- Intermediário:
  - `somaDados` → Dois dados (frac): Ao lançar dois dados comuns, qual a probabilidade de a soma ser 6?
  - `dadosEvento` → Dois dados (frac): Jogando dois dados comuns, qual a probabilidade de os dois números serem pares?
  - `complementar` → Evento complementar (frac): A probabilidade de um time vencer o próximo jogo é 85%. Qual a probabilidade de ele não v…
  - `peloMenos` → Evento complementar (frac): Uma moeda é lançada 4 vezes. Qual a probabilidade de sair pelo menos uma coroa?
  - `duasMoedasMC` → Dois dados (mc): Lançando uma moeda duas vezes, qual a probabilidade de saírem duas caras?
  - `uniaoDado` → Eventos (frac): Ao lançar um dado comum, qual a probabilidade de sair um número maior que 5 ou um número …
  - `diferencaDados` → Dois dados (frac): Ao lançar dois dados comuns, qual a probabilidade de a diferença entre o maior e o menor …
  - `outrosDados` → Dois dados (frac): Lançando dois dados comuns, qual a probabilidade de o produto ser ímpar?
  - `peloMenosSeis` → Evento complementar (frac): Lançando 2 dados comuns ao mesmo tempo, qual a probabilidade de sair o número 4 em pelo m…
  - `moedasExatas` → Eventos (frac): Uma moeda é lançada 4 vezes. Qual a probabilidade de sair exatamente 3 coroas?
- Difícil:
  - `urnaJunto` → Probabilidade com combinações (frac): Uma urna tem 7 bolas brancas e 6 pretas. Retirando 3 bolas de uma vez, qual a probabilida…
  - `comite` → Probabilidade com combinações (frac): Um grupo tem 4 homens e 4 mulheres. Sorteando uma comissão de 3 pessoas, qual a probabili…
  - `semReposicao` → Retiradas com e sem reposição (frac): Uma caixa tem 5 bolas vermelhas e 3 azuis. Retiramos duas bolas, uma depois da outra, sem…
  - `comVsSem` → Retiradas com e sem reposição (frac): Uma urna tem 4 bolas verdes e 3 amarelas. Tiramos uma bola, não devolvemos e tiramos outr…
  - `duasCartas` → Probabilidade com combinações (frac): De um baralho de 52 cartas, tiramos 2 cartas ao acaso. Qual a probabilidade de serem dois…
  - `peloMenosUma` → Probabilidade com combinações (frac): Numa turma com 2 meninas e 3 meninos, sorteiam-se 2 alunos para uma apresentação. Qual a …
  - `loteria` → Probabilidade com combinações (frac): Numa loteria, são sorteados 5 números entre 25. Fazendo uma aposta simples (escolhendo 5 …
  - `cartasPassos` → Probabilidade com combinações (steps): Sorteamos 2 cartas de um baralho de 52 de uma vez. Vamos calcular a chance de saírem duas…
  - `erroMC` → Retiradas com e sem reposição (mc): Uma urna tem 4 bolas brancas e 4 pretas. Tirando duas bolas sem reposição, qual a probabi…
  - `coresDiferentes` → Probabilidade com combinações (frac): Uma urna tem 2 bolas vermelhas e 3 azuis. Retirando 2 bolas de uma vez, qual a probabilid…
  - `pessoaNaComissao` → Probabilidade com combinações (frac): Um grupo de 6 pessoas, entre elas a Ana, vai sortear uma comissão de 2 pessoas. Qual a pr…
  - `filaLadoALado` → Probabilidade com combinações (frac): 5 amigos, entre eles Caio e Davi, sentam-se ao acaso num banco com 5 lugares. Qual a prob…
  - `exatamenteUma` → Retiradas com e sem reposição (frac): Uma urna tem 5 bolas vermelhas e 5 brancas. Tiramos uma bola, devolvemos e tiramos outra.…
  - `cartaOu` → Eventos (frac): Tiramos uma carta de um baralho comum de 52 cartas. Qual a probabilidade de ser um ás ou …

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
- `f-anagrama` Anagramas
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

- `app-conta-comigo/js/games/espaco-dados.js` — // Monte o Espaço Amostral: experimentos e regras (funções puras, testadas no Node).
- `app-conta-comigo/js/games/espaco.js` — Monte o Espaço Amostral — marque todos os resultados possíveis.
- `app-conta-comigo/js/games/memoria-pares.js` — // Memória: sorteio dos pares de cada modo (função pura, testada no Node).
- `app-conta-comigo/js/games/memoria.js` — // Jogo da Memória — encontre os pares expressão ↔ valor (fatorial, combinações ou misturado).
- `app-conta-comigo/js/games/ordem.js` — Importa a ordem? — arranjo ou combinação, decida rápido.
- `app-conta-comigo/js/games/relampago.js` — Fatorial Relâmpago — 60 segundos de contas rápidas.
- `app-conta-comigo/js/games/sorte-calc.js` — // Simulador de Sorte: sorteios e contas (funções puras, testadas no Node).
- `app-conta-comigo/js/games/sorte-mesa.js` — // Simulador de Sorte: mesa de feltro onde a moeda é jogada e os dados rolam (CSS 3D + Web Animations).
- `app-conta-comigo/js/games/sorte.js` — Simulador de Sorte — lançar muitas vezes e comparar com a probabilidade teórica.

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
- 🧠 `memoria` Memória de elefante — Jogo da Memória em até 16 jogadas
- 🔀 `ordem13` Olho clínico — 13+ acertos no Importa a ordem?
- 🧺 `espaco5` Nada escapa — 5 rodadas sem erro no Monte o Espaço Amostral
- 📊 `sorte1000` Grandes números — Lançou 1.000 vezes no Simulador de Sorte
- 🐉 `chefao` Chefão derrotado — 12+ acertos (de 15) no Modo Chefão
- 📋 `tarefa1` Combinado é combinado — Cumpriu uma tarefa do professor
- 🏅 `tarefa5` Aluna exemplar — Cumpriu 5 tarefas do professor
- 🧹 `faxina` Faxina — Zerou o caderno de erros
- 📅 `streak3` Constância — Estudou 3 dias seguidos
