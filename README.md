# n_ein-blood

Port de investigación de [n_ein](https://github.com/samuhlo/n_ein) a [Blood](https://blood-lang.org/), con motor y herramientas propias: sin Pi, sin Claude Code, sin Node y sin Bun. Quiere responder si así se nota de verdad más rápido.

Estado: solo está la base. El port va por tareas en [docs/work](docs/work/).

```sh
./scripts/check.sh        # tipos, lint, pruebas y dist/nein
./scripts/blood guide     # el compilador fijado en toolchain.lock
```

El compilador se descarga en `.toolchain/`, con su suma comprobada. La caché de compilación vive en `~/.cache/n_ein-blood`: Blood no admite tenerla dentro del checkout.

El [estudio previo](docs/investigacion/2026-12-31-n-ein-en-blood.md) recoge medidas, riesgos y motivos.
