#!/bin/sh
# =============================================================================
# [FLOW] ENTRADA PÚBLICA DE NEIN-BLOOD
#   curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh
# Baja el paquete de esta versión, comprueba su SHA-256 y le deja instalarse:
# el backup, el enlace y la vuelta atrás son cosa de `nein setup`.
# =============================================================================
set -eu

# La cambia scripts/version.sh, junto con las demás.
version="0.1.0-alpha.5"

fail() { printf '[ERR] :: %s :: reason: %s\n' "$2" "$3" >&2; exit "$1"; }

# Todo va dentro de una función: una descarga cortada a medias no ejecuta nada.
main() {
  channel=""
  current=""
  dry=0
  while [ $# -gt 0 ]; do
    case "$1" in
      --version) [ $# -ge 2 ] || fail 64 BAD_USAGE "falta la versión"; version="$2"; shift 2 ;;
      --channel) [ $# -ge 2 ] || fail 64 BAD_USAGE "falta el canal"; channel="$2"; shift 2 ;;
      # Lo pasa `nein-blood update`: con la misma versión no hay nada que hacer.
      --current) [ $# -ge 2 ] || fail 64 BAD_USAGE "falta la versión actual"; current="$2"; shift 2 ;;
      --dry-run) dry=1; shift ;;
      --help|-h) echo "nein-blood: install.sh [--version $version] [--channel preview|stable] [--dry-run]"; exit 0 ;;
      *) fail 64 BAD_USAGE "no conozco «$1»" ;;
    esac
  done
  printf '%s\n' "$version" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.]+)?$' || fail 64 BAD_USAGE "la versión no es válida"
  if [ -z "$channel" ]; then case "$version" in *-*) channel=preview ;; *) channel=stable ;; esac; fi
  case "$channel" in preview|stable) ;; *) fail 64 BAD_USAGE "el canal es preview o stable" ;; esac
  if [ "$current" = "$version" ]; then echo "// 000 AL DÍA · $version"; exit 0; fi

  case "$(uname -s)-$(uname -m)" in
    Darwin-arm64) platform=macos-arm64 ;;
    Linux-x86_64) platform=linux-x86_64 ;;
    Linux-aarch64|Linux-arm64) platform=linux-arm64 ;;
    *) fail 69 NO_PACKAGE "solo hay paquetes para macOS arm64 y Linux x86_64 o arm64" ;;
  esac
  for tool in curl tar git; do command -v "$tool" >/dev/null || fail 69 NO_TOOL "falta $tool"; done
  if command -v sha256sum >/dev/null; then sum="sha256sum"
  elif command -v shasum >/dev/null; then sum="shasum -a 256"
  else fail 69 NO_TOOL "falta sha256sum o shasum"; fi

  # GUARD -> El origen solo se cambia por esta máquina, para probar estos mismos bytes.
  base="https://github.com/samuhlo/n_ein-blood/releases/download/v$version"
  proto="=https"
  case "${N_EIN_BLOOD_BASE_URL:-}" in
    "") ;;
    http://127.0.0.1:*) base="$N_EIN_BLOOD_BASE_URL"; proto="=http" ;;
    *) fail 64 BAD_USAGE "N_EIN_BLOOD_BASE_URL solo admite http://127.0.0.1:PUERTO" ;;
  esac

  area=$(mktemp -d)
  trap 'rm -rf "$area"' EXIT
  trap 'exit 130' INT TERM
  name="nein-blood-$version-$platform"
  get() { curl -fsSL --proto "$proto" --retry 2 --connect-timeout 15 --max-time "$2" -o "$area/$1" "$base/$1" || fail 69 NO_DOWNLOAD "no se pudo bajar $1"; }
  get "$name.tar.gz.sha256" 30
  get "$name.tar.gz" 300
  # FAIL CLOSED -> Sin la suma publicada no se extrae nada.
  want=$(cut -d' ' -f1 "$area/$name.tar.gz.sha256")
  got=$($sum "$area/$name.tar.gz" | cut -d' ' -f1)
  if [ "${#want}" -ne 64 ] || [ "$want" != "$got" ]; then fail 65 BAD_CHECKSUM "el paquete no es el publicado"; fi
  mkdir "$area/x"
  tar -xzf "$area/$name.tar.gz" -C "$area/x"
  "$area/x/$name/bin/nein" --version >/dev/null 2>&1 || fail 69 NO_START "el programa no arranca aquí: pide macOS 15 o Linux con glibc 2.36 (Ubuntu 24.04, Debian 12)"

  set -- setup --channel "$channel"
  [ "$dry" = 0 ] || set -- "$@" --dry-run
  # Otra actualización pudo acabar durante la descarga: setup no pone una versión anterior a la que encuentre.
  [ -z "$current" ] || set -- "$@" --update
  "$area/x/$name/bin/nein" "$@" </dev/null
}

main "$@"
