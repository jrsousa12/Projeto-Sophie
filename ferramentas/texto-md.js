// HTML do conteúdo → texto para os relatórios em Markdown (usado por banco.js e licoes.js).
import { plain } from '../app-conta-comigo/js/util.js';

// Tabela HTML vira tabela em Markdown; o resto vira texto simples.
export function texto(html) {
  const tabela = (t) => {
    const linhas = [...t.matchAll(/<tr>(.*?)<\/tr>/gs)].map((m) => [...m[1].matchAll(/<t[hd]>(.*?)<\/t[hd]>/g)].map((c) => plain(c[1])));
    const [cab, ...corpo] = linhas;
    return `\n\n| ${cab.join(' | ')} |\n|${cab.map(() => '---').join('|')}|\n${corpo.map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
  };
  return html.split(/(<table[\s\S]*?<\/table>)/).map((p) => (p.startsWith('<table') ? tabela(p) : plain(p))).join('');
}
