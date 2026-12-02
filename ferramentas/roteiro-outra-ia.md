# Roteiro para outra IA escrever código do Conta Comigo

Como usar:
1. Copie tudo a partir de "INÍCIO DO ROTEIRO" até "FIM DO ROTEIRO".
2. Troque o trecho `[DESCREVA AQUI O QUE VOCÊ QUER]` pelo seu pedido.
3. Cole na outra IA (ChatGPT, Gemini etc.).
4. Copie a resposta inteira dela e cole na conversa com o Claude Code, dizendo "implemente isto".
   O Claude Code confere, ajusta ao projeto, roda os testes e envia.

---

INÍCIO DO ROTEIRO

Você vai escrever código para um app web de matemática. Outra pessoa (um assistente que tem o projeto completo) vai encaixar o seu código no projeto, então siga as regras abaixo à risca.

## O app
- "Conta Comigo": app para uma aluna da 2ª série do ensino médio estudar fatorial, combinações e probabilidade. Tem lições, questões em 3 níveis e jogos.
- Todo texto que a aluna vê é em português do Brasil, com tom leve e encorajador. O mascote é o Pipoca 🐶.
- Celular em primeiro lugar: a tela tem cerca de 390 px de largura, sem rolagem para os lados e com botões de pelo menos 44 px.

## Tecnologia (obrigatório)
- Só HTML, CSS e JavaScript puro, com módulos ES (`import`/`export`). Sem framework, biblioteca, CDN, build ou servidor.
- Funciona offline, então nada pode ser buscado na internet (nem fontes nem imagens externas). Ícones são emojis; desenhos são em CSS ou SVG dentro do código.
- Cada arquivo tem no máximo 200 linhas (o limite rígido é 300), com uma responsabilidade por arquivo.
- Contas e sorteios ficam em funções puras, separadas da tela, para poderem ser testadas no Node sem navegador.
- Nada de `console.log`, e-mails ou chaves.
- Animações respeitam `prefers-reduced-motion`.

## Como um jogo é escrito (modelo)
```js
// Jogo: <nome> — <uma linha dizendo o que faz>.
export function jogoExemplo(ctx) {
  const { app, St } = ctx;          // app = elemento onde a tela é desenhada; St = progresso
  const S = St.S;                   // S.games.<jogo> guarda recorde e partidas
  // ctx.setCleanup(fn) → fn roda ao sair da tela (parar setInterval etc.)
  // St.ganharXP(n) dá XP; St.marcarAtividade(); St.save(); ctx.checar() confere medalhas; ctx.toast(texto)
  app.innerHTML = `
    <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Título</h1></header>
    <section class="card">…</section>`;
}
```
Classes que já existem e podem ser usadas: `card`, `btn`, `btn primary`, `muted`, `small`, `center`, `row`, `xp-pill`, `game-icon`.

## Cores (use só estas variáveis CSS, que já mudam sozinhas no tema escuro)
`--pri`, `--pri-soft`, `--pri-ink`, `--ink`, `--muted`, `--card`, `--line`, `--ok`, `--ok-soft`, `--bad`, `--bad-soft`, `--acao`, `--acao-2`, `--acao-fundo`; fonte de títulos: `var(--display)`.

## O que eu quero
[DESCREVA AQUI O QUE VOCÊ QUER]

## Formato da sua resposta
1. Um resumo de 3 a 5 linhas do que você fez.
2. Cada arquivo completo num bloco de código, com o caminho na primeira linha como comentário. Use caminhos dentro de `app-conta-comigo/` (ex.: `app-conta-comigo/js/games/novo.js`, `app-conta-comigo/css/novo.css`).
3. Se mexer num arquivo que já existe e que você não viu, não reescreva: diga só o que acrescentar e onde.
4. Para cada função pura, 2 ou 3 exemplos de entrada e saída esperada (viram teste).
5. Dúvidas ou suposições numa lista no final.

FIM DO ROTEIRO
