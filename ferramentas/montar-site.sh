#!/bin/bash
# Monta a pasta publicada no GitHub Pages (usado pelo .github/workflows/publicar.yml).
#   bash ferramentas/montar-site.sh _site
# Copia os dois apps (app-conta-comigo/ e painel-professor/), a página de entrada e os endereços antigos.
# Põe no sw.js de cada app uma versão de cache com a "impressão digital" do site:
# se nada mudou, a versão fica igual e o celular não baixa tudo de novo.
set -euo pipefail
destino="${1:-_site}"
rm -rf "$destino" && mkdir -p "$destino"
cp -r index.html painel.html imprimir.html manifest.json sw.js professor app-conta-comigo painel-professor "$destino/"
find "$destino" -name '*.md' -delete
digital=$(cd "$destino" && find . -type f ! -name sw.js -print0 | sort -z | xargs -0 sha256sum | sha256sum | cut -c1-8)
for app in app-conta-comigo painel-professor; do
  sw="$destino/$app/sw.js"
  sed -i "s/const CACHE = '\(cc-[a-z]*-v[0-9]*\)'/const CACHE = '\1-$digital'/" "$sw"
  grep -q -- "-$digital';" "$sw" || { echo "FALHOU: não achei a versão do cache em $app/sw.js"; exit 1; }
done
echo "OK site montado em $destino ($(find "$destino" -type f | wc -l) arquivos, cache -$digital)."
