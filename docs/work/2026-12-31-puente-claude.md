# Claude Code opcional en Blood

Estado: activo · Rama: fix/claude-visible · Tests: `./scripts/check.sh`
Autorización: implementación y publicación en GitHub con el puente. Samu hará la actualización y prueba en vivo.
Objetivo: usar Claude Code desde Blood sin copiar credenciales, conservar GPT y cruzar las familias en p_reviewer.
Siguiente: publicar 0.1.0-alpha.5 al acabar la revisión (T20); después, Samu prueba con su cuenta (T5).

## Pedidos

- P1 «conectar nein-blood a la suscripcion de claude code, como con nein, de forma segura» → proceso, sesión, permisos y herramientas. Probar inicio limpio, autenticación oficial sin claves heredadas, streaming, reutilización, cancelación, rechazo de herramientas y cierre. Simular servidor primero y dejar a Samu la prueba real.
- P2 «usarlo junto a la de gpt» → selección, historial, compactación y TUI. Probar GPT solo sin Claude instalado, selección explícita de Claude, continuación y errores sin salto silencioso a otro proveedor.
- P3 «que funcione mejor el previewer» → ruta de autor, revisor y copia aislada. Probar ambas direcciones, indisponibilidad, informe y que la rama no pueda introducir instrucciones ni saltarse los permisos.
- P4 «Monta el plan para conseguirlo y ponte a hacerlo, cuando acabes avisame para probarlo» → este plan, guía y comprobaciones para la prueba local sin publicar.

- P5 «que lo publiques con el puente» y «Asi tambien pruebo el updater del launcher» → GitHub y Pages; comprobar los tres paquetes, la versión ofrecida al launcher y la actualización en seco.

- P6 «que publiques la web de documentacion que hice con otro agente. Para que quede algo como en ein, y actualizar el readme» → `docs-site/`, `web.yml`, README y la página del repositorio. Sonda: la web y `install.sh` responden en Pages.
- P7 «los colores de amarillo a naranja en todo nein-blood» → sesión, portada, revisor, vista web, acceso, README y capturas. Sonda: no queda el amarillo en el programa.
- P8 «en las divisiones de las respuestas cuando marca // 00N no mete ningun color» → `ui/markdown_tests.blood`.
- P9 «no deja, o al menos no veo la opcion, ni puedo elegirlo en modelos ni nada»; «quiero poder digamos hacer login, y luego en modelos elegir lo que quiera» → portada, Sistema, `/modelos`. Sonda: sin variable ni cuenta GPT, la portada ofrece conectar Claude y `/modelos` deja elegir ambos proveedores.

## Decisiones

- Claude es una cuenta más, no un modo. Se busca en las rutas de su instalador y no en el `PATH`, que un proyecto puede alterar; `N_EIN_CLAUDE_BIN` manda si está. El plan se apunta en `claude-plan` al comprobarlo: preguntar a Claude Code en cada apertura la retrasaría.
- El `HOME` del proceso es el de la persona; `CLAUDE_CONFIG_DIR` lo aísla. Con otro `HOME`, macOS no encuentra el llavero y el inicio de sesión se cuelga. Medido con 2.1.358 y un servidor local: ni `~/.claude/CLAUDE.md` ni sus ajustes llegan a la petición.
- El naranja es el melocotón `#ff9160` que Samu eligió para la web. La skill `readme` conserva el amarillo: describe los README de n_ein, no este programa.

- [Investigación y medidas](../investigacion/2026-12-31-puente-claude.md). El proceso oficial es opcional; sin Pi, Bun ni Node. Blood conserva el control de herramientas, historial e interfaz. No leer tokens ni sustituir la suscripción por API.
- Publicar en preview con el puente opcional y el aviso de uso experimental. No consta aprobación de Anthropic. El port en main conserva su T14 independiente.

## Tareas

- [x] T1 · Transporte local — `./scripts/blood test model/claude_tests.blood --timeout 5` (3/3): proceso simulado, reutilización, cancelación y rechazo de API y herramientas no ofrecidas.
- [x] T2 · Sesión — 7/7 pruebas de argumentos, transporte y motor; el binario de desarrollo y Claude Code 2.1.356 devolvieron la lectura sintética por MCP y la respuesta final. Estado de cuenta simulado.
- [x] T3 · Revisión cruzada — `./scripts/blood test review/claude_tests.blood`: rutas por autor y respaldo, lectura en la copia, denegación del original e informe de Claude simulado.
- [x] T4 · Guía y comprobación — `./scripts/check.sh` (83/83 y binario); pseudo-terminal con lectura MCP, respuesta y `/modelos`; tres revisiones sintéticas (ambas direcciones y respaldo).
- [ ] T5 · Prueba real de ambas cuentas y revisión — espera: Samu. Pedidos: P1, P2, P3. Blocked by: T4.

