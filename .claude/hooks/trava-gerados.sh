#!/bin/bash
# Trava dos arquivos GERADOS: impede o Claude de editá-los à mão (Edit/Write).
# Quem gera cada um: CATALOGO.md → npm run catalogo; lista ARQUIVOS do sw.js de cada app → npm run offline;
# <app>/icons/*.png e <app>/icons/origem.txt → npm run icones; relatorios/ → npm run teoria.
j=$(cat)
arq=$(echo "$j" | jq -r '.tool_input.file_path // .tool_input.notebook_path // empty')
[ -z "$arq" ] && exit 0
raiz="${CLAUDE_PROJECT_DIR:-$(pwd)}"
rel="${arq#"$raiz"/}"
bloqueia() { echo "TRAVA: ${2:-$rel é gerado}; não editar à mão. $1" >&2; exit 2; }
case "$rel" in
  CATALOGO.md) bloqueia "Rode npm run catalogo." ;;
  relatorios/*) bloqueia "Rode npm run teoria." ;;
  */icons/*.png|*/icons/origem.txt) bloqueia "Edite o .svg da pasta icons e rode npm run icones." ;;
  app-conta-comigo/sw.js|painel-professor/sw.js)
    # Só a lista ARQUIVOS é gerada: o resto do sw.js pode ser editado com Edit (não com Write).
    [ "$(echo "$j" | jq -r '.tool_name')" = "Write" ] && bloqueia "Use Edit fora da lista; ela vem de npm run offline." "a lista ARQUIVOS do sw.js é gerada"
    velho=$(echo "$j" | jq -r '[.tool_input.old_string // empty, (.tool_input.edits // [] | .[].old_string)] | join("\n")')
    if echo "$velho" | grep -qE "ARQUIVOS|^[[:space:]]*'[^']+',[[:space:]]*$"; then
      bloqueia "Rode npm run offline." "a lista ARQUIVOS do sw.js é gerada"
    fi ;;
esac
exit 0
