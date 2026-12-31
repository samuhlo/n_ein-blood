#!/usr/bin/env python3
# =============================================================================
# [CHECK] MEDIR LA SESIÓN
# Abre cada programa en una terminal de verdad, contra el mismo servidor simulado
# (`nein mock`), y mide lo que nota quien lo usa: cuándo se ve algo, cuándo se
# puede escribir, cuánto tarda una tecla, la memoria, el primer texto y un
# encargo con una herramienta.
#   uso: python3 bench/medir.py [--vueltas N] [blood|n_ein|bun]…
# n_ein corre con un hogar temporal y un proveedor que apunta al simulado: no lee
# ni cambia las sesiones, credenciales ni ajustes de quien lo ejecuta.
# =============================================================================
import fcntl, json, os, pty, re, select, shutil, signal, statistics, struct, subprocess, sys, tempfile, termios, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NEIN = os.path.join(ROOT, "dist/nein")
HOME = os.path.expanduser("~")
BUN = os.environ.get("BENCH_BUN") or shutil.which("bun") or ""
OLD = os.environ.get("BENCH_N_EIN") or os.path.join(HOME, ".n_ein/installations/preview/bin/nein")
KEYS = "abcdefghijklmnoprstuvwxyz"


class Term:
    """Un programa en una pseudo-terminal, sin eco: lo que se lee lo ha pintado él."""

    def __init__(self, argv, env, cwd):
        self.seen = b""
        self.start = time.perf_counter()
        self.pid, self.fd = pty.fork()
        if self.pid == 0:
            mode = termios.tcgetattr(0)
            mode[3] &= ~(termios.ECHO | termios.ICANON)
            termios.tcsetattr(0, termios.TCSANOW, mode)
            os.chdir(cwd)
            os.execvpe(argv[0], argv, env)
        fcntl.ioctl(self.fd, termios.TIOCSWINSZ, struct.pack("HHHH", 34, 120, 0, 0))

    def send(self, text):
        os.write(self.fd, text.encode())

    def read(self, wait):
        if not select.select([self.fd], [], [], wait)[0]:
            return b""
        try:
            got = os.read(self.fd, 1 << 16)
        except OSError:
            return b""
        self.seen += got
        # Quien pregunta quién es la terminal espera respuesta.
        if b"\x1b[c" in got:
            self.send("\x1b[?62;c")
        return got

    def until(self, wanted, limit=30.0):
        """Segundos hasta que aparece en pantalla, sin contar los colores."""
        began, mark = time.perf_counter(), len(self.seen)
        while time.perf_counter() - began < limit:
            self.read(0.05)
            if wanted in re.sub(rb"\x1b\[[0-9;?]*[A-Za-z]", b"", self.seen[mark:]):
                return time.perf_counter() - began
        raise TimeoutError(f"no apareció {wanted!r}: {self.seen[-1500:]!r}")

    def drain(self, quiet=0.3):
        while self.read(quiet):
            pass

    def memory(self):
        rows = [line.split() for line in subprocess.run(["ps", "-axo", "pid=,ppid=,rss="], capture_output=True, text=True).stdout.splitlines()]
        family, total = {self.pid}, 0
        for _ in rows:
            more = {int(p) for p, parent, _ in rows if int(parent) in family} - family
            if not more:
                break
            family |= more
        for p, _, rss in rows:
            total += int(rss) if int(p) in family else 0
        return total / 1024

    def close(self):
        try:
            os.killpg(os.getpgid(self.pid), signal.SIGKILL)
        except ProcessLookupError:
            pass
        os.close(self.fd)
        os.waitpid(self.pid, 0)


def measure(argv, env, cwd, first):
    t, out = Term(argv, env, cwd), {}
    # Lo primero que se ve.
    while first not in t.seen:
        t.read(0.002)
        if time.perf_counter() - t.start > 60:
            raise TimeoutError(repr(t.seen[-1500:]))
    out["primer fotograma"] = (time.perf_counter() - t.start) * 1000
    # Se insiste con una letra hasta que el programa la pinta: ya se puede escribir.
    mark, sent = len(t.seen), 0.0
    while b"q" not in re.sub(rb"\x1b\[[0-9;?]*[A-Za-z]", b"", t.seen[mark:]).split("▸".encode())[-1]:
        if time.perf_counter() - sent > 0.02:
            t.send("q")
            sent = time.perf_counter()
        t.read(0.002)
        if time.perf_counter() - t.start > 60:
            raise TimeoutError("no se pudo escribir")
    out["se puede escribir"] = (time.perf_counter() - t.start) * 1000
    t.drain(1.0)
    out["memoria"] = t.memory()
    t.send("\x15")
    t.drain()
    took = []
    for round_ in range(4):
        for key in KEYS:
            began, mark = time.perf_counter(), len(t.seen)
            t.send(key)
            while key.encode() not in re.sub(rb"\x1b\[[0-9;?]*[A-Za-z]", b"", t.seen[mark:]):
                t.read(0.05)
                if time.perf_counter() - began > 5:
                    raise TimeoutError(f"tecla {key}")
            took.append((time.perf_counter() - began) * 1000)
            time.sleep(0.004)
        t.send("\x15")
        t.drain(0.1)
    out["tecla"] = statistics.median(took)
    out["tecla p95"] = sorted(took)[int(len(took) * 0.95)]
    t.send("hola")
    t.drain(0.2)
    t.send("\r")
    out["primer texto"] = t.until(b"has dicho") * 1000
    t.drain(1.0)
    t.send('tool: bash {"command":"echo FIN$((40+2))"}')
    t.drain(0.3)
    t.send("\r")
    out["encargo"] = t.until(b"hecho: FIN42") * 1000
    out["memoria al final"] = t.memory()
    t.close()
    return out


