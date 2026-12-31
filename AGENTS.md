# n_ein-blood

Port de investigación de n_ein a Blood. Lee el documento abierto de `docs/work/` antes de tocar nada; el [estudio](docs/investigacion/2026-12-31-n-ein-en-blood.md) tiene los motivos y las medidas.

- **Origen:** `/Users/samu/Documents/01_Proyectos/n_ein` es la referencia de comportamiento. Solo se lee: no se modifica desde aquí.
- **Compilador:** siempre `./scripts/blood`, nunca un `blood` global. La versión la fija `toolchain.lock`; subirla es una tarea propia, con `UPGRADE.md` leído.
- **Lenguaje:** Blood es posterior a lo que conocen los modelos. No adivines sintaxis ni firmas. Lee `.toolchain/<versión>/share/skill/SKILL.md` y `references/language.md`; busca con `./scripts/blood guide <tema>`, `./scripts/blood map --sig '<paquete>.*'` y `./scripts/blood pkg search <palabra>`.
- **Paquetes:** `./scripts/blood pkg add <nombre> --dry-run` dice qué permisos piden. Después, `./scripts/blood pkg lock`.
- **Comprobar:** `./scripts/check.sh`.
- **Versiones:** `./scripts/version.sh X.Y.Z` las cambia todas; publicar es un tag sobre `main` y lo pide Samu ([cómo](docs/versiones.md)).
- **Web:** `docs-site/` (`bun run dev`, y `bun run check && bun run build && bun test` antes de cerrar). Un cambio de órdenes, teclas, permisos o variables se cuenta también ahí. [Cómo está hecha](docs-site/README.md).
- **Idioma:** documentación, comentarios y commits en español; identificadores en inglés. Comentarios y logs con el estilo de n_ein.
- **Credenciales:** no se copian de Pi, Codex ni Claude. Este programa hace su propio inicio de sesión.
