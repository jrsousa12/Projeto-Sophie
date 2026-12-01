#!/bin/bash
# Monta a pasta publicada no GitHub Pages (usado pelo .github/workflows/publicar.yml).
#   bash ferramentas/montar-site.sh _site
# Copia só os arquivos do app e põe no sw.js uma versão de cache com a "impressão digital" do site:
# se nada do app mudou, a versão fica igual e o celular não baixa tudo de novo.
set -euo pipefail
destino="${1:-_site}"
rm -rf "$destino" && mkdir -p "$destino"
cp -r index.html painel.html imprimir.html manifest.json sw.js css js icons professor "$destino/"
find "$destino" -name '*.md' -delete
digital=$(cd "$destino" && find . -type f ! -name sw.js -print0 | sort -z | xargs -0 sha256sum | sha256sum | cut -c1-8)
sed -i "s/const CACHE = '\(conta-comigo-v[0-9]*\)'/const CACHE = '\1-$digital'/" "$destino/sw.js"
grep -q -- "-$digital';" "$destino/sw.js" || { echo "FALHOU: não achei a versão do cache no sw.js"; exit 1; }
echo "OK site montado em $destino ($(find "$destino" -type f | wc -l) arquivos, cache $(grep -o "conta-comigo-v[^']*" "$destino/sw.js"))."
