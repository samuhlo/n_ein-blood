#!/bin/sh
# [FLOW] COMPROBACIÓN COMPLETA -> Tipos, estilo, pruebas y binario, sin red ni modelos.
set -eu
cd "$(dirname -- "$0")/.."
./scripts/version.sh
./scripts/blood check
./scripts/blood lint
# Compara decenas de pantallas: 14 s en un M4 y más de los 30 de serie en el macOS de la CI.
./scripts/blood test --timeout='nein.ui.las pantallas son las de n_ein=180'
mkdir -p dist
./scripts/blood build --release -o dist/nein
./dist/nein --version
