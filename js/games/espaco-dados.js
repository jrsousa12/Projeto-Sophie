// Monte o Espaço Amostral: experimentos e regras (funções puras, testadas no Node).
const MOEDA = ['Cara', 'Coroa'];
const DADO = ['1', '2', '3', '4', '5', '6'];

// posicoes: cada etapa do experimento e suas opções.
// ordem: trocar a ordem muda o resultado? repete: pode sair o mesmo item duas vezes?
export const EXPERIMENTOS = [
  { id: 'dado', icon: '🎲', txt: 'Lançar <b>um dado</b>.', posicoes: [['Dado', DADO]], ordem: true, repete: true },
  { id: 'moedas2', icon: '🪙', txt: 'Lançar <b>duas moedas</b> (uma de 1 real e outra de 50 centavos).', posicoes: [['1 real', MOEDA], ['50 centavos', MOEDA]], ordem: true, repete: true },
  { id: 'moedas3', icon: '🪙', txt: 'Lançar <b>três moedas</b>, uma depois da outra.', posicoes: [['1ª', MOEDA], ['2ª', MOEDA], ['3ª', MOEDA]], ordem: true, repete: true },
  { id: 'filhos', icon: '👶', txt: 'Um casal tem <b>dois filhos</b>. Anote o sexo do 1º e do 2º filho.', posicoes: [['1º filho', ['Menino', 'Menina']], ['2º filho', ['Menino', 'Menina']]], ordem: true, repete: true },
  { id: 'moedadado', icon: '🎲', txt: 'Lançar <b>uma moeda e um dado</b>.', posicoes: [['Moeda', MOEDA], ['Dado', DADO]], ordem: true, repete: true },
  { id: 'roleta', icon: '🎡', txt: 'Girar <b>duas vezes</b> uma roleta com as cores Azul, Verde e Rosa.', posicoes: [['1º giro', ['Azul', 'Verde', 'Rosa']], ['2º giro', ['Azul', 'Verde', 'Rosa']]], ordem: true, repete: true },
  { id: 'chapa', icon: '🗳️', txt: 'Entre Ana, Bia e Caio, sortear <b>presidente e vice</b> (a mesma pessoa não pode ter os dois cargos).', posicoes: [['Presidente', ['Ana', 'Bia', 'Caio']], ['Vice', ['Ana', 'Bia', 'Caio']]], ordem: true, repete: false },
  { id: 'sorvete', icon: '🍨', txt: 'Escolher <b>2 sabores diferentes</b> de sorvete entre Morango, Uva, Coco e Limão (a ordem não importa).', posicoes: [['Sabor', ['Morango', 'Uva', 'Coco', 'Limão']], ['Sabor', ['Morango', 'Uva', 'Coco', 'Limão']]], ordem: false, repete: false },
  { id: 'urna', icon: '🏺', txt: 'Uma urna tem bolas A, B e C. Tirar <b>2 bolas juntas</b>, de uma vez (a ordem não importa).', posicoes: [['Bola', ['A', 'B', 'C']], ['Bola', ['A', 'B', 'C']]], ordem: false, repete: false },
];

// Chave que identifica o resultado (sem ordem: os itens em ordem alfabética).
export function chave(exp, r) {
  return (exp.ordem ? r : [...r].sort()).join('|');
}

// O resultado é possível? (sem repetição, não pode ter o mesmo item duas vezes)
export function valido(exp, r) {
  return r.length === exp.posicoes.length && r.every((x, i) => exp.posicoes[i][1].includes(x))
    && (exp.repete || new Set(r).size === r.length);
}

// Todos os resultados possíveis, sem repetidos.
export function espaco(exp) {
  let lista = [[]];
  for (const [, ops] of exp.posicoes) lista = lista.flatMap((r) => ops.map((o) => [...r, o]));
  const vistos = new Map();
  for (const r of lista) if (valido(exp, r) && !vistos.has(chave(exp, r))) vistos.set(chave(exp, r), r);
  return [...vistos.values()];
}

// Como escrever o resultado: (Cara, Coroa) com ordem; {Uva, Coco} sem ordem.
export function escrever(exp, r) {
  return exp.ordem ? (r.length === 1 ? r[0] : `(${r.join(', ')})`) : `{${r.join(', ')}}`;
}

// Tenta pôr um resultado na lista: 'ok', 'invalido' ou 'repetido'.
export function adicionar(exp, lista, r) {
  if (!valido(exp, r)) return 'invalido';
  if (lista.some((x) => chave(exp, x) === chave(exp, r))) return 'repetido';
  lista.push(r);
  return 'ok';
}

// Confere a lista: quantos faltam e o total.
export function conferir(exp, lista) {
  const total = espaco(exp).length;
  return { total, faltam: total - lista.length };
}
