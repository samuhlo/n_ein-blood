# Port completo de n_ein a Blood

Estado: activo · Rama: feat/port-completo · Tests: `./scripts/check.sh`
Autorización: implementar el port en este repositorio, en local. No incluye publicar, crear el remoto, instalar nada en el sistema ni tocar el repositorio n_ein.
Objetivo: un `nein` propio en Blood que haga lo que hace n_ein hoy (launcher, instalador, interfaz de sesión, motor, herramientas, permisos, skills y revisor), sin Pi ni Claude Code, y saber si se nota más rápido.
Siguiente: T6, la interfaz de sesión.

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

## Tareas

- [x] T0 · Base — `./scripts/check.sh` en verde: compilador fijado, prueba y binario
- [x] T1 · Turno completo — `engine/run_tests.blood`, y `nein -p` contra `nein mock`: 23 ms de punta a punta
- [x] T2 · Herramientas — `tools/*.blood`: cancelar y agotar el plazo matan el grupo de procesos
- [x] T3 · Permisos — `guard/guard_tests.blood`, los 268 casos de n_ein; preguntas y revisión en `engine/run_tests.blood`
- [x] T4 · Entrar con ChatGPT — `model/auth_tests.blood`: entrar, caducar, renovar una vez con dos sesiones, cancelar y salir. Falta con la cuenta real: T14
- [x] T5 · Sesiones — `engine/store.blood` y `engine/run_tests.blood`: guardar, retomar, reintentar, encolar y compactar
- [ ] T6 · Interfaz de sesión — conversación, editor, recibos, preguntas y carril, con el estilo `// NNN`. Pedidos: P1. Blocked by: T3, T5.
- [ ] T7 · Primera medida — la tabla de P4 con lo que haya, y el cliente mínimo en Bun. Pedidos: P4. Blocked by: T6.
- [ ] T8 · Flujo y skills — persona, flujo, instrucciones del proyecto, preferencias y skills. Pedidos: P1. Blocked by: T5.
- [ ] T9 · Encargo y ayudas — documento de trabajo, TODO, procesos largos, contexto recortado, cuota y avisos de commit. Pedidos: P1. Blocked by: T6, T8.
- [ ] T10 · Modelos y CodeGraph — clases, perfiles y su panel; CodeGraph por MCP. Pedidos: P1. Blocked by: T4, T6.
- [ ] T11 · Launcher — portada, vistas, sesiones y órdenes de `nein`. Pedidos: P1. Blocked by: T5, T6.
- [ ] T12 · Revisor — revisión, almacén e interfaz. Pedidos: P1. Blocked by: T9, T10.
- [ ] T13 · Instalador — instalar, actualizar con copia, volver atrás y doctor. Pedidos: P1. Blocked by: T11.
- [ ] T14 · Encargo real y medida final — un encargo con la suscripción de Samu y la tabla de P4 completa. Pedidos: P3, P4. Blocked by: T12, T13. — espera: que Samu inicie sesión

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
