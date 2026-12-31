# Qué hace el puente de Pi y qué necesitaría Blood

31 de diciembre de 2026 · Investigación local, no implementación. Blood `dd89a63`, n_ein `fbf9620`. La [primera investigación](2026-12-31-n-ein-en-blood.md) dejó abierta la vía del ejecutable oficial. La prueba confirma que se puede conservar una interfaz externa y delegar las herramientas sin Pi. No prueba que Anthropic autorice distribuir ese puente con acceso por suscripción.

## Qué hace Pi

- n_ein fija Claude Code 2.1.356 y `pi-claude-bridge` 0.13.4 (`runtime.json:77`). El `claude` del PATH, 2.1.358, no es el que se midió. `bin/n-ein-claude-bridge:10` elimina `ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN` y `ANTHROPIC_BASE_URL` antes de abrir el ejecutable fijado. Eso no descarta todas las [fuentes de autenticación](https://code.claude.com/docs/en/authentication), como proveedores cloud o `apiKeyHelper`.
- En el [plugin](https://github.com/elidickinson/pi-claude-bridge) instalado, `package.json` fija el Agent SDK 0.3.321. `src/index.ts:2490` registra un proveedor de Pi. `:2123` desactiva las herramientas nativas y `:2155` conecta las de Pi mediante [MCP](https://code.claude.com/docs/en/agent-sdk/custom-tools). `:2180` abre la consulta. En `:1045` se explica cómo espera el resultado de Pi y continúa la misma consulta. No equivale a conservar un proceso para toda la conversación: `:1583` cierra la entrada al terminar normalmente. El README, «Session history», explica cómo reanuda o reconstruye el historial; cambiar instrucciones puede invalidar la caché.
- El revisor original carga esa misma extensión dentro de Pi, con herramientas limitadas y controles propios (`previewer/src/runner.ts:53,137,168`). La decisión `docs/decisiones/2026-12-30-otro-modelo-revisa.md` cruza familias según el autor y avisa si vuelve a la misma. Blood, en cambio, elige revisor y reserva de ChatGPT (`review/engine.blood:221,291`). No basta con cambiar el nombre del modelo.

## Prueba local en Apple M4, macOS arm64

Servidor HTTP de prueba en 127.0.0.1, clave ficticia, directorios de usuario y configuración temporales, sin credenciales de las instalaciones. Respuesta SSE inmediata `OK42`, o petición de lectura y después `OK42`. Sin inferencia, OAuth, código del usuario ni cuota real. Python 3.14.6 lanzó los procesos y midió con reloj monotónico hasta `result` de Claude o `agent_end` de Pi, sin esperar al cierre. Medianas de diez procesos por caso tras un ensayo, no arranque en frío del sistema. Los turnos siguientes son tres mensajes adicionales por proceso, sin herramientas solicitadas (30 muestras).

| Ruta | Primer resultado | Siguientes, mismo proceso |
|---|---:|---:|
| Pi 1.11.0 con plugin, sin llamada de herramienta | 366 ms | No medido |
| Pi con plugin, una lectura de Pi | 376 ms | No medido |
| Claude Code solo, sin herramientas | 60 ms | 5,3 ms |
| Claude Code con servidor MCP local, una lectura inicial | 83 ms | 4,6 ms |

- Pi: `-p --mode json`, sin extensiones implícitas ni contexto del proyecto, `-e` con el plugin instalado, `--tools read`, `--model claude-bridge/claude-sonnet-4-6`. El plugin apuntaba directamente al binario fijado, no al envoltorio que elimina la dirección del servidor de prueba. En 10/10 casos llegó `mcp__custom-tools__read` y la segunda petición devolvió el contenido del fichero de prueba.
- Sin Pi ni SDK externo: `claude -p --verbose --input-format stream-json --output-format stream-json --tools '' --strict-mcp-config --no-session-persistence --model claude-sonnet-4-6`. Para MCP, `--mcp-config` con un servidor Python por entrada/salida estándar y `--allowedTools mcp__bloodprobe__read`. Ese servidor solo entrega una constante para `sample.txt`. En 10/10 casos se recibió la constante de vuelta. Se mantuvo abierta la entrada entre mensajes. Véanse [CLI](https://code.claude.com/docs/en/cli-reference), [automatización](https://code.claude.com/docs/en/headless) y [MCP local](https://code.claude.com/docs/en/mcp).
- Memoria: en cinco lanzamientos aparte, la suma mediana de RSS del árbol al recibir la primera petición fue 297 MiB para Pi con plugin y 120 MiB para Claude sin MCP. Con MCP, 148 MiB al primer resultado en la serie de diez. No es memoria exclusiva ni máxima. El servidor de prueba de Python forma parte del árbol MCP, no del de Pi.
- No se midió Blood integrado. El primer ensayo aislado de Claude sin MCP tardó 465 ms. No extrapolar las medianas a una máquina recién arrancada, sesiones largas, caché real ni velocidad del modelo. Los [6,9 s históricos](2026-12-31-n-ein-en-blood.md) no son una comparación entre proveedores. Tampoco se midió calidad de revisión.

## Aislamiento del revisor

Prueba negativa: el servidor MCP rechazó una ruta distinta de `sample.txt` y la segunda petición recibió `DENIED`, no el contenido. Pero un marcador en `CLAUDE.md` del directorio de arranque apareció ya en la **primera petición** pese a `--tools ''` y `--strict-mcp-config`. Con la copia dentro de una subcarpeta y el arranque en la carpeta limpia, el marcador no apareció en ninguna de las cinco peticiones. Esto solo verifica ese caso. `--bare` no sirve como solución para la suscripción: [omite ese login](https://code.claude.com/docs/en/headless).

Propuesta: proceso opcional fuera de la copia y de sus antecesores no fiables, configuración aislada y solo herramientas mediadas por Blood. Validar permisos y rutas en Blood en cada llamada, mantener las pruebas en el aislamiento actual y no dar al modelo acceso al hogar ni al buzón del revisor. Antes de usarlo con código real faltan pruebas de enlaces, hooks, plugins, conectores, cancelación, cuota, sesiones y filtrado de datos. No enviar código a otra familia sin una política elegida por el usuario.

## Suscripción: consumo y autorización no son lo mismo

Consultado el 31 de diciembre de 2026:

- [Soporte de Anthropic, 30 de octubre](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan): con sesión del plan, Agent SDK y `claude -p` consumen límites de la suscripción. Los créditos de API con clave son otra vía. No garantiza coste cero con uso extra habilitado ni idéntico consumo por turno.
- [Condiciones de Claude Code](https://code.claude.com/docs/en/legal-and-compliance) y [guía del SDK](https://code.claude.com/docs/en/agent-sdk/quickstart): distinguen al usuario que inicia sesión en el binario oficial sin modificar del desarrollador que ofrece el login o canaliza solicitudes por la cuenta de sus usuarios. Para ofrecer límites de Claude.ai en otro producto el SDK exige aprobación previa. Ejecutar o preinstalar Claude Code en un producto tiene condiciones comerciales adicionales. El README del plugin no acredita esa aprobación.

Recomendación: no copiar tokens ni publicar un proveedor de suscripción basándose en el éxito técnico. Aclarar con Anthropic el alcance para un cliente local distribuible antes de ofrecerlo. Para uso manual se pueden intercambiar encargos con el Claude Code que abre el usuario. Para automatización distribuida sin esa aprobación, usar autenticación de API independiente si se acepta su facturación. No hay prueba real de cuenta ni de revisión cruzada en esta investigación.
