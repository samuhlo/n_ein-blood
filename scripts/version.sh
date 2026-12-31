#!/bin/sh
# [FLOW] LA VERSIÓN, IGUAL EN TODAS PARTES -> Sin argumentos la escribe y falla si no coinciden; con uno, la cambia.
set -eu
cd "$(dirname -- "$0")/.."
if [ $# -gt 0 ]; then
  printf '%s\n' "$1" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+(-(alpha|beta|rc)\.[0-9]+)?$' || { printf '[ERR] :: BAD_VERSION :: got: %s\n' "$1" >&2; exit 64; }
  put() { sed "$2" "$1" > "$1.tmp"; cat "$1.tmp" > "$1"; rm "$1.tmp"; }
  put package.blood "s/^    version: \".*\"/    version: \"$1\"/"
  put app/args.blood "s/^pub const VERSION: str = \".*\"/pub const VERSION: str = \"$1\"/"
  put install.sh "s/^version=\".*\"/version=\"$1\"/"
fi
version=$(sed -n 's/^    version: "\(.*\)"/\1/p' package.blood)
app=$(sed -n 's/^pub const VERSION: str = "\(.*\)"/\1/p' app/args.blood)
link=$(sed -n 's/^version="\(.*\)"/\1/p' install.sh)
if [ -z "$version" ] || [ "$version" != "$app" ] || [ "$version" != "$link" ]; then
  printf '[ERR] :: VERSION_DRIFT :: package: %s | app: %s | install: %s\n' "$version" "$app" "$link" >&2
  exit 65
fi
[ -f "docs/releases/$version.md" ] || { printf '[ERR] :: NO_NOTES :: path: docs/releases/%s.md\n' "$version" >&2; exit 66; }
printf '%s\n' "$version"
