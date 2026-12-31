---
title: Arquitectura
description: Cómo viaja un encargo por el programa y qué reglas lo sostienen.
---

Es un programa con su propio motor. Solo arranca otro, el ejecutable de Claude Code, si [lo activas](/n_ein-blood/usar/modelos/#claude-code-opcional). Lo que en n_ein son extensiones de Pi, un lanzador en Go y un revisor en TypeScript, aquí son módulos compilados juntos.

## Un encargo, de punta a punta

```text
main.blood          pone los servicios: disco, red, reloj, procesos, terminal
  → app/            entiende los argumentos y elige qué abrir
  → ui/  ⇄  engine/ la interfaz pinta; el motor trabaja en su propia tarea
              → model/   manda la conversación a OpenAI y lee la respuesta
              → guard/   cada herramienta pasa por los permisos
              → tools/   lo que se deja pasar, se ejecuta
              → sessions/  cada hecho se añade al archivo de la sesión
```

Entre la interfaz y el motor solo cruzan órdenes y eventos. Por eso el mismo motor sirve a la sesión, a `-p` y a `--demo`, y por eso la interfaz responde aunque el modelo tarde.

## Los servicios se declaran

En Blood, cada función dice qué usa del sistema con `needs`:

```rust
pub fn decide(mode: Mode, call: Call, context: Context) -> Verdict
    needs { std.sys.Fs, std.sys.Process } {
```

Esta puede usar el disco y lanzar procesos; no puede abrir la red, y el compilador lo comprueba. Solo `main.blood` da los servicios de verdad. Las pruebas dan los suyos.

## Reglas que sostienen el resto

- **El modelo no baja a mitad de encargo.** Solo puede subir de clase.
- **Lo dudoso se detiene.** Los permisos no interpretan shell: si no pueden asegurar que una orden solo lee, no la dan por buena.
- **El texto ajeno se limpia** antes de llegar a la terminal. Ni un proyecto ni un modelo pueden darle órdenes.
- **Los datos no viven con el programa.** Actualizar o desinstalar no toca sesiones, credencial ni ajustes.
- **El revisor no toca tu repositorio.** Trabaja en una copia.

## Fuera del programa

- Los textos del agente y las skills van al lado, como archivos.
- Git es obligatorio.
- CodeGraph es opcional. Si está instalado, el agente lo usa para entender el código; si no, trabaja con `grep` y `read`.

## Leer el código

Cada archivo `.blood` empieza explicando qué hace y por qué. El [documento de arquitectura](https://github.com/samuhlo/n_ein-blood/blob/main/docs/arquitectura.md) del repositorio entra en más detalle, y el [estudio previo](https://github.com/samuhlo/n_ein-blood/blob/main/docs/investigacion/2026-12-31-n-ein-en-blood.md) cuenta por qué se intentó.
