# n_ein entero en Blood, sin Pi ni Claude Code

Fecha: 31 de diciembre de 2026. Pregunta de Samu: investigar [Blood](https://blood-lang.org/) y estudiar un proyecto paralelo de prueba que porte todo n_ein (launcher, instalador, TUI) con motor y herramientas propias, sin Pi ni Claude Code, para ver si saldría algo «realmente rapidísimo».

Estado: investigación con dos programas mínimos compilados y medidos. No hay nada decidido ni construido. «Observado» es lo ejecutado o contado en esta máquina (Apple M4, macOS 26.3); el resto lleva su fuente.

## Respuesta corta

- **Como laboratorio, sí.** Blood trae casi todas las piezas de un agente de terminal y sus binarios arrancan en milisegundos con muy poca memoria.
- **Los encargos no acabarían antes de forma apreciable.** n_ein añade unos 9 ms entre una herramienta y el turno siguiente; el turno mediano del modelo dura 6,9 s. Lo que mejoraría es abrir, el consumo y el tamaño.
- **El obstáculo mayor es el acceso a Claude**, no el lenguaje: sin Claude Code, la vía que documenta Anthropic es la API de pago. ChatGPT sí permite usar el plan desde un motor propio.
- **No como sustituto de n_ein hoy.** Blood se declara «early pre-alpha», sin compatibilidad antes de la 1.0.
- **Recomendación:** repositorio aparte y un corte vertical pequeño, con criterios para seguir o parar.

## Qué es Blood

- Lenguaje compilado a código nativo y WebAssembly, sin recolector de basura, con comprobación de propiedad y efectos declarados: cada función dice qué servicios usa (`needs`) y los tests los sustituyen ([README](https://github.com/anomalyco/blood)).
- Licencia MIT, de Anomaly. La API de GitHub da el repositorio por creado el 12 de diciembre; la primera versión pública es la 0.0.19, del 22, y la 0.0.28 es del 30.
- Plataformas: macOS 15+ en Apple Silicon y Linux x86-64 y arm64. Windows es experimental ([README](https://github.com/anomalyco/blood#get-started)).

### Riesgos

- **Cambia muy rápido.** Entre la 0.0.27 y la 0.0.28, publicadas el mismo día, cambiaron 332 archivos (observado con `git diff --shortstat`). La guía de migración de la 0.0.27 ocupa 40 KB.
- **La seguridad de memoria tiene huecos conocidos:** el comprobador «still accepts some unsafe programs» ([SECURITY.md](https://github.com/anomalyco/blood/blob/HEAD/.github/SECURITY.md)).
- **TLS y criptografía sin auditar.** Existe `tls.awslc`, que enlaza AWS-LC, pero el aviso de la 0.0.28 incluye también esos enlaces. Es TLS 1.3 solamente.
- **Fallos abiertos:** 2.153 con la etiqueta `bug` (API de GitHub, 31 de diciembre).
- **Documentación desfasada en detalles.** Observado: el ejemplo de `pkg/tui` no compila tal cual; faltan `terminal` y `ui.tokens` en `deps`.

### Sus cifras de velocidad

La portada anuncia 2,37× sobre ripgrep o 15× sobre jq. El [repositorio de benchmarks](https://github.com/anomalyco/blood-benchmarks) es más prudente: resultados de la 0.0.17 en una máquina compartida, etiquetados «exploratory», 564 de 887 filas marcadas como ruidosas y una sola suite principal de seis calificada. Frente a clang en cinco núcleos de cálculo sale 0,98×. Lectura: velocidad de la liga de C y Rust, no por encima. No repetí esos benchmarks.

## Qué se podría ganar

### Dónde se va el tiempo hoy

Observado en 88 sesiones guardadas en `~/.n_ein`, con las duraciones que registra Pi:

| Qué | Tiempo |
|---|---|
| Modelo, 5.116 turnos | 16,0 h; mediana 6,9 s |
| `bash`, 4.562 llamadas | 9,8 h; mediana 129 ms |
| `read`, `edit`, `write`, `grep`, `find` y `ls`, unas 1.530 llamadas | unos 0,1 min |
| Entre un resultado de herramienta y el turno siguiente, sin contar el modelo | 48 s en 4.611 turnos; mediana de 9 ms o menos |

- El tiempo de `bash` es sobre todo el de los programas que lanza (tests, builds), que no cambia con el lenguaje del agente.
- Un motor de coste cero ahorraría del orden del 0,1 % del tiempo de modelo.
- Límite: el puente de Claude pasa por Claude Code, y lo que tarde por dentro cuenta aquí como modelo. Hablar directo con la API podría recortar algo; no está medido.
- Para acabar antes un encargo pesan más los turnos, el contexto, la caché del prompt y lanzar a la vez lo independiente. Todo eso se puede hacer en TypeScript.

### Arranque, memoria y tamaño

Observado con Blood 0.0.28 en `--release` y Bun 1.5.0, en una pseudo-terminal; 20 ejecuciones (8 en HTTPS), sin alternar el orden.

| Qué | Mediana | Memoria | Tamaño |
|---|---|---|---|
| Hola mundo, Blood | 7,4 ms | 1,4 MB | 119 KB |
| Hola mundo, `bun archivo.ts` | 47,7 ms | 23,3 MB | sin binario |
| TUI mínima con un botón, Blood, hasta pintar | 7,8 ms | 2,7 MB | 967 KB |
| Petición HTTPS, Blood con AWS-LC | 243 ms | 19,0 MB | 3,2 MB |
| La misma petición con `fetch`, Bun | 154 ms | 21,6 MB | sin binario |

- n_ein hoy: 149 ms hasta el menú del launcher ([cierre del 30 de diciembre](https://github.com/samuhlo/n_ein)) y 534 ms en `nein tui` hasta tener Pi listo, aunque pinta a los 70 ms ([lanzadores](https://github.com/samuhlo/n_ein)).
- La TUI mínima no es comparable con `nein tui`: no lee proyecto, sesiones ni skills. Marca el suelo, no lo que saldría.
- En HTTPS Blood fue más lento. Es una petición suelta, con red de por medio y sin buscar la causa.
- `~/.n_ein/runtimes` ocupa 1,3 GB. Sin Node, Bun, Pi ni Claude Code, casi todo desaparecería.
- El ciclo de trabajo es bueno: `check` del hola mundo en 0,15 s y build optimizado de la TUI en 2,4 s.

## Acceso a los modelos

- **Claude.** Anthropic reserva el acceso por suscripción para Claude Code y sus aplicaciones propias, y pide clave de API a quien construye otras herramientas ([Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)). Un motor propio usaría la API.
- **Lo que costaría.** Los tokens de Claude de n_ein del 14 al 30 de diciembre, a los precios del catálogo de Pi 1.11.0, suman unos 540 dólares: Opus 5.6, 290; Fable 5.2, 220; Opus 5.5, 30. Estimación: un motor con otra caché u otro contexto daría otra cifra.
- **ChatGPT.** Un motor propio sí puede gastar el plan: OpenAI lo ofrece a aplicaciones de código abierto o que corren en local con [Sign in with ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source). El cliente se registra en el primer inicio de sesión, sin secreto, y usa la Responses API pública. Está en preview y [limita](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations) algunas opciones: `store: false`, `stream: true` y el historial completo en cada petición HTTP.
- **Claude con suscripción.** Queda una vía: que el motor lance el Claude Code oficial, con la sesión iniciada en él. Rompe «sin Claude Code» solo para Claude, y el bucle y su velocidad serían los de Claude Code.
- **Pruebas.** Un servidor local que imite la API basta para casi todo el desarrollo, sin gastar.

## Qué habría que construir

n_ein tiene unas 28.000 líneas de producto entre TypeScript y Go, con los tests de Go dentro de la cuenta. A eso se suma lo que hoy ponen Pi y Claude Code.

| Pieza | Qué da Blood | Qué falta |
|---|---|---|
| Launcher | `tui`, `terminal`, `git` (solo lectura) | Portar pantallas y estado |
| Instalador | Un binario sin runtimes; `http`, `tar`, hashes | Actualizar y volver atrás |
| Interfaz de sesión | `tui`, `md`, `syntax`, `diff` | Port de la interfaz; `pkg/tui` tiene sus propios componentes |
| Proveedores | `http` con SSE, `tls.awslc`, JSON derivado | Formatos de Anthropic y OpenAI, reintentos, caché del prompt, OAuth |
| Bucle del agente | Concurrencia estructurada y cancelación | Turnos, cola de mensajes, compactación, sesiones |
| Herramientas | `walk`, `regex`, `diff`, `pty` | `read`, `edit`, `write`, `bash`, búsqueda, trabajos largos |
| Permisos | Nada específico | Diseño propio, con pruebas de seguridad |
| Skills y flujo | Son Markdown: se reutilizan | Cargarlas y elegirlas |
| Extensiones | No hay plugins de TypeScript | Compilarlas dentro, o MCP como proceso aparte |
| CodeGraph | `mcp.client`, `mcp.process` | Conectarlo como servidor externo |
| Revisor | `bsqlite`, `tui` | Port completo; lo último |

Salvo `tui`, `terminal`, `http` y `tls.awslc`, que compilé en programas mínimos, la columna de Blood sale de los README de sus paquetes. El streaming SSE tampoco está probado.

Los modelos conocen poco un lenguaje de tres semanas. Blood lo compensa en parte con su skill para agentes, `blood guide` y errores precisos; en esta prueba bastaron para corregir los manifiestos.

## Propuesta

Repositorio propio, fuera de n_ein, con el compilador fijado a una versión y subidas deliberadas. n_ein sigue igual y no depende de él.

| Fase | Entrega | Se sigue si |
|---|---|---|
| 0 · Corte vertical | TUI con editor y respuesta en streaming, un proveedor, `read`, `edit` y `bash`, contra un servidor local simulado | Termina un encargo de prueba, cancela sin dejar procesos y no se cae |
| 1 · Comparación | El mismo encargo y el mismo modelo en n_ein y en el prototipo | La diferencia se nota al usarlo, no solo en la tabla |
| 2 · Motor diario | Sesiones, compactación, permisos, skills, MCP | Aguanta encargos reales y dos subidas de Blood sin rehacer partes |
| 3 · Producto | Launcher, instalador, relevo y revisor | Samu quiere mantenerlo |

- **Medidas de la fase 1:** arranque hasta poder escribir, memoria tras una sesión larga, latencia de tecla, tiempo hasta el primer token y tiempo total del encargo.
- **Control necesario:** un cliente mínimo en Bun que hable directo con la misma API. Sin él no se sabría si la mejora viene de Blood o de quitar capas.
- **Parar** si una subida obliga a reescribir partes grandes, si aparecen corrupciones de memoria o si el control en Bun da casi la misma sensación.

### Tiempo

Estimación, sin una prueba comparable detrás: la fase 0, alrededor de una hora de trabajo del agente. El port completo, entre varias horas y un par de jornadas del agente, sobre todo en compilar, probar y corregir. Aparte va el uso real de Samu en las fases 1 y 2, que se mide en días de calendario.

## Respuestas de Samu, 31 de diciembre

- Repositorio aparte, no en n_ein: «Va ser un port, como un proyecto de investigacion y ver que tal va».
- Modelos: «chatgpt suscripcion / claude suscripcion».

## Decidido después

- Al principio, solo ChatGPT con su plan. Claude se decide tras medir.
- La primera entrega es el port completo: «Quiero que dejes en la primera entrega todo funcional, como esta ahora en nein». Las fases de la propuesta quedan como orden interno.
- Repositorio `n_ein-blood`, con el compilador dentro del proyecto.

## Cómo se midió

Compilador 0.0.28 para macOS arm64 descargado de GitHub Releases, con su SHA-256 comprobado, en una carpeta temporal y con la escritura limitada por `sandbox-exec`. No se instaló en el sistema. Los scripts eran temporales y no se conservan en el repositorio.
