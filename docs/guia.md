# Guía de nein-blood

El mismo n_ein, en un solo programa escrito en Blood. Convive con el instalado en `~/.n_ein`: usa otra carpeta (`~/.n_ein-blood`) y otro nombre (`nein-blood`), y ninguno toca al otro.

## Empezar

```sh
./scripts/check.sh              # tipos, lint, pruebas y dist/nein
./dist/nein --demo              # la interfaz, sin cuenta ni modelo
./dist/nein login               # entra con tu cuenta de ChatGPT
./dist/nein                     # la portada
```

Para tenerlo en el PATH:

```sh
./dist/nein setup --dry-run     # enseña el plan sin tocar nada
./dist/nein setup               # ~/.n_ein-blood/installations/preview y ~/.local/bin/nein-blood
```

`setup` desde un programa más nuevo actualiza y guarda el anterior. Si el nuevo no arranca, vuelve solo. `nein-blood restore` vuelve a mano; `nein-blood uninstall` quita el programa y conserva sesiones y ajustes.

El inicio de sesión abre el navegador y guarda una credencial propia en `~/.n_ein-blood/<canal>/auth.json`, que solo lee su dueño. No se copia ninguna de Pi, Codex ni Claude. El consumo va a tu plan de ChatGPT.

## Órdenes

| Orden | Qué hace |
|---|---|
| `nein-blood` | La portada: sesión nueva, seguir la última, revisor, sesiones, estado |
| `nein-blood tui` | Una sesión. `--continue` sigue la última; `--session ID`, una concreta |
| `nein-blood -p "encargo"` | Un encargo sin interfaz; `--json` para un guion |
| `nein-blood previewer` | El revisor de la rama: `review`, `open`, `status`, `stop`, `handoff`, `chain` |
| `nein-blood work` | El encargo: `status`, `sessions`, `check`, `publish`, `design`, `open` |
| `nein-blood doctor` | Comprueba la instalación |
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

- **Solo modelos de ChatGPT.** No hay relevo a Claude ni sus modelos. Por eso el revisor es de la misma familia que quien escribe, y lo dice.
- **Sin extensiones de Pi ni conectores.** Las de n_ein están compiladas dentro; las del usuario no se cargan.
- **Sin actualizaciones de GitHub.** No hay versiones publicadas: se actualiza con `setup` desde otra compilación.
- **CodeGraph es opcional.** Usa el del PATH o el que instala n_ein; sin él, ein trabaja con grep y read.
- **El revisor guarda JSON, no SQLite,** y la selección vuelve a la sesión por un buzón privado en vez de por un socket: funciona también fuera de Herdr.

## Probar sin gastar

`nein-blood mock 4599` levanta un OpenAI de mentira en esta máquina. Con `N_EIN_MOCK_URL=http://127.0.0.1:4599` y `N_EIN_BLOOD_HOME` en una carpeta temporal, `login` y todo lo demás van contra él. Un encargo puede llevar su guion: `tool: read {"path":"a.txt"}`, `think:`, `slow:`, `fail:`, `limit:` y `say:`.

## Medir

```sh
python3 bench/medir.py --vueltas 10 blood n_ein bun
```

Los resultados están en [medidas](investigacion/2026-12-31-medidas-del-port.md).