- [x] T6 · Publicar en preview — PR 3 y v0.1.0-alpha.2: tres plataformas, SHA-256, atestaciones, Pages y `update --dry-run` correctos.
- [x] T7 · Aviso y actualización desde la portada — cinco guiones grabados de n_ein en `tests/portada`, `setup/update_tests.blood` y `installer-e2e.sh` en pseudo-terminal con `n` y `u`. Pedidos: P5.
- [x] T8 · Color, rótulos y documentación — `check.sh`, `installer-e2e.sh`, y `check`, `build` y `test` de `docs-site`. Pedidos: P6, P7, P8.
- [x] T9 · Publicar 0.1.0-alpha.3 con la web — PR 4 y etiqueta; SHA-256, atestaciones, páginas de Pages y salto real de la alpha.1 en un hogar temporal.
- [x] T10 · Rutas con `@`: un solo sitio decide qué ruta nombra una herramienta, en el revisor y en los permisos de la sesión — `guard_tests`, `sandbox_tests`, `claude_tests` y sonda del revisor.
- [x] T11 · Proveedor explícito, autor al retomar, imágenes del historial y esfuerzos de Claude — `engine/run_tests`, `model/claude_tests` y cuatro sondas.
- [x] T12 · `u` instala lo anunciado, `enter` no se adelanta al aviso y `update` no retrocede — `front_tests`, `installer-e2e.sh` y dos sondas.
- [x] T14 · Segunda revisión (6 hallazgos sobre 9c80b56) y fuga por el Git de la copia, hallada al corregirlos — `bench_tests`, `sandbox_tests`, `engine/run_tests`, `setup_tests` y las sondas del revisor.
- [x] T16 · Tercera revisión (4 hallazgos sobre ad75fc3, ninguno de seguridad) — `route_tests`, `setup_tests`, `run_tests`, `bench_tests` y sus sondas.
- [x] T17 · Cuarta revisión (2 hallazgos sobre 635f4bf): un cerrojo por canal para instalar, volver y desinstalar, y la ruta del enrutador se conserva — `installer-e2e.sh`, `route_tests` y sus sondas.
- [x] T18 · Quinta revisión (2 hallazgos de pantalla sobre f89df8a, instalación limpia): el motor dice en cada estado qué eligió el enrutador — recorrido completo en `engine/run_tests` y sus sondas.
- [x] T15 · Revisión terminada y sin hallazgos abiertos — instalación, aislamiento y proveedor revisados hasta f89df8a; T18 solo cambia lo que se muestra y cierra los dos últimos.
- [x] T13 · Publicar 0.1.0-alpha.4 — PR 6 y etiqueta; SHA-256, atestaciones, Pages y salto real de la alpha.3 con `u`.
- [x] T19 · Claude visible sin configurar (P9) — `./scripts/check.sh` y recorrido de portada y `/modelos` en terminal
- [x] T21 · Entrar desde `/modelos` y llavero de macOS (P9) — recorrido en terminal con un Claude Code de mentira: guardar, cancelar, entrar y responder
- [x] T22 · Sexta revisión (2 hallazgos leves sobre ae91db3, ninguno de seguridad): se pregunta a Claude Code si hay sesión y solo se pide entrar por lo que se cambia — `ui/route_tests.blood`, `model/claude_tests.blood` y `./scripts/check.sh`
- [ ] T20 · Publicar 0.1.0-alpha.5. Blocked by: revisión.

## Registro

31-12-2026, corrección de P9: «Quiero que me saques la alpha.4 en condiciones […] poder entrar al nein, poner /modelos y poder elegirlo, si falta login, hago el login y poder usarlo». Sale como alpha.5: un tag publicado no se mueve.

31-12-2026: «Soluciona todo lo pendiente […] Saca la nueva alpha y avisame». Aplica los siete hallazgos de p_reviewer sobre 76e0371.

31-12-2026: «no puedes ir sacando versiones, mientras esta el reviewer funcionando». La alpha.4 espera a la revisión; la regla queda en `docs/versiones.md`.

31-12-2026, corrección de P5: «No aparece el aviso del update como en nein, ni le puedo dar a u desde el launcher ni nada». La alpha.1 y la alpha.2 no llevan el aviso: el primer salto a una versión que lo tenga se hace a mano.

31-12-2026: «Si quiero que lo publiques ya, pero ademas que publiques la web de documentacion»; sale sin esperar a p_reviewer.

31-12-2026: «Saca nueva version directamente, actualizo y pruebo en vivo». «Tu publica igual, con normalidad, en github». «No, que lo publiques con el puente». Sustituye el límite inicial de trabajo local.

31-12-2026: T1 bbbf488, T2 ac26259, T3 7bcd9ce. Prueba local con Claude Code 2.1.358 y servidor de bucle local: la sesión ordinaria incluye las instrucciones del proyecto; en la revisión el marcador de CLAUDE.md no llegó al servidor. Mediana de cinco lanzamientos completos con arnés Python y lectura: 414 ms, no comparable al proceso ya abierto. Sin cuenta el CLI señaló cómo entrar. Pendiente T5, sin distribución.

«Me gustaria poder conectar nein-blood a la suscripcion de claude code, como con nein, de forma segura para poder usarlo junto a la de gpt, y asi tambien que funcione mejor el previewer»

«Me gusta, me gusta mucho. Monta el plan para conseguirlo y ponte a hacerlo, cuando acabes avisame para probarlo.»
