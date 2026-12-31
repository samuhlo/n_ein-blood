---
title: Variables de entorno
description: Ajustes para casos concretos; ninguna es necesaria.
---

## Uso diario

| Variable | Qué cambia |
| :--- | :--- |
| `N_EIN_BLOOD_HOME` | La carpeta de datos, en vez de `~/.n_ein-blood` |
| `N_EIN_LINK_DIR` | Dónde se pone el enlace de la orden, en vez de `~/.local/bin` |
| `N_EIN_WORK_DOC` | El documento de trabajo que se usa, en vez del de la rama |
| `N_EIN_MOUSE=off` | No captura el ratón: selecciona tu terminal |
| `N_EIN_NO_BROWSER=1` | No abre el navegador; escribe la dirección |
| `N_EIN_CODEGRAPH_BIN` | Dónde está CodeGraph |
| `N_EIN_CLAUDE_BIN` | Ruta absoluta de [Claude Code](/n_ein-blood/usar/modelos/#claude-code-opcional); solo si no está en su sitio habitual |
| `N_EIN_CROSS_REVIEW=1` | El [revisor](/n_ein-blood/usar/revisor/#que-revise-la-otra-familia) es de la otra familia |
| `N_EIN_AUTHOR_MODEL` | El modelo que escribió la rama, para esa revisión |

## Pruebas

| Variable | Qué cambia |
| :--- | :--- |
| `N_EIN_MOCK_URL` | Usa el [servidor simulado](/n_ein-blood/empezar/sin-cuenta/) de esa dirección |
| `N_EIN_BLOOD_BASE_URL` | Origen de los paquetes. Solo admite `http://127.0.0.1:PUERTO` |
| `N_EIN_PREVIEWER_SANDBOX=none` | Apaga el aislamiento del revisor, que deja de ejecutar tests y sondas |
