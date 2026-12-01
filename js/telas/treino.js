// Tela do treino inteligente: 15 questões escolhidas pelo histórico da aluna.
import { TRILHAS, NIVEIS } from '../content/index.js';
import { escolherTreino } from '../treino.js';
import { S } from './comum.js';
import { lerMemoria } from '../memoria.js';
import { rodarSessao, oferecerContinuar } from './sessao.js';

export function telaTreino(novo) {
  const opcoes = { titulo: '🧠 Treino inteligente', voltar: '#/', refazer: () => telaTreino(true) };
  const comecar = () =>
    rodarSessao({ ...opcoes, id: 'treino', qs: escolherTreino(S, TRILHAS, Object.keys(NIVEIS), undefined, undefined, lerMemoria()) });
  if (novo || !oferecerContinuar('treino', opcoes, comecar)) comecar();
}
