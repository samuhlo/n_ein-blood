---
title: La sesión
description: Cómo se escribe, se navega y se decide sin soltar el teclado.
---

La pantalla tiene tres partes: la conversación, la entrada de texto y el carril de la derecha con el encargo, los cambios y el estado. <kbd>ctrl</kbd>+<kbd>b</kbd> esconde el carril.

## Escribir

- <kbd>enter</kbd> envía. Con ein trabajando, el mensaje queda en cola.
- <kbd>alt</kbd>+<kbd>enter</kbd> salta de línea.
- `/` ofrece órdenes y skills; `@`, archivos del proyecto.
- <kbd>ctrl</kbd>+<kbd>p</kbd> recupera lo que ya enviaste.

## Leer lo que hizo

Cada herramienta deja una línea: qué hizo, sobre qué y con qué resultado. <kbd>tab</kbd> lleva el foco a los bloques; ahí `j` y `k` se mueven, <kbd>enter</kbd> despliega e `y` copia. <kbd>ctrl</kbd>+<kbd>f</kbd> busca en la conversación.

## Decidir

Cuando algo depende de ti, aparece una pregunta con opciones. Muévete con `j` y `k` y elige con <kbd>enter</kbd>.

## Órdenes de la sesión

| Orden | Qué hace |
| :--- | :--- |
| `/nuevo` | Empieza una conversación nueva |
| `/sesiones` | Abre otra sesión guardada de este proyecto |
| `/modelos` | Cambia el modelo de la sesión y el de cada clase |
| `/permisos` | Cambia el modo de permisos |
| `/compactar` | Resume lo anterior para liberar contexto |
| `/movimiento` | Movimiento completo, calmado o apagado |
| `/todo` | Las tareas del documento de trabajo |
| `/limite 500` | Desde cuántas líneas avisa de que la rama es grande |
| `/nein:nuevo` | Empieza otro encargo en la misma conversación |
| `/nein:procesos` | Procesos en marcha, sus registros y cómo pararlos |
| `/nein:revisor` | La última revisión de esta rama |
| `/salir` | Cierra la sesión |

La lista completa está en la propia sesión: escribe `/` o pulsa <kbd>alt</kbd>+<kbd>k</kbd>. Todas las teclas, en [Teclas](/n_ein-blood/referencia/teclas/).

## Cuando se llena el contexto

El carril enseña cuánto llevas gastado. Al acercarse al límite, la conversación se resume y sigue. Puedes adelantarlo con `/compactar`, y añadir detrás qué quieres que conserve.
