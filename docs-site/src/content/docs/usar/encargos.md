---
title: Encargos largos
description: Un documento con lo pedido, las tareas y las pruebas, para poder retomarlo.
---

La mayoría de encargos no necesitan nada de esto. Si uno dura varias sesiones, el agente crea un documento en `docs/work/` con lo que pediste, las decisiones y las tareas. Va en Git, junto al código.

El documento activo es el abierto que nombra tu rama. El carril de la sesión enseña sus tareas y las marca según avanza.

```sh
nein-blood work status      # objetivo, tareas y comprobaciones
nein-blood work sessions    # lo que han publicado otras sesiones
nein-blood work open        # la vista en el navegador
```

La vista se sirve solo en tu máquina y se apaga tras dos horas sin uso.

## Guardar una comprobación

```sh
nein-blood work check --criterion T1 -- bun test
```

Ejecuta la orden y apunta el resultado junto a una huella del código. Si después cambias algo, la comprobación aparece como obsoleta: pasó, pero sobre otro código.

## Procesos largos

El agente puede dejar en marcha un servidor o una compilación y seguir trabajando. `/nein:procesos` los enseña y permite pararlos. Se cierran con la sesión.
