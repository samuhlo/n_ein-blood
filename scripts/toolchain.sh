#!/bin/sh
# =============================================================================
# [FLOW] COMPILADOR DEL PROYECTO
# Baja la versión de Blood que fija toolchain.lock y la deja en .toolchain/.
# No toca ~/.blood ni el PATH.
# =============================================================================
set -eu
root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd -P)
value() { sed -n "s/^$1=//p" "$root/toolchain.lock"; }
version=$(value version)
case "$(uname -sm)" in
  "Darwin arm64") host=macos-arm64 ;;
  "Linux x86_64") host=linux-x86_64 ;;
  "Linux aarch64") host=linux-arm64 ;;
  *) printf '[ERR] :: NO_TOOLCHAIN :: host: %s\n' "$(uname -sm)" >&2; exit 69 ;;
esac
target="$root/.toolchain/$version"
[ -x "$target/blood" ] && exit 0

expected=$(value "$host")
[ -n "$expected" ] || { printf '[ERR] :: NO_CHECKSUM :: host: %s\n' "$host" >&2; exit 65; }
mkdir -p "$root/.toolchain"
stage=$(mktemp -d "$root/.toolchain/.stage.XXXXXX")
trap 'chmod -R u+w "$stage" 2>/dev/null || :; rm -rf "$stage"' EXIT
archive="$stage/blood.tar.gz"
printf '[TOOL] >> DOWNLOAD :: version: %s | host: %s\n' "$version" "$host" >&2
curl -fsSL --proto '=https' -o "$archive" \
  "https://github.com/anomalyco/blood/releases/download/v$version/blood-$version-$host.tar.gz"
# FAIL CLOSED -> Sin la suma fijada en el repositorio no se extrae nada.
actual=$(shasum -a 256 "$archive" | cut -d' ' -f1)
[ "$actual" = "$expected" ] || { printf '[ERR] :: BAD_CHECKSUM :: got: %s\n' "$actual" >&2; exit 65; }
mkdir "$stage/x"
tar -xzf "$archive" -C "$stage/x"
mv "$stage/x" "$target"
printf '[TOOL] ++ READY :: version: %s\n' "$version" >&2
