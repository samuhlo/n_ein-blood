---
title: Diferencias con n_ein
description: Qué cambia si vienes de n_ein.
---

La interfaz, las teclas, los permisos, la forma de trabajar y las skills son las de n_ein. Cambia lo de debajo.

| | nein-blood | n_ein |
| :--- | :--- | :--- |
| Motor | Propio | Pi y Claude Code |
| Modelos | ChatGPT | ChatGPT y Claude |
| Orden | `nein-blood` | `nein` |
| Carpeta | `~/.n_ein-blood` | `~/.n_ein` |
| Extensiones de Pi | Las de n_ein, compiladas dentro | Las de n_ein y las tuyas |
| CodeGraph | Opcional | Incluido |
| Revisiones | Archivos JSON | SQLite |

## Detalles que se notan

- **No avisa de versiones nuevas.** La portada no consulta la red al abrir. `nein-blood update` mira cuando se lo pides.
- **El revisor devuelve la selección a la sesión desde cualquier terminal**, no solo desde Herdr.
- **Las preferencias no se comparten.** Copia `~/.n_ein/preferences.md` a `~/.n_ein-blood/preferences.md` si quieres las mismas.

Puedes tener los dos instalados y abiertos a la vez en el mismo proyecto.
