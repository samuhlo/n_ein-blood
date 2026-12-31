# Guía de nein-blood

El mismo n_ein, en un solo programa escrito en Blood. Convive con el instalado en `~/.n_ein`: usa otra carpeta (`~/.n_ein-blood`) y otro nombre (`nein-blood`), y ninguno toca al otro.

## Empezar

```sh
curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh
nein-blood --demo               # la interfaz, sin cuenta ni modelo
nein-blood login                # entra con tu cuenta de ChatGPT
nein-blood                      # la portada
```

El instalador admite `--dry-run`, `--version X.Y.Z` y `--channel preview|stable`, detrás de `sh -s --`. Deja el programa en `~/.n_ein-blood/installations/<canal>` y un enlace en `~/.local/bin/nein-blood`. Si esa carpeta no está en tu PATH, te lo dice; en fish se añade con `fish_add_path ~/.local/bin`.

`nein-blood update` instala la última versión publicada y guarda la que había. Si la nueva no arranca, vuelve sola la anterior. La portada pregunta al abrir, sin esperar a la red: cuando hay una versión nueva lo avisa, `u` la instala y vuelve a abrir la portada, y `n` enseña qué trae. En Sistema, `enter` sobre «actualizaciones» pregunta otra vez. `nein-blood restore` vuelve a mano; `nein-blood uninstall` quita el programa y conserva sesiones y ajustes.

Desde un checkout, `./scripts/check.sh` compila `dist/nein` y `./dist/nein setup` instala esa compilación.

El inicio de sesión abre el navegador y guarda una credencial propia en `~/.n_ein-blood/<canal>/auth.json`, que solo lee su dueño. No se copia ninguna de Pi, Codex ni Claude. El consumo va a tu plan de ChatGPT.

## Claude Code opcional (prueba local)

El puente está incluido desde `0.1.0-alpha.2`. Si instalaste desde el launcher, sustituye `./dist/nein` por `nein-blood` en los ejemplos. Es una cuenta más: puedes conectar ChatGPT, Claude o ambas y elegir después cualquier modelo. Blood busca el ejecutable oficial en `~/.local/bin/claude`, `/opt/homebrew/bin/claude` y `/usr/local/bin/claude`, nunca en el `PATH`; para otra ruta, indícala absoluta en `N_EIN_CLAUDE_BIN`. Tiene que estar fuera del proyecto. Blood comprueba el destino de los enlaces, no la firma del ejecutable. Ejecuta las órdenes desde la carpeta del proyecto, no desde tu carpeta personal. No se instala ni se toma la cuenta de otra aplicación. Se ha probado el protocolo de Claude Code 2.1.356 y 2.1.358 con respuestas sintéticas; la cuenta real está pendiente de comprobación. Uso experimental bajo tu responsabilidad. No consta aprobación de Anthropic para distribuir esta integración por suscripción ([condiciones y límites](investigacion/2026-12-31-puente-claude.md)).

```sh
./dist/nein claude login
./dist/nein claude status
./dist/nein tui --model claude/opus --thinking medium
```

También puedes usar «Conectar Claude» en la portada (`a`), que abre la sesión al terminar. Entra con tu plan de Claude, no con Console. El propio Claude Code gestiona el acceso en `~/.n_ein-blood/<canal>/claude/` y, en macOS, en una entrada propia de tu llavero. Para salir usa `./dist/nein claude logout` después de cerrar las sesiones. Blood comprueba el tipo de cuenta al iniciar el proceso. No hereda claves de API ni pasarelas. Comprueba en tu cuenta si tienes habilitado uso extra de pago antes de probar.

Usa `/modelos` para elegir GPT, `claude/opus`, `claude/sonnet`, `claude/haiku` o un identificador como `claude/claude-opus-5-6`. Si falta entrar, los de Claude llevan «login» al lado: al guardar uno se abre el inicio de sesión y después vuelves a la misma conversación. El catálogo de Claude es orientativo: depende del plan y la versión. Al cambiar de proveedor, el historial que sigue en contexto se envía al nuevo proveedor. Para no compartirlo abre otra sesión. El proceso de Claude se abre al usarlo, se reutiliza y se cierra al salir, cambiar de sesión o tras unos cinco minutos sin actividad. GPT sigue funcionando sin Claude instalado.

