---
title: Revisor
description: Otro modelo revisa tu rama y prueba lo que afirma.
---

```sh
nein-blood previewer review
```

Compara la rama actual con su base. Primero ejecuta los tests del proyecto; después un modelo lee los cambios y lanza sondas para comprobar sus sospechas. Al acabar abre la lista de hallazgos.

Solo ve lo que está en commits. Si hay cambios sin guardar, te lo avisa.

## En segundo plano

```sh
nein-blood previewer review --background
nein-blood previewer status
nein-blood previewer open
```

Sigue aunque cierres la sesión. Si vuelves a revisar la misma rama, mira lo nuevo y lo que quedó abierto; `--full` la mira entera.

## Aplicar lo que elijas

Marca los hallazgos que quieres arreglar y pulsa `a`: la selección vuelve a la sesión que pidió la revisión, si sigue abierta, parada y en la misma rama. Si no, escribe en una sesión «aplica la revisión».

## Que revise la otra familia

Si tienes activado [Claude Code](/n_ein-blood/usar/modelos/#claude-code-opcional), `export N_EIN_CROSS_REVIEW=1` hace que GPT revise lo que escribió Claude, y Claude lo que escribió GPT. El material de la revisión puede llegar a los dos proveedores. Un `reviewer` elegido en `models.json` tiene prioridad.

## Dónde se ejecuta

En una copia de tu proyecto, con `sandbox-exec` en macOS o `bwrap` en Linux. El código de la rama no puede leer ni escribir en el original, ni leer las carpetas habituales de credenciales. La red queda abierta, porque hace falta para instalar dependencias.

```sh
nein-blood previewer check
```

Dice qué aislamiento hay en tu máquina. Sin ninguno, la revisión solo lee: no ejecuta tests ni sondas.

## Qué tests ejecuta

Los que declara el proyecto: la línea `Tests:` del documento de trabajo o el script `test` de `package.json`. Si fallan, los repite en la base para saber si los rompió tu rama.
