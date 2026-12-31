# Port completo de n_ein a Blood

Estado: activo · Rama: main · Tests: `./scripts/check.sh`
Autorización: implementar el port en este repositorio, en local. No incluye instalar nada en el sistema ni tocar el repositorio n_ein. Publicar y crear el remoto se autorizó después, en [su propio encargo](closed/2026-12-31-publicacion.md).
Objetivo: un `nein` propio en Blood que haga lo que hace n_ein hoy (launcher, instalador, interfaz de sesión, motor, herramientas, permisos, skills y revisor), sin Pi ni Claude Code, y saber si se nota más rápido.
Siguiente: T14, entrar con la cuenta de Samu y hacer un encargo real. Lo demás está hecho.

## Pedidos

- P1 «portemos todo nein ( su launcher, installer, tui ... )» y «todo funcional, como esta ahora en nein» → launcher, instalador, sesión, revisor y órdenes de `nein`. Sonda: cada fila de la tabla de origen tiene su equivalente funcionando, o consta aquí como no hecha y por qué.
- P2 «sin tener pi ni claude code, todo propio y sus propias herramientas» → motor, proveedor, sesiones y herramientas. Sonda: con un PATH sin `pi`, `claude`, `node` ni `bun`, un encargo lee, edita, ejecuta y termina.
- P3 «chatgpt suscripcion»; «Primero solo ChatGPT» → inicio de sesión, renovación y Responses API. Sonda: contra el servidor simulado, entrar, caducar, renovar y cancelar; después, una petición real cuando Samu inicie sesión.
- P4 «ver si conseguiriamos algo realmente rapidisimo» → medidas. Sonda: tabla con n_ein y un cliente mínimo en Bun ante el mismo servidor simulado: arranque hasta poder escribir, memoria, latencia de tecla, primer token y encargo completo.
- P5 «otro repositorio aparte, no en este» → este repositorio. Hecho.

Costuras de prueba: `needs`/`provide` para disco, reloj y red; un servidor local que imita la Responses API; `tui.TestApp` y una pseudo-terminal para las pantallas.

### Origen

Rutas de `/Users/samu/Documents/01_Proyectos/n_ein`. Sus tests, en `tests/`, son la especificación más precisa.

| Pieza | Dónde está |
|---|---|
| Launcher: portada, estado, configuración, sesiones, sistema | `launcher/src`, `tests/launcher` |
| Interfaz de sesión | `session/src` (contrato con el motor en `engine.ts`), `tests/session` |
| Permisos: seis modos y órdenes peligrosas | `pi-package/extensions/{guard,guard-core,permission-core,shell-words,read-commands,remote-core,risk-review}.ts` |
| Preguntas, plan, procesos, recibos, contexto, cuota, commits, TODO, modelos | `pi-package/extensions` |
| Documento de trabajo, evidencia y vista web | `pi-package/workspace`, `pi-package/claude-plugin/hooks/work-core.ts` |
| Persona, flujo y skills | `pi-package/{persona,flow,pi-only}.md`, `pi-package/skills` |
| Instalador | `go/cmd/n-ein-install`, `go/internal` |
| Revisor | `previewer/src`, `tests/reviewer` |
| Uso, explicado | `docs/guia.md` |

## Decisiones

- **Solo ChatGPT al principio.** Anthropic reserva la suscripción para Claude Code; OpenAI ofrece [Sign in with ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source) a aplicaciones locales o de código abierto. Su [preview](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations) obliga a `store: false`, `stream: true` e historial completo por HTTP.
- **Fuera de esta entrega:** el relevo a Claude y sus modelos. El revisor usará ChatGPT, así que por ahora se pierde que otra familia de modelo revise.
- **TLS con `tls.awslc`,** no con el TLS propio de Blood, que no está auditado. El aviso de Blood cubre también ese enlace: el token viaja por ahí y es un riesgo aceptado de la investigación.
- **Un solo binario.** Las extensiones de n_ein pasan a ser módulos compilados. No hay plugins de TypeScript.
- **CodeGraph, como programa externo** por su CLI (`sync` y `explore`), igual que lo usa hoy n_ein en Pi. No hace falta MCP.
- **Datos en `~/.n_ein-blood`,** separados de `~/.n_ein`: las dos versiones pueden convivir.
- **Los textos viajan junto al binario.** Blood 0.0.28 no puede incrustar ficheros: `assets/` se instala al lado de `bin/nein`.
- **Compilador fijado a 0.0.28** en `toolchain.lock`.

- **El enlace instalado se llama `nein-blood`.** `nein` es el de n_ein y los dos conviven.
- **El revisor guarda un JSON por sesión, no SQLite:** evita una dependencia y su volumen es pequeño. Se cambia con un cerrojo y se sustituye de una vez.
- **La selección del revisor vuelve por un buzón de ficheros,** no por un socket: vale fuera de Herdr y por él no viaja texto libre.
- **No portado, por no tener sentido aquí:** el relevo a Claude, los conectores de claude.ai y las extensiones de Pi del usuario. Las actualizaciones desde GitHub llegaron con la [publicación](closed/2026-12-31-publicacion.md).

