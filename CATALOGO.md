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
  - `senha` → Princípio fundamental da contagem (num): Quantas senhas de 3 dígitos (de 0 a 9) existem sem repetir dígitos?
  - `ordemMC` → Decidir se a ordem importa (mc): Escolher presidente, secretário e tesoureiro de um clube. A ordem importa?
  - `cSimples` → Calcular C(n, p) (num): Calcule C(6, 2)
  - `cProp` → Propriedades de C(n, p) (num): Quanto vale C(23, 23)?
  - `caminhos` → Princípio fundamental da contagem (num): Da cidade A até a cidade B há 3 estradas, e de B até C há 5 estradas. Quantos roteiros de…
  - `senhaRepete` → Princípio fundamental da contagem (num): Quantos códigos de 3 letras (usando as 26 letras do alfabeto) existem se as letras podem …
  - `cMC` → Calcular C(n, p) (mc): Quanto vale C(7, 3)?
  - `arranjoCalc` → Arranjos simples (num): Calcule A(8, 2)
  - `complementarMC` → Propriedades de C(n, p) (mc): Qual destas combinações é igual a C(8, 3)?
- Intermediário:
  - `arranjo` → Arranjos simples (num): Uma corrida tem 9 atletas. De quantas formas diferentes pode ficar o pódio (1º, 2º e 3º l…
  - `comissao` → Problemas de combinação (num): Uma sorveteria tem 12 sabores. Quantas taças diferentes com 2 sabores distintos podem ser…
  - `apertos` → Problemas de combinação (num): Numa reunião com 14 pessoas, cada uma cumprimenta todas as outras com um aperto de mão, u…
  - `propSim` → Propriedades de C(n, p) (num): Calcule C(12, 9)
  - `decisao` → Decidir se a ordem importa (mc): Entre 5 alunos, serão escolhidos 2 representantes com a mesma função. Quantas escolhas sã…
  - `fixa` → Combinações com restrição (num): Uma comissão de 3 pessoas será escolhida entre 9. Quantas comissões são possíveis se a An…
  - `numerosDistintos` → Arranjos simples (num): Usando só os dígitos 1, 2, 3, 4, 5, quantos números de 3 algarismos distintos podemos for…
  - `stifel` → Propriedades de C(n, p) (num): Calcule C(6, 1) + C(6, 2)
  - `retasPontos` → Problemas de combinação (num): São marcados 8 pontos num plano, sem 3 deles alinhados. Quantos retas diferentes passam p…
  - `campeonato` → Problemas de combinação (num): Num campeonato com 8 times, cada time enfrenta cada um dos outros duas vezes (uma em casa…
  - `podioMC` → Arranjos simples (mc): Numa corrida com 6 atletas, quantos pódios diferentes (ouro, prata e bronze) são possívei…
- Difícil:
  - `mista` → Combinações com restrição (num): Um grupo tem 4 rapazes e 6 moças. Quantas comissões podem ser formadas com 2 rapazes e 1 …
  - `peloMenos` → Combinações com restrição (num): Há 6 rapazes e 4 moças. Quantas comissões de 4 pessoas têm pelo menos uma moça?
  - `diagonais` → Problemas de combinação (num): Quantas diagonais tem um icoságono (20 lados)?
  - `triangulos` → Combinações com restrição (num): São marcados 8 pontos em um plano. Exatamente 4 deles estão sobre uma mesma reta, e não h…
  - `eqC2` → Calcular C(n, p) (num): Se C(n, 2) = 36, quanto vale n?
  - `loteriaPassos` → Problemas de combinação (steps): Numa loteria, o apostador marca 3 números entre 1 e 17. Quantos jogos diferentes existem?
  - `comissaoPresidente` → Combinações com restrição (num): Entre 9 pessoas, será formada uma comissão de 4 membros, e um deles será o presidente. De…
  - `naoJuntas` → Combinações com restrição (num): Uma comissão de 3 pessoas será escolhida entre 7, mas Ana e Bia não podem estar juntas na…
  - `maximoUma` → Combinações com restrição (num): Um grupo tem 5 rapazes e 3 moças. Quantas comissões de 3 pessoas podem ser formadas com n…
  - `eqA2` → Arranjos simples (num): Se A(n, 2) = 210, quanto vale n?
  - `ladosDiagonais` → Problemas de combinação (num): Um polígono convexo tem 44 diagonais. Quantos lados ele tem?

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
  - `urna` → Calcular P(A) (frac): Uma urna tem 4 verdes, 4 vermelhas e 9 amarelas. Sorteando uma bola, qual a probabilidade…
  - `carta` → Calcular P(A) (frac): De um baralho comum de 52 cartas, tiramos uma ao acaso. Qual a probabilidade de ser uma c…
  - `eventoContar` → Eventos (num): Ao lançar um dado comum, quantos elementos tem o evento “sair um múltiplo de 3”?
  - `roleta` → Calcular P(A) (frac): Uma roleta tem 15 setores iguais, numerados de 1 a 15. Girando a roleta, qual a probabili…
  - `letraPalavra` → Calcular P(A) (frac): Sorteamos ao acaso uma das letras da palavra ARARA (cada posição tem a mesma chance). Qua…
  - `certoImpossivel` → Eventos (mc): Ao lançar um dado comum, qual a probabilidade de sair o número 7?
  - `turma` → Calcular P(A) (frac): Numa turma de 24 alunos, 6 têm um animal de estimação. Sorteando um aluno ao acaso, qual …
- Intermediário:
  - `somaDados` → Dois dados (frac): Lançando dois dados comuns, qual a probabilidade de a soma ser 5?
  - `dadosEvento` → Dois dados (frac): Lançando dois dados comuns, qual a probabilidade de a soma ser maior que 3?
  - `complementar` → Evento complementar (frac): A probabilidade de um time vencer o próximo jogo é 55%. Qual a probabilidade de ele não v…
  - `peloMenos` → Evento complementar (frac): Lançamos 2 moedas. Qual a probabilidade de sair pelo menos uma cara?
  - `duasMoedasMC` → Dois dados (mc): Para duas moedas, qual a probabilidade de sair uma cara e uma coroa (em qualquer ordem)?
  - `uniaoDado` → Eventos (frac): Ao lançar um dado comum, qual a probabilidade de sair um número primo ou um múltiplo de 3?
  - `diferencaDados` → Dois dados (frac): Lançando dois dados comuns, qual a probabilidade de a diferença entre o maior e o menor n…
  - `outrosDados` → Dois dados (frac): Lançando dois dados comuns, qual a probabilidade de a soma ser um múltiplo de 3?
  - `peloMenosSeis` → Evento complementar (frac): Lançando um dado comum 2 vezes, qual a probabilidade de sair o número 4 pelo menos uma ve…
  - `moedasExatas` → Eventos (frac): Lançamos 4 moedas. Qual a probabilidade de sair exatamente 1 cara?
- Difícil:
  - `urnaJunto` → Probabilidade com combinações (frac): Uma urna tem 5 bolas brancas e 6 pretas. Retirando 2 bolas de uma vez, qual a probabilida…
  - `comite` → Probabilidade com combinações (frac): Um grupo tem 6 homens e 6 mulheres. Sorteando uma comissão de 3 pessoas, qual a probabili…
  - `semReposicao` → Retiradas com e sem reposição (frac): Uma caixa tem 2 bolas vermelhas e 2 azuis. Retiramos duas bolas, uma depois da outra, sem…
  - `comVsSem` → Retiradas com e sem reposição (frac): Uma urna tem 4 bolas verdes e 4 amarelas. Tiramos uma bola, não devolvemos e tiramos outr…
  - `duasCartas` → Probabilidade com combinações (frac): De um baralho de 52 cartas, tiramos 2 cartas ao acaso. Qual a probabilidade de serem duas…
  - `peloMenosUma` → Probabilidade com combinações (frac): Numa turma com 5 meninas e 5 meninos, sorteiam-se 2 alunos para uma apresentação. Qual a …
  - `loteria` → Probabilidade com combinações (frac): Numa loteria, são sorteados 5 números entre 28. Fazendo uma aposta simples (escolhendo 5 …
  - `cartasPassos` → Probabilidade com combinações (steps): Tiramos 2 cartas de um baralho de 52. Vamos calcular a chance de saírem duas damas, passo…
  - `erroMC` → Retiradas com e sem reposição (mc): Uma urna tem 4 bolas brancas e 3 pretas. Tirando duas bolas sem reposição, qual a probabi…
  - `coresDiferentes` → Probabilidade com combinações (frac): Uma urna tem 7 bolas vermelhas e 6 azuis. Retirando 2 bolas de uma vez, qual a probabilid…
  - `pessoaNaComissao` → Probabilidade com combinações (frac): Um grupo de 8 pessoas, entre elas a Ana, vai sortear uma comissão de 4 pessoas. Qual a pr…
  - `filaLadoALado` → Probabilidade com combinações (frac): 6 amigos, entre eles Ana e Bia, formam uma fila em ordem aleatória. Qual a probabilidade …
  - `exatamenteUma` → Retiradas com e sem reposição (frac): Uma urna tem 3 bolas vermelhas e 6 brancas. Tiramos uma bola, devolvemos e tiramos outra.…
  - `cartaOu` → Eventos (frac): Tiramos uma carta de um baralho comum de 52 cartas. Qual a probabilidade de ser um rei ou…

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
