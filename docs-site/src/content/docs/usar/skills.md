---
title: Skills
description: Instrucciones para trabajos concretos, y cómo añadir las tuyas.
---

Una skill es un archivo Markdown que explica cómo hacer un tipo de trabajo. El agente ve la lista y lee la que le hace falta. También puedes pedirla:

```text
/skill:diagnose el test de sesiones falla una de cada diez veces
```

## Las que trae

| Skill | Para qué |
| :--- | :--- |
| `intent` | Aclarar contigo lo que está por decidir antes de construir |
| `vision` | Dar forma a una idea vaga, con bocetos |
| `spec` · `tasks` | Dejar escrito un encargo y partirlo en tareas |
| `design` · `prototype` | Diseñar una interfaz entre módulos o probar una idea desechable |
| `canvas` | Comparar variantes visuales y comentarlas |
| `tdd` · `diagnose` | Empezar por la prueba, o encontrar la causa de un fallo |
| `review` · `previewer` | Revisar cambios y aplicar lo que elijas |
| `commit` · `pr` | Ordenar cambios sueltos en commits y describir un PR |
| `research` | Investigar en fuentes primarias y guardar la nota |
| `readme` · `comments` · `logs` | El estilo de n_ein para cada cosa |
| `glossary` · `agent-docs` | El vocabulario del proyecto y lo que leen los agentes |
| `workspace` · `retro` · `tell-again` | Retomar trabajo, sacar conclusiones y volver a explicar algo |

## Añadir una

Crea una carpeta con un `SKILL.md`:

```text
.agents/skills/lanzar/SKILL.md      solo para este proyecto
~/.n_ein-blood/skills/lanzar/SKILL.md   para todos
```

```text
---
name: lanzar
description: Pasos para sacar una versión de esta aplicación. Usar cuando se pida publicar.
---

1. Comprueba que `main` está limpia.
2. Ejecuta `bun run check`.
3. Escribe las notas en `CHANGELOG.md` y pregunta antes de crear el tag.
```

La descripción es lo que el agente lee para decidir si le sirve: di cuándo usarla. Si dos skills se llaman igual, manda la del proyecto; después, la tuya; después, la del programa.

## Instrucciones del proyecto

`AGENTS.md` se lee siempre, sin pedirlo. Si no existe, se lee `CLAUDE.md`. Cuentan el de la carpeta de trabajo y los de las carpetas que la contienen.

Tus preferencias para todos los proyectos van en `~/.n_ein-blood/preferences.md`. Es un archivo distinto del de n_ein: cópialo si quieres las mismas.
