# Notas e decisões

Memória do projeto (protocolo-token, seção 8): decisões tomadas e pendências, para não serem perguntadas de novo.

## Decisões
- 30/11/2026: público é uma aluna da 2ª série do ensino médio; acompanhamento pelo professor de reforço via painel.
- 30/11/2026: painel sem servidor; o relatório vai por link no WhatsApp.
- 30/11/2026: publicação no GitHub Pages, feita pelo professor.
- 01/12/2026: publicação passou a ser automática (GitHub Actions): confere tudo a cada envio e publica pelo ramo principal. Versão do cache = impressão digital dos arquivos do site (só muda quando o app muda). O dono precisa ligar uma vez: Settings → Pages → Source: GitHub Actions.
- 01/12/2026: o dono pediu do lado de projeto (feito): publicação automática, conferência a cada envio, `HISTORICO.md` + `PLANO.md` e motor de varredura. Ficaram de fora: fotos de todas as telas e `FONTES-CONFIAVEIS.md`.
- 30/11/2026: protocolo-token aplicado (origem: `jrsousa12/projeto-plataforma-de-fisica`).
- 30/11/2026: o dono aprovou dividir os 4 arquivos acima de 300 linhas (feito: conteúdo por pasta de trilha, `js/telas/`, CSS em 3 arquivos).
- 30/11/2026: o dono aprovou os testes guardados (feito: um teste por assunto, teste de navegador, mapa de testes seletivos).
- 30/11/2026: o dono pediu o motor de teoria (conferência automática das alternativas) e a barra de contexto (feitos), e os motores que faltavam: lista offline, catálogo, ícones e comando único `npm run preparar` (feitos).
- 30/11/2026: o dono pediu mais 3 motores (feitos): molde de trilha nova (`npm run nova-trilha`), conferência dos ícones no `npm run preparar` e trava dos arquivos gerados.
- 30/11/2026: motor de item único e trava de leitura não se aplicam (não há dados em linhas enormes).
- 30/11/2026: Fase 3 em 3 etapas (A: trilha; B: jogos; C: Modo Chefão), parando para o dono conferir entre elas. Etapa A feita.
- 30/11/2026: o dono pediu trazer dos outros projetos (feito): cópia de segurança, sair com confirmação, continuar de onde parou, aviso de versão nova, botão Instalar, treino inteligente, ajustes e lista/prova para imprimir. Ficaram de fora: vários alunos no mesmo aparelho, arquivo cifrado e editor de questões (exercícios são sorteados por funções).
- 30/11/2026: respostas em fração aceitam equivalentes, decimal arredondado (mín. 2 casas) e porcentagem (mín. 1 casa): 1/3 aceita 0,33 e 33,3%.

- 01/12/2026: Modo Chefão (Etapa C) decidido pelo dono: 12 questões (4 por trilha) em 20 min; correção só no fim; mistura dos 3 níveis (1/2/1 por trilha); resultado com histórico no painel. Feito.
- 01/12/2026: o dono pediu mais variedade: +5 tipos de questão por nível em cada trilha (45 novos, de 54 para 99), nos arquivos `novas-<nível>.js` de cada trilha; nova habilidade `f-anagrama` (Anagramas). Treino inteligente passou para 15 questões e o Modo Chefão para 15 questões (5 por trilha: 1/2/2 por nível) em 25 minutos (vence com 12 acertos). Feito.
- 01/12/2026: banco de questões sem repetição (plano no `PLANO.md`): Etapa 1 memória do que a aluna viu + Etapa 2 ampliar tipos com poucas versões (meta 15+). Questão vista só volta quando o tipo se esgota. Banco escrito à mão (Etapa 3) adiado para depois.
- 01/12/2026: o dono aprovou a Proposta B como **app separado do professor**, num ramo próprio (`painel-professor`), com XP extra (+30) e medalha ao cumprir tarefa. Feito. Proposta A aprovada: **5 alternativas** (estilo ENEM) e **54 questões** no 1º lote; é a próxima.
- 01/12/2026: o dono pediu **apps separados como no projeto do 9º ano** (`jrsousa12/Matematica`): pastas `app-conta-comigo/` e `painel-professor/`, página de entrada na raiz; o professor lê as trilhas da pasta da aluna (2a); o app já instalado da aluna abre direto o app dela. Feito.

## Para revisar com o dono
- Fichas do motor de teoria (`ferramentas/fichas/*.json`): ideias erradas escritas pelo Claude; o dono deve conferir se batem com os erros que vê nas aulas. A de Probabilidade já está em uso.
- Fase 3: o dono testa o Modo Chefão (e os jogos da Etapa B, se ainda não testou).
- Publicação: o ramo padrão do GitHub está como `ccr-e488291a-wno1ia`, por isso a etapa "publicar" da conferência é pulada; o site sai pelo publicador próprio do GitHub (Settings → Pages). Ajuste recomendado: Settings → General → Default branch = `main` e Settings → Pages → Source = GitHub Actions.
- Como testar as tarefas: instalar o app do professor, mandar uma lista e uma meta para si mesmo pelo WhatsApp, fazer a tarefa no app da aluna, mandar o relatório e ver ✅/⏳ na aba Tarefas.
- 01/12/2026: visual novo "caderno de missões" aprovado (prévia com 3 telas): fundo quadriculado, lousa com fórmulas de giz no topo, XP dourado, trilhas como "mundos" (violeta, turquesa, laranja) com medalhas bronze/prata/ouro por nível, botões que afundam, menu flutuante com ícones desenhados. Aba "Erros" virou "Caderno"; tela de jogos virou "Fliperama". Fonte especial ficou para depois (rede bloqueada). Cores só em `app-conta-comigo/css/tema.css` (usado pelos dois apps).
- 01/12/2026: **trabalho com outra IA**: nos próximos planos, eu redijo o roteiro já preenchido (a partir de `ferramentas/roteiro-outra-ia.md`, com o pedido e os arquivos e trechos que a outra IA precisa ver) e entrego pronto para o dono colar. Ele traz a resposta, e eu confiro, encaixo, testo e envio.

## Dicas e alertas guardados
- `js/store.js` com 269 linhas (limite 300): na próxima vez que precisar crescer, propor a divisão antes de editar.
- Banco à mão: 5 alternativas só nele (o resto do app segue com 4); não entra no Treino, nas tarefas nem na lista para imprimir, por ora. Aprovar = trocar `revisada: false` por `true` no arquivo, a pedido do dono.
