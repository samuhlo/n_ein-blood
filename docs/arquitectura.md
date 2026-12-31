# Arquitectura

Un binario propio. GPT no necesita otro motor; el puente local opcional ejecuta Claude Code como proceso hijo. Lo que en n_ein son extensiones de Pi, un launcher en Go y un revisor en TypeScript, aquí son módulos compilados juntos. Cada fichero `.blood` empieza explicando qué hace y por qué; este documento dice cómo encajan.

## Un encargo, de punta a punta

```text
main.blood          pone los servicios del sistema: disco, red, reloj, procesos, terminal
  → app/            entiende los argumentos y elige qué abrir
  → ui/  ⇄  engine/ la interfaz pinta y recoge teclas; el motor trabaja en su propia tarea
              → model/   Responses API o stream-json y MCP con Claude Code
              → guard/   cada herramienta que pide el modelo pasa por los permisos
              → tools/   lo que se deja pasar, se ejecuta
              → engine/store.blood   cada hecho se añade al fichero de la sesión
```

Entre la interfaz y el motor solo cruzan órdenes y eventos (`engine/types.blood`). Por eso el mismo motor sirve a la sesión, a `nein-blood -p` y a `--demo`.

`model/claude.blood` arranca el proceso fuera del proyecto, con entorno explícito y sin herramientas internas. `model/claude_events.blood` traduce las solicitudes de control MCP a llamadas del mismo bucle que GPT. Solo ofrece las herramientas de esa petición. Blood devuelve el resultado tras aplicar los permisos; si cambia el historial, reconstruye el contexto desde la sesión de Blood. El protocolo de control depende de la versión del ejecutable.

## Reglas que sostienen el resto

- **Los servicios se declaran.** En Blood cada función dice qué usa (`needs`). Solo `main.blood` los da de verdad; las pruebas dan los suyos.
- **El modelo no cambia a mitad de encargo**, salvo para subir de clase: cambiarlo tira la caché del prompt (`model/router.blood`).
- **Lo dudoso se detiene.** La guardia no interpreta shell: si no puede asegurar que una orden solo lee, pregunta (`guard/`).
- **El texto ajeno se limpia** antes de llegar a la terminal: ni un proyecto ni un modelo pueden darle órdenes.
- **Los datos no viven con el programa.** Instalar, actualizar o desinstalar no toca sesiones, credencial ni ajustes (`setup/`).
- **El revisor no toca tu repositorio.** Trabaja en una copia y ejecuta el código de la rama aislado, con `sandbox-exec` en macOS y `bwrap` en Linux (`review/sandbox.blood`).

## Lo que hay en disco

```text
~/.local/bin/nein-blood                → el programa del canal activo
~/.n_ein-blood/
  preferences.md                         tus preferencias
  installations/<canal>/                 programa, textos e install.json con el hash de cada fichero
  installations/<canal>.backups/         las tres versiones anteriores
  <canal>/auth.json                      tu credencial, solo la lee su dueño
  <canal>/sessions/                      conversaciones, una por fichero
  <canal>/models.json                    modelos por clase y perfiles
  <canal>/previewer/                     revisiones
```

## Pruebas

- `tests/` guarda pantallas grabadas por n_ein: el port tiene que pintar lo mismo.
- `mock/` es un servidor local que imita a OpenAI. Ninguna prueba sale a la red ni gasta.
- `scripts/installer-e2e.sh` instala desde el paquete como lo haría quien usa el enlace.

## Fuera del binario

- **Los textos** (`assets/`) van al lado del programa: Blood 0.0.28 no sabe incrustar ficheros.
- **CodeGraph** es opcional y se usa por su CLI.
- **Git** es obligatorio.

Los motivos de cada decisión están en el [encargo del port](work/2026-12-31-port-completo.md) y en el [estudio previo](investigacion/2026-12-31-n-ein-en-blood.md).
