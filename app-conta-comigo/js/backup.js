// Cópia de segurança: transforma todo o progresso num código de texto e volta.
// "CC2-" = compactado (gzip); "CC1-" = sem compactar (navegadores antigos).
import { toB64Url, fromB64Url } from './util.js';

const temGzip = () => typeof CompressionStream === 'function';

const paraB64 = (bytes) => {
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const deB64 = (str) => {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
};

async function passar(bytes, Stream) {
  const r = new Blob([bytes]).stream().pipeThrough(new Stream('gzip'));
  return new Uint8Array(await new Response(r).arrayBuffer());
}

export async function gerarCodigo(estado) {
  const dados = { v: 1, em: Date.now(), s: estado };
  if (!temGzip()) return 'CC1-' + toB64Url(dados);
  const json = new TextEncoder().encode(JSON.stringify(dados));
  return 'CC2-' + paraB64(await passar(json, CompressionStream));
}

// Devolve o estado guardado no código ou lança um Error com a explicação.
export async function lerCodigo(texto) {
  const cod = String(texto || '').replace(/\s/g, '');
  const m = cod.match(/^CC([12])-([A-Za-z0-9_-]+)$/);
  if (!m) throw new Error('Esse código não parece uma cópia do Conta Comigo. Ele começa com “CC”.');
  let dados;
  try {
    if (m[1] === '1') dados = fromB64Url(m[2]);
    else {
      if (typeof DecompressionStream !== 'function') throw new Error('velho');
      const bytes = await passar(deB64(m[2]), DecompressionStream);
      dados = JSON.parse(new TextDecoder().decode(bytes));
    }
  } catch (e) {
    if (e.message === 'velho') throw new Error('Este navegador é antigo demais para abrir o código. Atualize o navegador.');
    throw new Error('O código está incompleto. Copie de novo, do começo ao fim.');
  }
  const s = dados?.s;
  if (!s || typeof s.name !== 'string' || typeof s.xp !== 'number') throw new Error('O código não tem um progresso válido.');
  return { estado: s, em: dados.em };
}
