# Conta Comigo

App de matemática para o ensino médio (2ª série) focado em **fatorial**, **combinações simples** e **probabilidade**. Funciona no navegador do celular, pode ser instalado na tela inicial e funciona offline. Não precisa de servidor nem de cadastro.

## O que já existe (Fase 1)

- **Trilha Fatorial** com 6 lições em texto. Cada lição tem exemplo resolvido, armadilha comum e teste rápido.
- **Exercícios em 3 níveis** (básico, intermediário e difícil), gerados com números sorteados, sempre com **resolução comentada**. Os tipos são: múltipla escolha, resposta numérica e passo a passo guiado.
- **Jogos**: Fatorial Relâmpago (60 segundos) e Memória do Fatorial.
- **Gamificação**: XP, níveis, sequência de dias, 10 medalhas e o mascote Pipoca 🐶.
- **Caderno de erros**: toda questão errada vai para lá e só sai depois de 2 acertos na revisão.
- **Painel do professor** (`painel.html`).

## Como o professor acompanha

1. No app, a aluna vai em **Perfil → Enviar progresso ao professor → WhatsApp**.
2. O professor abre o link recebido. O painel mostra acerto por nível e por habilidade, pontos de atenção, atividade dos últimos 14 dias, tempo de estudo, lições feitas, jogos, medalhas e erros recentes, com a resposta dada e a correta.
3. Cada relatório fica guardado no aparelho do professor. Assim dá para ver a **evolução** ao longo do tempo, e o painel aceita vários alunos.

O progresso da aluna fica salvo apenas no celular dela.

## Rodar localmente

```bash
npm start     # abre um servidor em http://localhost:8080
npm test      # verifica milhares de questões geradas automaticamente
```

## Estrutura

```
index.html            app da aluna
painel.html           painel do professor
js/app.js             telas e navegação
js/quiz.js            componente de questão
js/store.js           progresso, XP, medalhas, relatório
js/content/           trilhas, lições e geradores de exercícios
js/games/             jogos
sw.js, manifest.json  funcionamento offline e instalação
```

## Próximas fases

- **Fase 2**: trilha de Combinações simples e o jogo "Importa a ordem?".
- **Fase 3**: trilha de Probabilidade, os jogos Monte o Espaço Amostral e Simulador de Sorte, e o Modo Chefão (simulado).
