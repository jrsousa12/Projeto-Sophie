// Monta a peça interativa de um cartão da lição: { tipo: 'fatorial' | 'arvore' | 'dados', ... }.
import { pecaFatorial } from './fatorial.js';
import { pecaArvore } from './arvore.js';
import { pecaDados } from './dados.js';

const PECAS = { fatorial: pecaFatorial, arvore: pecaArvore, dados: pecaDados };

export function montarPeca(el, peca) {
  el.className = `peca peca-${peca.tipo}`;
  PECAS[peca.tipo]?.(el, peca);
}
