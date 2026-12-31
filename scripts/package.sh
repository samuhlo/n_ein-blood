#!/bin/sh
# =============================================================================
# [FLOW] PAQUETE DE UNA VERSIÓN
# Junta el programa de dist/, sus textos y las licencias en dist/release/, con su
# SHA-256. No compila: empaqueta los mismos bytes que pasaron check.sh.
# =============================================================================
set -eu
cd "$(dirname -- "$0")/.."
version=$(./scripts/version.sh)
case "$(uname -sm)" in
  "Darwin arm64") platform=macos-arm64 ;;
  "Linux x86_64") platform=linux-x86_64 ;;
  "Linux aarch64") platform=linux-arm64 ;;
  *) printf '[ERR] :: NO_PLATFORM :: host: %s\n' "$(uname -sm)" >&2; exit 69 ;;
esac
./dist/nein --version | grep -qF "nein $version " || { printf '[ERR] :: STALE_BUILD :: want: %s\n' "$version" >&2; exit 65; }
name="nein-blood-$version-$platform"
out="dist/release"
rm -rf "$out"
mkdir -p "$out/$name/bin" "$out/$name/licencias"
cp dist/nein "$out/$name/bin/nein"
# Solo lo versionado: un fichero suelto del checkout no acaba en el paquete.
git archive HEAD assets LICENSE licencias | tar -xf - -C "$out/$name"
# El programa lleva dentro código de Blood: sus avisos viajan con él.
toolchain=".toolchain/$(sed -n 's/^version=//p' toolchain.lock)"
cp "$toolchain/LICENSE" "$out/$name/licencias/BLOOD-LICENSE.txt"
cp "$toolchain/THIRD-PARTY-NOTICES.md" "$out/$name/licencias/BLOOD-THIRD-PARTY-NOTICES.md"
cp "$toolchain/UNICODE-LICENSE.txt" "$out/$name/licencias/UNICODE-LICENSE.txt"
# Sin esto, el tar de macOS añade ficheros `._*` que en Linux estorban.
export COPYFILE_DISABLE=1
tar -czf "$out/$name.tar.gz" -C "$out" "$name"
rm -rf "${out:?}/$name"
cd "$out"
if command -v sha256sum >/dev/null; then sha256sum "$name.tar.gz"; else shasum -a 256 "$name.tar.gz"; fi > "$name.tar.gz.sha256"
printf '[TOOL] ++ PACKAGED :: file: %s/%s.tar.gz\n' "$out" "$name"
