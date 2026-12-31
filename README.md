# n_ein-blood

Port de investigación de [n_ein](https://github.com/samuhlo/n_ein) a [Blood](https://blood-lang.org/), con motor y herramientas propias: sin Pi, sin Claude Code, sin Node y sin Bun. Quiere responder si así se nota de verdad más rápido.

Estado: el port está completo contra un servidor simulado. Falta usarlo con una cuenta real de ChatGPT.

```sh
./scripts/check.sh        # tipos, lint, pruebas y dist/nein
./dist/nein --demo        # la interfaz, sin cuenta ni modelo
./dist/nein login         # entra con ChatGPT
./dist/nein               # la portada
```

- [Guía](docs/guia.md): órdenes, instalación y en qué se diferencia de n_ein.
- [Medidas](docs/investigacion/2026-12-31-medidas-del-port.md): frente a n_ein y a un cliente mínimo en Bun.
- [Estudio previo](docs/investigacion/2026-12-31-n-ein-en-blood.md): riesgos y motivos.
- [Encargo](docs/work/): qué está hecho y qué falta.

## Dónde está cada parte

| Carpeta | Qué hay |
|---|---|
| `app/` | Argumentos y cada orden de `nein` |
| `engine/` | El bucle del agente, sesiones, contexto y permisos en marcha |
| `model/` | Inicio de sesión, Responses API, catálogo y enrutador |
| `tools/`, `guard/` | Las herramientas y lo que se les deja hacer |
| `ui/`, `front/` | La sesión y la portada |
| `review/` | El revisor |
| `work/` | Documento de trabajo, comprobaciones y diseños |
| `setup/` | Instalar, volver atrás y doctor |
| `mock/` | El OpenAI de mentira para las pruebas |
| `tests/` | Pantallas grabadas por n_ein: el port tiene que pintar lo mismo |

El compilador se descarga en `.toolchain/`, con su suma comprobada. La caché de compilación vive en `~/.cache/n_ein-blood`: Blood no admite tenerla dentro del checkout.
