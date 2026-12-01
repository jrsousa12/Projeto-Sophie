# Conta Comigo

App de matemática para o ensino médio (2ª série) focado em **fatorial**, **combinações simples** e **probabilidade**. Funciona no navegador do celular, pode ser instalado na tela inicial e funciona offline. Não precisa de servidor nem de cadastro.

## O que já existe (Fases 1 e 2)

- **Trilha Fatorial** com 6 lições em texto. Cada lição tem exemplo resolvido, armadilha comum e teste rápido.
- **Trilha Combinações simples** com 6 lições: princípio fundamental da contagem, se a ordem importa, arranjos, combinações, propriedades e problemas clássicos (apertos de mão, diagonais, comissões mistas e "pelo menos um").
- **Exercícios em 3 níveis** (básico, intermediário e difícil), gerados com números sorteados, sempre com **resolução comentada**. Os tipos são: múltipla escolha, resposta numérica e passo a passo guiado.
- **Jogos**: Fatorial Relâmpago (60 segundos), Memória do Fatorial e Importa a ordem? (arranjo ou combinação).
- **Gamificação**: XP, níveis, sequência de dias, 15 medalhas e o mascote Pipoca 🐶.
- **Caderno de erros**: toda questão errada vai para lá e só sai depois de 2 acertos na revisão.
- **Dois apps separados**, cada um com ícone próprio e funcionando offline: o **app da aluna** (`app-conta-comigo/`) e o **app do professor** (`painel-professor/`: relatórios, tarefas pelo WhatsApp e folha para imprimir). A raiz do site é uma página de entrada com os dois.

## Como o professor acompanha

1. No app, a aluna vai em **Perfil → Enviar progresso ao professor → WhatsApp**.
2. O professor abre o link recebido. O painel mostra acerto por nível e por habilidade, pontos de atenção, atividade dos últimos 14 dias, tempo de estudo, lições feitas, jogos, medalhas e erros recentes, com a resposta dada e a correta.
3. Cada relatório fica guardado no aparelho do professor. Assim dá para ver a **evolução** ao longo do tempo, e o painel aceita vários alunos.

O progresso da aluna fica salvo apenas no celular dela.

## Rodar localmente

```bash
npm start     # abre um servidor em http://localhost:8080
npm test           # testes rápidos: conteúdo e estrutura
npm run test:tudo  # todos, inclusive o teste no navegador
npm run preparar   # antes de enviar: atualiza os gerados, confere as alternativas, faz a varredura e roda tudo
npm run varrer     # faxina: segredos, e-mails, links quebrados, console.log esquecido
```

## Publicação (automática)

A cada envio ao GitHub, o **GitHub Actions** confere tudo (os mesmos testes do `npm run preparar`). Se algo quebrar, aparece um ❌ vermelho na aba **Actions**, e nada é publicado. No ramo principal, se tudo passou, o app é publicado no **GitHub Pages** sozinho, e o celular da aluna mostra "Tem novidade no app!".

Para ligar (uma vez só): **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Estrutura

```
index.html            página de entrada (2 cartões: app da aluna e app do professor)
app-conta-comigo/     app da aluna (index.html, sw.js, manifest.json, css/, js/, icons/)
  js/app.js           rotas e inicialização
  js/telas/           telas do app
  js/quiz.js          componente de questão
  js/store.js         progresso, XP, medalhas, relatório
  js/content/         trilhas (uma pasta por trilha: lições, exercícios, jogos)
  js/games/           jogos
painel-professor/     app do professor (index.html, imprimir.html, sw.js, manifest.json, css/, js/, icons/)
painel.html, professor/, imprimir.html, sw.js   endereços antigos (levam ao app novo)
ferramentas/          motores (conferência das alternativas, lista offline, catálogo, ícones)
CATALOGO.md           tudo o que já existe no conteúdo (gerado)
```

## Próximas fases

- **Fase 3**: trilha de Probabilidade, os jogos Monte o Espaço Amostral e Simulador de Sorte, e o Modo Chefão (simulado).