def project(area):
    path = os.path.join(area, "proyecto")
    os.makedirs(path)
    open(os.path.join(path, "a.ts"), "w").write("export const a = 1;\n")
    for args in (["init", "-qb", "main"], ["add", "."], ["-c", "user.email=a@b.c", "-c", "user.name=yo", "commit", "-qm", "base"]):
        subprocess.run(["git", "-C", path, *args], check=True)
    return path


def login(env):
    """Entra en el simulado como lo haría el navegador."""
    out = os.path.join(env["N_EIN_BLOOD_HOME"], "login.txt")
    os.makedirs(env["N_EIN_BLOOD_HOME"], exist_ok=True)
    with open(out, "w") as log:
        p = subprocess.Popen([NEIN, "login"], env=env, stdout=log, stderr=log)
        for _ in range(100):
            time.sleep(0.05)
            found = re.search(r"http\S+", open(out).read())
            if found:
                break
        subprocess.run(["curl", "-sL", "-o", "/dev/null", found.group(0)], check=True)
        if p.wait(20) != 0:
            raise RuntimeError(open(out).read())


def main():
    args, rounds = sys.argv[1:], 5
    if "--vueltas" in args:
        at = args.index("--vueltas")
        rounds = int(args[at + 1])
        del args[at : at + 2]
    which = args or ["blood", "bun", "n_ein"]
    area = os.path.realpath(tempfile.mkdtemp(prefix="nein-bench-"))
    mock = subprocess.Popen([NEIN, "mock"], stdout=subprocess.PIPE, text=True, env={**os.environ, "N_EIN_BLOOD_HOME": area})
    base = mock.stdout.readline().strip()
    clean = {k: v for k, v in os.environ.items() if not k.startswith(("N_EIN", "PI_", "CLAUDE", "HERDR", "NEIN"))}
    clean.update(TERM="xterm-256color", N_EIN_CODEGRAPH_ALLOW_TEMP="0")
    work, runs = project(area), {}
    try:
        for name in which:
            if name == "blood":
                env = {**clean, "N_EIN_BLOOD_HOME": os.path.join(area, "blood"), "N_EIN_MOCK_URL": base, "N_EIN_NO_BROWSER": "1"}
                login(env)
                argv, first = [NEIN, "tui"], b"cu\xc3\xa9ntame"
            elif name == "bun":
                env, argv, first = {**clean, "BENCH_API": base + "/v1"}, [BUN, os.path.join(ROOT, "bench/minimo.ts")], "▸".encode()
            else:
                home = os.path.join(area, "n_ein")
                agent = os.path.join(home, "preview/pi-agent")
                os.makedirs(agent)
                os.symlink(os.path.join(HOME, ".n_ein/runtimes"), os.path.join(home, "runtimes"))
                json.dump({"providers": {"banco": {"baseUrl": base + "/v1", "api": "openai-responses", "apiKey": "banco", "models": [{"id": "gpt-6.2-sol", "reasoning": True, "contextWindow": 272000}]}}}, open(os.path.join(agent, "models.json"), "w"))
                route = {"model": "banco/gpt-6.2-sol", "thinking": "medium"}
                json.dump({"schema": 1, "agents": {slot: route for slot in ("principal", "mecanico", "ordinario", "riesgo", "abierto")}}, open(os.path.join(home, "preview/models.json"), "w"))
                env, argv, first = {**clean, "N_EIN_HOME": home}, [OLD, "tui"], b"cu\xc3\xa9ntame"
            runs[name] = []
            for _ in range(rounds + 1):
                runs[name].append(measure(argv, env, work, first))
            # La primera calienta el disco y las cachés de cada uno.
            runs[name] = runs[name][1:]
    finally:
        mock.kill()
        shutil.rmtree(area, ignore_errors=True)
    rows = list(next(iter(runs.values()))[0])
    print("| | " + " | ".join(runs) + " |\n|---|" + "---:|" * len(runs))
    for row in rows:
        unit = "MB" if row.startswith("memoria") else "ms"
        print(f"| {row} | " + " | ".join(f"{statistics.median(r[row] for r in all_):.{1 if unit == 'ms' else 0}f} {unit}" for all_ in runs.values()) + " |")


main()
