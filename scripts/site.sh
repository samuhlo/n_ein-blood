#!/bin/sh
# =============================================================================
# [FLOW] LO QUE SE PUBLICA EN PAGES
#   ./scripts/site.sh v0.1.0-alpha.1
# La web y el instalador comparten sitio, y cada despliegue lo sustituye entero.
# El instalador sale siempre de la versión publicada que se indica, nunca del
# árbol: el de main puede nombrar una que todavía no se puede bajar.
# =============================================================================
set -eu
cd "$(dirname -- "$0")/.."
fail() { printf '[ERR] :: %s :: %s\n' "$2" "$3" >&2; exit "$1"; }

tag="${1:-}"
[ -n "$tag" ] || fail 64 BAD_USAGE "uso: site.sh TAG"
out=docs-site/dist
rm -rf "$out"
(cd docs-site && NEIN_SITE_VERSION="${tag#v}" bun run build)
[ -f "$out/index.html" ] || fail 70 NO_SITE "path: $out/index.html"
[ ! -e "$out/install.sh" ] || fail 65 NAME_TAKEN "la web no puede traer su propio install.sh"

git show "$tag:install.sh" > "$out/install.sh" || fail 66 NO_INSTALLER "tag: $tag"
# FAIL CLOSED -> Sin el instalador de esa versión no hay sitio que desplegar: dejaría a todos sin instalar ni actualizar.
grep -qx "version=\"${tag#v}\"" "$out/install.sh" || fail 65 VERSION_DRIFT "tag: $tag"
sh -n "$out/install.sh" || fail 65 BAD_INSTALLER "tag: $tag"
printf '[SITE] ++ READY :: path: %s | install: %s\n' "$out" "$tag"
