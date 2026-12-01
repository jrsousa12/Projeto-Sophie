// Simulador de Sorte: mesa de feltro onde a moeda é jogada e os dados rolam (CSS 3D + Web Animations).
// mesaHTML(...) desenha a mesa já com o resultado; animarMesa(...) faz o lançamento chegar nele.

// Pontos de cada face (posições numa grade 3 × 3, de 0 a 8).
const PONTOS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
// Face do cubo onde fica cada número e o giro que a deixa de frente para quem olha.
const FACES = { 1: 'f', 2: 'c', 3: 'd', 4: 'e', 5: 'b', 6: 't' };
const GIRO = { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] };

const face = (n) => `<span class="dado-face ${FACES[n]}">${Array.from({ length: 9 }, (_, i) => `<i${PONTOS[n].includes(i) ? ' class="p"' : ''}></i>`).join('')}</span>`;
const dado = (n) => `<div class="mesa-obj dado-voa" data-v="${n}"><div class="dado3d" style="transform:${giro('dado', n)}">${[1, 2, 3, 4, 5, 6].map(face).join('')}</div><span class="mesa-sombra"></span></div>`;
const moeda = (v) => `<div class="mesa-obj moeda-voa" data-v="${v}"><div class="moeda3d" style="transform:${giro('moeda', v)}"><span class="moeda-face cara">😀<small>Cara</small></span><span class="moeda-face coroa">👑<small>Coroa</small></span></div><span class="mesa-sombra"></span></div>`;

function giro(tipo, v, voltas = 0) {
  if (tipo === 'moeda') return `rotateX(${(v ? 180 : 0) + 360 * voltas}deg)`;
  const [x, y] = GIRO[v];
  return `rotateX(${x + 360 * voltas}deg) rotateY(${y + 360 * voltas}deg)`;
}

// Faces que aparecem na mesa a partir do resultado sorteado (índice do rótulo).
export function facesDoResultado(atual, idx, rnd = Math.random) {
  if (atual === 'moeda') return [idx];
  if (atual === 'dado') return [idx + 1];
  const s = idx + 2, min = Math.max(1, s - 6), max = Math.min(6, s - 1);
  const a = min + Math.floor(rnd() * (max - min + 1));
  return [a, s - a];
}

export function mesaHTML(atual, faces, legenda) {
  const objs = faces ? (atual === 'moeda' ? moeda(faces[0]) : faces.map(dado).join('')) : '';
  return `
    <div class="sim-mesa${faces ? '' : ' vazia'}" aria-hidden="true">
      <span class="mesa-placa">🍀 Mesa da Sorte</span>
      <div class="mesa-palco">${objs || '<span class="mesa-espera">Escolha quantas vezes lançar 👇</span>'}</div>
      <span class="mesa-legenda" aria-live="polite">${legenda || ''}</span>
    </div>`;
}

// Anima o lançamento e o contador; a promessa termina quando tudo parou na mesa.
export function animarMesa(raiz, atual, n, ao) {
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = reduzir ? 10 : 1300;
  const objs = [...raiz.querySelectorAll('.mesa-obj')];
  const anims = objs.map((o, k) => {
    const v = Number(o.dataset.v), tipo = atual === 'moeda' ? 'moeda' : 'dado';
    const cubo = o.firstElementChild, sombra = o.querySelector('.mesa-sombra');
    const lado = k ? 1 : -1, d = dur + k * 120;
    const voo = tipo === 'moeda'
      ? [{ transform: 'translateY(0)' }, { transform: 'translateY(-150px)', offset: 0.45 }, { transform: 'translateY(0)', offset: 0.85 }, { transform: 'translateY(-14px)', offset: 0.93 }, { transform: 'translateY(0)' }]
      : [{ transform: `translate(${lado * 160}px, -120px)` }, { transform: `translate(${lado * 70}px, 0)`, offset: 0.45 }, { transform: `translate(${lado * 30}px, -40px)`, offset: 0.65 }, { transform: 'translate(0, 0)', offset: 0.85 }, { transform: 'translate(0, 0)' }];
    const fim = giro(tipo, v), comeco = tipo === 'moeda' ? giro(tipo, v, -5) : giro(tipo, v, -2);
    o.animate(voo, { duration: d, easing: 'ease-out' });
    sombra.animate([{ opacity: 0.15, transform: 'scale(.5)' }, { opacity: 0.4, transform: 'scale(1)', offset: 0.85 }, { opacity: 0.4, transform: 'scale(1)' }], { duration: d });
    return cubo.animate([{ transform: comeco }, { transform: fim, offset: 0.85 }, { transform: fim }], { duration: d, easing: 'cubic-bezier(.2,.7,.3,1)' }).finished;
  });
  // Contador de lançamentos subindo até n.
  const t0 = performance.now();
  let parou = false;
  const passo = (t) => {
    if (parou) return;
    const f = Math.min(1, (t - t0) / dur);
    ao(Math.round(n * f * (2 - f)));
    if (f < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
  return Promise.all(anims).catch(() => {}).then(() => { parou = true; });
}