## Tareas

- [x] T0 · Base — `./scripts/check.sh` en verde: compilador fijado, prueba y binario
- [x] T1 · Turno completo — `engine/run_tests.blood`, y `nein -p` contra `nein mock`: 23 ms de punta a punta
- [x] T2 · Herramientas — `tools/*.blood`: cancelar y agotar el plazo matan el grupo de procesos
- [x] T3 · Permisos — `guard/guard_tests.blood`, los 268 casos de n_ein; preguntas y revisión en `engine/run_tests.blood`
- [x] T4 · Entrar con ChatGPT — `model/auth_tests.blood`: entrar, caducar, renovar una vez con dos sesiones, cancelar y salir. Falta con la cuenta real: T14
- [x] T5 · Sesiones — `engine/store.blood` y `engine/run_tests.blood`: guardar, retomar, reintentar, encolar y compactar
- [x] T6 · Interfaz de sesión — `ui/screens_tests.blood`: los 30 guiones de n_ein pintan lo mismo, celda a celda; y a mano en tmux: preguntas, permisos, cola, interrumpir, cambios, modelos y sesiones
- [x] T7 · Primera medida — `bench/medir.py`, con n_ein y el cliente mínimo en Bun ante el mismo servidor simulado
- [x] T8 · Flujo y skills — `engine/prompt_tests.blood`; persona, flujo y 22 skills viajan en `assets/`
- [x] T9 · Encargo y ayudas — `work/*_tests.blood` y `engine/context_tests.blood`; procesos, TODO, cuota, avisos de Herdr y Moshi, `nein-blood work` y su vista web
- [x] T10 · Modelos y CodeGraph — panel `/modelos` guardando y aplicando en tmux; `codegraph_explore` con un índice de verdad, por su CLI
- [x] T11 · Launcher — `front/front_tests.blood`: 11 guiones de la portada de n_ein; abrir, seguir y elegir sesión en tmux
- [x] T12 · Revisor — `review/*_tests.blood` con los guiones de pantalla de n_ein; y contra el simulado: suite, sonda en head y base, segunda revisión, cola, parar, cadena y entrega a la sesión
- [x] T13 · Instalador — `setup/setup_tests.blood`: instalar, actualizar, versión que no arranca, restaurar y desinstalar
- [ ] T14 · Encargo real — entrar con la suscripción de Samu, un encargo y una revisión de verdad. Pedidos: P3, P4. Blocked by: T12, T13. — espera: que Samu inicie sesión

## Registro

- 31 de diciembre. Petición original: «https://blood-lang.org/ Quiero que investigues este lenguaje de programacion, y me hagas un estudio para montar un proyecto paralelo de prueba/investigacion a nein, donde portemos todo nein ( su launcher, installer, tui ... sin tener pi ni claude code, todo propio y sus propias herramietnas ) y ver si conseguiriamos algo realmente rapidisimo»
- 31 de diciembre. «Quiero crear otro repositorio aparte, no en este. Va ser un port, como un proyecto de investigacion y ver que tal va.» Modelos: «Pues con chatgpt suscripcion / claude suscripcion .»; después eligió «Primero solo ChatGPT».
- 31 de diciembre. Alcance: «Quiero que dejes en la primera entrega todo funcional, como esta ahora en nein». Nombre `n_ein-blood`; «Sí, con Blood dentro del proyecto».
- 31 de diciembre. «Cuando tengas todo creado en la carpeta, abro nein alli y continuo desde la nueva sesion.»
- Sorpresas al probar Blood 0.0.28:
  - El ejemplo de `pkg/tui` necesita además `terminal` y `ui.tokens` en `deps`. Al declarar `terminal` como dependencia directa hay que quitar su `Grant`.
  - Con `http` y `tls.awslc` juntos, `tls` admite un solo `Grant`: basta el que llega por `http`.
  - `http.Client.Host` con `tls.awslc.Sys, tls.awslc.Live` hizo una petición HTTPS real. SSE está sin probar.
  - Blood guarda candados en `/tmp/blood-locks-<uid>`, también con la caché cambiada de sitio.
- 31 de diciembre. «Quiero que hagas el port completo, me voy ir dormir. Continua sin preguntarme nada, hasta que tengas todo acabado. Ve haciendo commits. Al levantarme quiero tenerlo funcional.»
- Sorpresa: Blood solo ve los ficheros `_tests.blood` al probar. Un ayudante de prueba no puede usarse desde un `test` que esté en un fichero normal.
- Sin probar: ninguna petición ha ido a OpenAI. El inicio de sesión y la Responses API siguen su documentación y pasan contra el simulado, que es nuestro.
