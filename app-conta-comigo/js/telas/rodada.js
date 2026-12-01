// Peças da rodada de questões: a barra em pedacinhos (acerto, erro, atual) e o cartão de resultado com estrelas.

// Um pedacinho por questão: verde (acertou), vermelho (errou), roxo (a atual), cinza (ainda vem).
export function trilhaRodada(n, i, res = []) {
  const pedacos = Array.from({ length: n }, (_, k) => {
    const c = res[k] === 1 ? 'ok' : res[k] === 0 ? 'erro' : k === i ? 'agora' : '';
    return `<i class="${c}"></i>`;
  }).join('');
  return `<div class="rodada-barra" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}">${pedacos}</div>`;
}

// Estrelas: 3 se gabaritou, 2 com 70% ou mais, 1 com 40% ou mais.
export const estrelas = (acertos, n) => {
  const p = n ? acertos / n : 0;
  return p >= 1 ? 3 : p >= 0.7 ? 2 : p >= 0.4 ? 1 : 0;
};

export function cartaoResultado(acertos, n, xp, res = []) {
  const e = estrelas(acertos, n);
  const titulo = ['Continue tentando', 'Bom treino!', 'Muito bom!', 'Gabaritou!'][e];
  return `
    <section class="card resultado e${e}">
      <div class="estrelas" aria-label="${e} de 3 estrelas">
        ${[1, 2, 3].map((k) => `<span class="${k <= e ? 'acesa' : ''}">★</span>`).join('')}
      </div>
      <h2>${titulo}</h2>
      <div class="placar">${acertos}<small>/${n}</small></div>
      <div class="resultado-pontos">${res.length ? res.map((r) => `<i class="${r ? 'ok' : 'erro'}"></i>`).join('') : ''}</div>
      <span class="xp-pill ouro">+${xp} XP</span>
    </section>`;
}
