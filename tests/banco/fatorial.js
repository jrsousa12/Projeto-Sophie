// Conferência independente do banco à mão de Fatorial: lista todos os casos (força bruta).
// Cada função devolve o número certo; para alternativas em texto, `opcoes` dá o valor de cada uma.
import { permutacoes, sequencias, de, juntos } from '../ajudantes/contagem.js';

const filas = (n) => permutacoes(de(1, n));
const fatorialContado = (n) => (n === 0 ? 1 : filas(n).length); // 0! = 1 por definição
const anagramas = (palavra) => permutacoes([...palavra]);
const vogal = (c) => 'AEIOU'.includes(c);

export const CONFERE = {
  'fat-b1': () => filas(5).length,
  'fat-b2': () => permutacoes(['🐶', '🐱', '🐟', '🐦']).length,
  'fat-b3': () => [0, 1, 2, 3].reduce((s, n) => s + fatorialContado(n), 0),
  'fat-b4': () => filas(8).length,
  'fat-b5': () => anagramas('AMOR').length,
  'fat-b6': () => filas(4).length * 10,
  'fat-i1': () => sequencias(de(1, 100), 2).length, // 100!/98! = filas de 2 entre 100
  'fat-i2': () => filas(6).filter((f) => juntos(f, 1, 2)).length,
  'fat-i3': () => anagramas('BOLA').filter((a) => vogal(a[0])).length,
  'fat-i4': {
    valor: (n) => filas(n + 1).length / (n < 2 ? 1 : filas(n - 1).length),
    opcoes: { 'n² + n': (n) => n * n + n, 'n + 1': (n) => n + 1, 'n² − 1': (n) => n * n - 1, n: (n) => n, 2: () => 2 },
  },
  'fat-i5': () => filas(7).filter((f) => Math.max(...[1, 2, 3].map((x) => f.indexOf(x))) - Math.min(...[1, 2, 3].map((x) => f.indexOf(x))) === 2).length,
  'fat-i6': () => sequencias(de(1, 10), 3).length,
  'fat-d1': () => de(1, 7).filter((n) => fatorialContado(n + 1) === 20 * fatorialContado(n - 1)),
  'fat-d2': () => de(1, 8).filter((n) => fatorialContado(n) === 5040),
  'fat-d3': () => filas(6).filter((f) => !juntos(f, 1, 2)).length,
  'fat-d4': () => anagramas('PROVA').filter((a) => juntos(a, 'O', 'A')).length,
  'fat-d5': () => de(2, 12).filter((n) => sequencias(de(1, n), 2).length === 56),
  'fat-d6': () => filas(8).filter((f) => { const p = [6, 7, 8].map((x) => f.indexOf(x)); return Math.max(...p) - Math.min(...p) === 2; }).length,
  // 2º lote
  'fat-b7': () => filas(6).length,
  'fat-b8': () => filas(5).length - filas(3).length,
  'fat-b9': () => filas(3).length * fatorialContado(0),
  'fat-b10': () => filas(6).length,
  'fat-b11': () => anagramas('PRATO').length,
  'fat-b12': () => filas(7).length,
  'fat-i7': () => sequencias(de(1, 12), 2).length / filas(2).length, // 12!/10! = filas de 2 entre 12
  'fat-i8': () => filas(5).filter((f) => [f[0], f[4]].sort().join() === '1,2').length, // 1 = Sophie, 2 = Ana
  'fat-i9': () => anagramas('CINEMA').filter((a) => a[0] === 'C' && a[5] === 'A').length,
  'fat-i10': {
    valor: (n) => filas(n).length / filas(n - 2).length,
    opcoes: { 'n² − n': (n) => n * n - n, 'n² + n': (n) => n * n + n, 'n − 2': (n) => n - 2, 'n² − 1': (n) => n * n - 1, 'n² − 2n': (n) => n * n - 2 * n },
  },
  'fat-i11': () => filas(7).filter((f) => f.every((x, i) => (x <= 4) === (i % 2 === 0))).length, // 1–4 meninos
  'fat-i12': () => de(1, 6).filter((n) => fatorialContado(n + 2) === 30 * fatorialContado(n)),
  'fat-d7': () => anagramas('CAMPO').filter((a) => !vogal(a[0]) && !vogal(a[4])).length,
  'fat-d8': () => de(1, 6).filter((n) => fatorialContado(n + 1) - fatorialContado(n) === 96),
  'fat-d9': () => filas(6).filter((f) => juntos(f, 1, 2) && juntos(f, 3, 4) && juntos(f, 5, 6)).length,
  'fat-d10': () => (filas(8).length - filas(7).length) / filas(6).length,
  'fat-d11': () => filas(7).filter((f) => { const vao = (xs) => { const p = xs.map((x) => f.indexOf(x)); return Math.max(...p) - Math.min(...p); }; return vao([1, 2, 3]) === 2 && vao([4, 5, 6, 7]) === 3; }).length,
  'fat-d12': () => anagramas('NUVEM').filter((a) => a.indexOf('N') < a.indexOf('M')).length,
};
