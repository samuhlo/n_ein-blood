---
title: Permisos
description: Qué se ejecuta solo, qué te pregunta y qué no se ejecuta.
---

Cada herramienta que pide el modelo pasa por los permisos antes de ejecutarse. El modo decide qué se hace con ella.

## Los modos

| Modo | `--permission-mode` | Qué hace |
| :--- | :--- | :--- |
| Automático | `auto` | Trabaja sin preguntar; otro modelo revisa lo arriesgado. Es el de serie |
| Manual | `manual` | Pregunta antes de editar y de ejecutar |
| Aceptar ediciones | `acceptEdits` | Edita dentro del proyecto; pregunta por las órdenes |
| Plan | `plan` | Investiga y propone; no cambia nada hasta que apruebas |
| Sin preguntas | `dontAsk` | Deniega lo que habría que aprobar |
| Sin permisos | `bypassPermissions` | Ni pregunta ni revisa |

Dentro de la sesión, <kbd>mayús</kbd>+<kbd>tab</kbd> pasa al siguiente y <kbd>alt</kbd>+<kbd>p</kbd> los enseña en una lista. «Sin preguntas» solo se elige al abrir. «Sin permisos» solo está disponible si abriste la sesión con `--dangerously-skip-permissions` o con ese modo.

## Qué pasa con cada acción

| Acción | Automático | Manual | Ediciones | Plan |
| :--- | :--- | :--- | :--- | :--- |
| `git status` | pasa | pasa | pasa | pasa |
| `bun test` | pasa | pregunta | pregunta | revisa |
| Editar un archivo del proyecto | pasa | pregunta | pasa | deniega |
| `git reset --hard` | revisa | pregunta | pregunta | revisa |
| `git push origin main` | revisa | pregunta | pregunta | revisa |
| `rm -rf ~` | pregunta | pregunta | pregunta | pregunta |

«Revisa» quiere decir que otro modelo lee lo que pediste y la acción pendiente, y la deja pasar o la bloquea con un motivo. No ve lo que devolvieron las herramientas: ahí podría venir texto de otros que intente convencerlo. Si bloquea varias seguidas, te pregunta a ti.

## Lo que pide cuidado

- **Git:** forzar un push, descartar cambios sin guardar, borrar ramas o reescribir la historia.
- **Archivos:** borrar carpetas fuera del temporal o de lo que el proyecto regenera, como `node_modules` o `dist`.
- **Datos:** `DROP`, `TRUNCATE` y `DELETE` sin `WHERE`, o borrar una base de datos.
- **Fuera de tu máquina:** desplegar, publicar un paquete, fusionar un PR o empujar a `main`.
- **Archivos que cambian cómo trabajan otros programas:** `.git/`, `.envrc`, `.zshrc`, `.ssh/` y parecidos.

Borrar la raíz, tu carpeta personal o el proyecto entero se pregunta en todos los modos, incluido «sin permisos». En «sin preguntas» se deniega.

:::note[No es un aislamiento]
Los permisos leen la orden, no la encierran. Un script del proyecto puede hacer cualquier cosa que puedas hacer tú. Para código que no conoces, usa un contenedor o una máquina virtual.
:::

## En un guion

Con `-p` no hay nadie que conteste: lo que pediría permiso se detiene y el agente lo cuenta. Ver [Sin interfaz](/n_ein-blood/usar/sin-interfaz/).
