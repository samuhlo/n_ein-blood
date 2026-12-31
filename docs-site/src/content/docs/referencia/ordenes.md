---
title: Órdenes
description: Todo lo que admite nein-blood en la terminal.
---

`nein-blood help` enseña un resumen. Las opciones entre corchetes se pueden omitir.

## Abrir

| Orden | Qué hace |
| :--- | :--- |
| `nein-blood` | La portada |
| `nein-blood tui` | Una sesión nueva |
| `nein-blood tui --continue` | Sigue la última de este proyecto |
| `nein-blood tui --session ID` | Abre una concreta |
| `nein-blood -p "encargo" [--json]` | Un encargo [sin interfaz](/n_ein-blood/usar/sin-interfaz/) |
| `nein-blood --demo` | Una sesión guionizada, sin cuenta |

## Cuenta

| Orden | Qué hace |
| :--- | :--- |
| `nein-blood login` | Entra con ChatGPT |
| `nein-blood logout [--olvidar]` | Sale; con `--olvidar` borra también el registro del equipo |
| `nein-blood claude login` | Entra en el [Claude Code](/n_ein-blood/usar/modelos/#claude-code-opcional) local |
| `nein-blood claude status` · `nein-blood claude logout` | Su estado · sale |

## Trabajo

| Orden | Qué hace |
| :--- | :--- |
| `nein-blood previewer` | Abre la revisión de la rama |
| `nein-blood previewer review` | Revisa. Admite `--base REF`, `--head REF`, `--pr URL`, `--risk TEXTO`, `--full`, `--background`, `--no-open` y `--json` |
| `nein-blood previewer status` | Cómo va la revisión |
| `nein-blood previewer stop` | La para |
| `nein-blood previewer handoff` | Los hallazgos elegidos, para el agente |
| `nein-blood previewer chain --file ARCHIVO` | Revisa una cadena de ramas |
| `nein-blood previewer chains` | Las cadenas revisadas |
| `nein-blood previewer check` | Qué aislamiento hay en esta máquina |
| `nein-blood work [status]` | El encargo de la rama |
| `nein-blood work sessions [--query TEXTO] [--all]` | Lo publicado por las sesiones |
| `nein-blood work check --criterion T1 -- ORDEN` | Ejecuta y guarda una comprobación |
| `nein-blood work design` | Variantes de diseño y sus comentarios |
| `nein-blood work open` | La vista en el navegador |

## Instalación

| Orden | Qué hace |
| :--- | :--- |
| `nein-blood update [--dry-run]` | Instala la última versión publicada |
| `nein-blood restore` | Vuelve a la anterior |
| `nein-blood doctor` | Comprueba lo instalado |
| `nein-blood setup [--dry-run]` | Instala esta copia del programa |
| `nein-blood uninstall` | Quita el programa y conserva tus datos |
| `nein-blood --version` | La versión |

## Para probar

| Orden | Qué hace |
| :--- | :--- |
| `nein-blood --check` | Comprueba que el motor abre, sin modelo |
| `nein-blood mock [PUERTO]` | El [servidor simulado](/n_ein-blood/empezar/sin-cuenta/) |

## Opciones comunes

| Opción | Qué cambia |
| :--- | :--- |
| `--project RUTA` | La carpeta del proyecto |
| `--model ID` | El modelo de la sesión |
| `--thinking NIVEL` | `off`, `minimal`, `low`, `medium`, `high`, `xhigh` o `max`; se ajusta a lo que admita el modelo |
| `--permission-mode MODO` | El [modo de permisos](/n_ein-blood/usar/permisos/) al abrir |
| `--dangerously-skip-permissions` | Abre sin permisos |
| `--no-intro` | La portada sin animación |
| `--view VISTA --once` | Escribe una vista de la portada y sale: `inicio`, `estado`, `configuracion`, `sesiones` o `sistema` |
