#!/bin/sh
# [FLOW] COMPROBACIÓN COMPLETA -> Tipos, estilo, pruebas y binario, sin red ni modelos.
set -eu
cd "$(dirname -- "$0")/.."
./scripts/version.sh
./scripts/blood check
./scripts/blood lint
./scripts/blood test
mkdir -p dist
./scripts/blood build --release -o dist/nein
./dist/nein --version
