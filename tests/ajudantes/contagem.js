// Ajudantes de força bruta: listam TODOS os casos, sem usar fórmulas (n!, C, A).
// Usados pela conferência do banco à mão (tests/banco/*.js).

// Todas as ordens (filas) dos itens da lista.
export function permutacoes(lista) {
  if (lista.length <= 1) return [lista.slice()];
  const out = [];
  lista.forEach((x, i) => {
    for (const resto of permutacoes([...lista.slice(0, i), ...lista.slice(i + 1)])) out.push([x, ...resto]);
  });
  return out;
}

// Todos os grupos de k itens (sem ordem).
export function grupos(lista, k, ini = 0) {
  if (k === 0) return [[]];
  const out = [];
  for (let i = ini; i <= lista.length - k; i++) for (const g of grupos(lista, k - 1, i + 1)) out.push([lista[i], ...g]);
  return out;
}

// Todas as sequências de k itens (com ordem); `repete` permite repetir.
export function sequencias(lista, k, repete = false) {
  if (k === 0) return [[]];
  const out = [];
  for (const x of lista) {
    for (const s of sequencias(repete ? lista : lista.filter((y) => y !== x), k - 1, repete)) out.push([x, ...s]);
  }
  return out;
}

// Inteiros de a até b.
export const de = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// Lado a lado numa fila?
export const juntos = (fila, a, b) => Math.abs(fila.indexOf(a) - fila.indexOf(b)) === 1;

// Probabilidade por contagem: { fav: casos favoráveis, tot: casos possíveis }.
export const chance = (casos, cond) => ({ fav: casos.filter(cond).length, tot: casos.length });