Para una primera prueba, pide «lee `AGENTS.md` y dime el título, sin cambiar nada». Debes ver la lectura en la interfaz. Después pregunta por ese título sin volver a leer. Si no reconoce la suscripción, comprueba `./dist/nein claude status` en la misma terminal; no pegues su salida completa ni credenciales en el chat. La orden `./dist/nein login` corresponde solo a GPT.

### Revisión cruzada

Activa `export N_EIN_CROSS_REVIEW=1` antes de abrir la sesión solo si aceptas compartir el material de revisión con ambos proveedores. Al lanzar `previewer review` desde una herramienta de la sesión, GPT revisa lo que escribió Claude y Claude Opus revisa lo que escribió GPT, ambos en `high`. El autor es el modelo activo al lanzar la orden. En una terminal aparte se usa el último autor conocido de la rama y, si falta, el principal o la clase ordinaria. Puedes indicar el autor en esa terminal con `N_EIN_AUTHOR_MODEL=claude/opus ./dist/nein previewer review --no-open`.

El ajuste explícito `reviewer` de `models.json` tiene prioridad. Si el primer modelo no llega a responder, la revisión cruzada prueba la otra familia y muestra el motivo del cambio. Sin esa variable no se cambia de proveedor como respaldo. `unset N_EIN_CROSS_REVIEW` desactiva el cruce en las sesiones nuevas.

## Órdenes

| Orden | Qué hace |
|---|---|
| `nein-blood` | La portada: sesión nueva, seguir la última, revisor, sesiones, estado |
| `nein-blood tui` | Una sesión. `--continue` sigue la última; `--session ID`, una concreta |
| `nein-blood -p "encargo"` | Un encargo sin interfaz; `--json` para un guion |
| `nein-blood previewer` | El revisor de la rama: `review`, `open`, `status`, `stop`, `handoff`, `chain` |
| `nein-blood work` | El encargo: `status`, `sessions`, `check`, `publish`, `design`, `open` |
| `nein-blood update` | Instala la última versión publicada; `--dry-run` enseña el plan |
| `nein-blood doctor` | Comprueba la instalación |
| `nein-blood restore` | Vuelve a la versión anterior |
| `nein-blood uninstall` | Quita el programa y conserva tus datos |
| `nein-blood --check` | Prueba que el motor abre, sin modelo |

Las teclas de la sesión son las de `nein tui`: `?` las enseña todas y `alt+k` abre la lista de acciones.

## Dónde está cada cosa

| Ruta | Qué guarda |
|---|---|
| `~/.n_ein-blood/preferences.md` | Tus preferencias. Es otro fichero que el de n_ein: cópialo si quieres las mismas |
| `~/.n_ein-blood/<canal>/sessions/` | Las conversaciones, una por fichero |
| `~/.n_ein-blood/<canal>/models.json` | Modelos por clase y perfiles; se cambian con `/modelos` |
| `~/.n_ein-blood/<canal>/previewer/` | Las revisiones y el registro de las que van en segundo plano |

El canal es `dev` desde un checkout, y `preview` o `stable` instalado.

## En qué se diferencia de n_ein

- **El acento es melocotón (`#ff9160`), no amarillo,** el mismo de la web.
- **ChatGPT por defecto.** El puente local de Claude Code exige un ejecutable externo; no hace falta Pi.
- **Sin extensiones de Pi ni conectores.** Las de n_ein están compiladas dentro; las del usuario no se cargan.
- **CodeGraph es opcional.** Usa el del PATH o el que instala n_ein; sin él, ein trabaja con grep y read.
- **El revisor guarda JSON, no SQLite,** y la selección vuelve a la sesión por un buzón privado en vez de por un socket: funciona también fuera de Herdr.

## Probar sin gastar

`nein-blood mock 4599` levanta un OpenAI de mentira en esta máquina. Con `N_EIN_MOCK_URL=http://127.0.0.1:4599` y `N_EIN_BLOOD_HOME` en una carpeta temporal, `login` y los modelos de ChatGPT van contra él. En este modo el puente rechaza las peticiones a Claude. Un encargo puede llevar su guion: `tool: read {"path":"a.txt"}`, `think:`, `slow:`, `fail:`, `limit:` y `say:`.

## Medir

```sh
python3 bench/medir.py --vueltas 10 blood n_ein bun
```

Los resultados están en [medidas](investigacion/2026-12-31-medidas-del-port.md).
