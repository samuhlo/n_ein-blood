---
title: Archivos
description: Dónde guarda cada cosa y qué puedes borrar.
---

Todo vive en `~/.n_ein-blood`, salvo el enlace de la orden.

```text
~/.local/bin/nein-blood              el enlace a la versión activa
~/.n_ein-blood/
  preferences.md                     tus preferencias
  skills/                            tus skills
  installations/<canal>/             el programa y sus textos
  installations/<canal>.backups/     las versiones anteriores
  cache/                             cachés de las revisiones
  <canal>/auth.json                  tu credencial
  <canal>/models.json                modelos por clase y perfiles
  <canal>/lang.json                  idioma de la conversación y de los textos
  <canal>/sessions/                  las conversaciones
  <canal>/previewer/                 las revisiones
```

El canal es `preview` o `stable` en una instalación, y `dev` desde un checkout.

## Copiar y borrar

- **Para llevarte tus ajustes a otro equipo:** `preferences.md`, `skills/` y `<canal>/models.json`. Entra de nuevo con `login`; no copies la credencial.
- **Se puede borrar sin perder nada:** `cache/`.
- **Las conversaciones** son archivos sueltos. Borra las que no quieras.

## En tu proyecto

| Ruta | Qué es |
| :--- | :--- |
| `AGENTS.md` | Instrucciones para el agente |
| `.agents/skills/` | Skills del proyecto |
| `docs/work/` | Los encargos largos |
