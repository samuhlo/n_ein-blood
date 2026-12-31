---
title: Probar sin cuenta
description: La demo y el servidor simulado no gastan ni salen a internet.
---

## La demo

```sh
nein-blood --demo
```

Abre la interfaz de verdad con una sesión guionizada. Sirve para ver cómo se mueve en tu terminal, también por SSH. Escribas lo que escribas, responde lo mismo.

## El servidor simulado

Levanta en tu máquina un OpenAI de mentira. El motor, las herramientas y los permisos sí son los reales, así que **las órdenes del guion se ejecutan**: úsalo en una carpeta de prueba.

En una terminal:

```sh
nein-blood mock 4599
```

En otra, con una carpeta de datos aparte para no mezclar nada con la tuya:

```sh
export N_EIN_MOCK_URL=http://127.0.0.1:4599
export N_EIN_BLOOD_HOME="$(mktemp -d)"
nein-blood login
nein-blood tui
```

El encargo puede llevar su propio guion, una acción por línea:

```text
tool: read {"path":"suma.ts"}
tool: bash {"command":"git status --short"}
say: suma.ts exporta una función que suma dos números.
```

| Línea | Qué simula |
| :--- | :--- |
| `tool:` | El modelo pide una herramienta |
| `think:` | Razonamiento |
| `say:` | La respuesta |
| `slow:` | Una respuesta lenta |
| `fail:` | Un fallo del servidor |
| `limit:` | El límite del plan |
