#!/bin/sh
# =============================================================================
# [CHECK] DEL ENLACE AL PROGRAMA INSTALADO
# Sirve dist/release/ en 127.0.0.1 y hace lo que hará quien instale: curl | sh en
# un hogar vacío, abrir, actualizar (también desde la portada), volver atrás y desinstalar. También lo que
# tiene que fallar: un paquete cambiado y una descarga a medias.
# =============================================================================
set -eu
cd "$(dirname -- "$0")/.."
version=$(./scripts/version.sh)
area=$(mktemp -d)
server=""
trap '[ -z "$server" ] || kill "$server" 2>/dev/null || :; rm -rf "$area"' EXIT
trap 'exit 130' INT TERM
step() { printf '[CHECK] >> %s\n' "$1"; }
die() { printf '[ERR] :: E2E_FAIL :: reason: %s\n' "$1" >&2; exit 1; }

mkdir "$area/site" "$area/home"
cp dist/release/*.tar.gz dist/release/*.sha256 install.sh "$area/site/"
python3 -u -c '
import functools, http.server, sys
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=sys.argv[1])
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
print(server.server_port, flush=True)
server.serve_forever()
' "$area/site" > "$area/port" 2>/dev/null &
server=$!
tries=0
while [ ! -s "$area/port" ]; do tries=$((tries + 1)); [ "$tries" -lt 100 ] || die "el servidor no abre"; sleep 0.1; done
site="http://127.0.0.1:$(cat "$area/port")"

# Un entorno mínimo: ni el checkout ni el hogar de quien prueba pueden echar una mano.
clean() { env -i HOME="$area/home" PATH="$area/home/.local/bin:/usr/bin:/bin:/usr/sbin:/sbin" TERM=dumb N_EIN_BLOOD_BASE_URL="$site" "$@"; }
# shellcheck disable=SC2016 # la expande el sh de dentro
link() { (cd "$area/home" && clean sh -c 'curl -fsSL "$N_EIN_BLOOD_BASE_URL/install.sh" | sh -s -- "$@"' sh "$@"); }
nein() { (cd "$area/home" && clean nein-blood "$@"); }
root="$area/home/.n_ein-blood"

step "el plan no escribe"
link --dry-run > /dev/null
[ ! -e "$root/installations" ] || die "--dry-run ha escrito"

step "un paquete cambiado no se instala"
package=$(basename "$area"/site/*.tar.gz)
cp "$area/site/$package" "$area/good"
printf 'x' >> "$area/site/$package"
if link > /dev/null 2> "$area/err"; then die "aceptó un paquete cambiado"; fi
grep -q BAD_CHECKSUM "$area/err" || die "falló por otra cosa: $(cat "$area/err")"
[ ! -e "$root/installations" ] || die "un paquete cambiado ha escrito"
cp "$area/good" "$area/site/$package"

step "un instalador a medias no hace nada"
head -n "$(($(wc -l < install.sh) - 2))" install.sh > "$area/half"
(cd "$area/home" && clean sh "$area/half") > "$area/out" 2>&1 || :
[ ! -e "$root/installations" ] || die "un instalador cortado ha instalado"

step "instalar y abrir"
link
[ "$(nein --version)" = "nein $version (blood)" ] || die "la versión instalada no es $version"
nein doctor > /dev/null
nein --check
nein --view sistema --once > /dev/null
nein help | grep -q 'nein-blood update' || die "la ayuda no nombra update"

step "actualizar: al día, versión nueva y servidor caído"
nein update | grep -q "AL DÍA" || die "reinstala lo que ya está"
older="0.0.9"
sed "s/\"version\": *\"$version\"/\"version\": \"$older\"/" "$root/installations/preview/install.json" > "$area/json"
grep -q "\"$older\"" "$area/json" || die "no se pudo simular una versión anterior"
cat "$area/json" > "$root/installations/preview/install.json"
nein update --dry-run > /dev/null
grep -q "\"$older\"" "$root/installations/preview/install.json" || die "update --dry-run ha escrito"
nein update > /dev/null
grep -q "\"$version\"" "$root/installations/preview/install.json" || die "update no ha instalado la nueva"
cp "$area/site/install.sh" "$area/fresh"
sed "s/^version=.*/version=\"$older\"/" "$area/fresh" > "$area/site/install.sh"
nein update | grep -q "AL DÍA · $version" || die "update retrocede a una versión anterior"
cp "$area/fresh" "$area/site/install.sh"
mv "$area/site/install.sh" "$area/away"
if nein update > /dev/null 2>&1; then die "update dice que fue bien sin poder bajar nada"; fi
mv "$area/away" "$area/site/install.sh"

step "la portada avisa, enseña las novedades y actualiza con u"
cat "$area/json" > "$root/installations/preview/install.json"
printf '[{"tag_name":"v%s","prerelease":true,"draft":false,"body":"# Lo que trae la nueva"}]' "$version" > "$area/site/releases.json"
(cd "$area/home" && clean TERM=xterm-256color python3 -c '
import fcntl, os, pty, select, struct, sys, termios, time
version = sys.argv[1]
pid, tty = pty.fork()
if pid == 0: os.execvp("nein-blood", ["nein-blood", "--no-intro"])
fcntl.ioctl(tty, termios.TIOCSWINSZ, struct.pack("HHHH", 34, 100, 0, 0))
seen = b""
def until(text, keys):
    global seen
    end = time.time() + 60
    while text.encode() not in seen:
        if time.time() > end or not select.select([tty], [], [], 60)[0]: sys.exit("no llegó: " + text)
        try: seen += os.read(tty, 65536)
        except OSError: sys.exit("se cerró antes de: " + text)
    seen = seen.split(text.encode(), 1)[1]
    os.write(tty, keys)
until("nueva versión " + version, b"n")
until("Lo que trae la nueva", b"")
until("enter vuelve", b"\r")
until("nueva versión " + version, b"u")
until("listo.", b"")
until("n_ein " + version, b"q")
while True:
    try:
        if not os.read(tty, 65536): break
    except OSError: break
sys.exit(os.waitstatus_to_exitcode(os.waitpid(pid, 0)[1]))
' "$version") || die "la portada no actualiza"
grep -q "\"$version\"" "$root/installations/preview/install.json" || die "u no ha instalado la nueva"

step "una instalación espera a la que está en marcha"
cat "$area/json" > "$root/installations/preview/install.json"
python3 -c '
import fcntl, sys, time
with open(sys.argv[1], "a") as lock:
    fcntl.flock(lock, fcntl.LOCK_EX)
    open(sys.argv[2], "w").close()
    time.sleep(3)
    open(sys.argv[3], "w").close()
' "$root/installations/.preview.lock" "$area/busy" "$area/free" &
tries=0
while [ ! -e "$area/busy" ]; do tries=$((tries + 1)); [ "$tries" -lt 100 ] || die "no se pudo ocupar el turno"; sleep 0.1; done
nein update > /dev/null
[ -e "$area/free" ] || die "instaló sin esperar su turno"
grep -q "\"$version\"" "$root/installations/preview/install.json" || die "tras esperar no ha instalado"

step "volver atrás y desinstalar"
nein restore | grep -q "$older" || die "no vuelve a la anterior"
echo hola > "$root/preview/mio"
nein uninstall > /dev/null
[ ! -e "$area/home/.local/bin/nein-blood" ] || die "el enlace sigue ahí"
[ -f "$root/preview/mio" ] || die "desinstalar se ha llevado los datos"
printf '[CHECK] ++ INSTALLER :: version: %s | package: %s\n' "$version" "$package"
