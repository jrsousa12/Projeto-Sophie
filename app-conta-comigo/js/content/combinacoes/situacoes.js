// Combinações — situações do “a ordem importa?” (jogo e exercícios).

export const OPC_ORDEM = ['Importa → arranjo', 'Não importa → combinação'];

export const SITUACOES = [
  { s: 'Escolher presidente e vice-presidente do grêmio', a: true, why: 'Os cargos são diferentes: Ana presidente e Bia vice não é o mesmo que Bia presidente e Ana vice.' },
  { s: 'Formar uma senha de 4 dígitos diferentes', a: true, why: '1234 e 4321 são senhas diferentes.' },
  { s: 'Definir o 1º, o 2º e o 3º lugar de uma corrida', a: true, why: 'Pódio tem posições: ouro, prata e bronze são diferentes.' },
  { s: 'Decidir a ordem de apresentação de 4 trabalhos', a: true, why: 'A própria pergunta é sobre a ordem!' },
  { s: 'Formar números de 3 algarismos distintos', a: true, why: '123 e 321 são números diferentes.' },
  { s: 'Escolher o capitão e o goleiro de um time', a: true, why: 'Funções diferentes: trocar as pessoas muda o resultado.' },
  { s: 'Formar anagramas de uma palavra', a: true, why: 'AMOR e ROMA usam as mesmas letras, mas são anagramas diferentes.' },
  { s: 'Sortear o 1º e o 2º prêmio de uma rifa (prêmios diferentes)', a: true, why: 'Ganhar o 1º prêmio é diferente de ganhar o 2º.' },
  { s: 'Escolher presidente, secretário e tesoureiro de um clube', a: true, why: 'Cada cargo é diferente.' },
  { s: 'Montar o roteiro de uma viagem por 4 cidades', a: true, why: 'Visitar Rio e depois SP é um roteiro diferente de SP e depois Rio.' },
  { s: 'Formar placas com 3 letras diferentes', a: true, why: 'ABC e CBA são placas diferentes.' },
  { s: 'Escolher um titular e um reserva para o gol', a: true, why: 'Titular e reserva são papéis diferentes.' },
  { s: 'Organizar 5 amigos em fila para uma foto', a: true, why: 'Cada posição na fila é diferente.' },
  { s: 'Escolher 3 pessoas para formar uma comissão', a: false, why: 'Comissão sem cargos: {Ana, Bia, Caio} é o mesmo grupo em qualquer ordem.' },
  { s: 'Escolher 3 frutas para uma salada de frutas', a: false, why: 'Banana, maçã e uva dão a mesma salada em qualquer ordem.' },
  { s: 'Marcar 6 números em um jogo da Mega-Sena', a: false, why: 'O jogo 1-2-3-4-5-6 é o mesmo que 6-5-4-3-2-1.' },
  { s: 'Contar os apertos de mão entre convidados de uma festa', a: false, why: 'Ana cumprimentar Bia é o mesmo aperto que Bia cumprimentar Ana.' },
  { s: 'Escolher 2 sabores de sorvete para uma taça', a: false, why: 'Morango com chocolate é a mesma taça que chocolate com morango.' },
  { s: 'Escolher 4 de 10 questões para responder numa prova', a: false, why: 'O que importa é quais questões, não a ordem em que você escolheu.' },
  { s: 'Escolher 3 livros para levar na viagem', a: false, why: 'O conjunto de livros é o mesmo em qualquer ordem.' },
  { s: 'Traçar retas ligando 2 de 8 pontos', a: false, why: 'A reta AB é a mesma reta BA.' },
  { s: 'Formar triângulos com vértices em pontos de uma circunferência', a: false, why: 'O triângulo ABC é o mesmo que o CAB.' },
  { s: 'Convidar 2 amigos para ir ao cinema', a: false, why: 'Os dois vão do mesmo jeito: não há posições.' },
  { s: 'Escolher 2 representantes de turma com a mesma função', a: false, why: 'Mesma função: trocar a ordem não muda a dupla.' },
  { s: 'Escolher 3 ingredientes para uma pizza', a: false, why: 'Os ingredientes vão todos juntos na pizza.' },
  { s: 'Escolher 5 jogadores para um time de basquete (sem posições definidas)', a: false, why: 'Sem posições, o time é só o grupo de jogadores.' },
];
