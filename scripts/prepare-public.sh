#!/usr/bin/env sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)

cp "$ROOT_DIR/src/index.html" "$ROOT_DIR/index.html"
cp "$ROOT_DIR/src/styles.css" "$ROOT_DIR/styles.css"
cp "$ROOT_DIR/src/script.js" "$ROOT_DIR/script.js"
cp "$ROOT_DIR/src/config.js" "$ROOT_DIR/config.js"

perl -0pi -e 's#\.\./assets/#./assets/#g' "$ROOT_DIR/index.html"

echo "Arquivos estáticos preparados na raiz do projeto."
