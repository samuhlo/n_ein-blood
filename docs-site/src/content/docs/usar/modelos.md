---
title: Modelos
description: Uno para cada encargo, según lo que hay en juego.
---

nein-blood usa los modelos de tu plan de ChatGPT. De serie elige uno al leer tu primera petición y lo mantiene durante todo el encargo.

## Las cuatro clases

| Clase | Cuándo | Modelo de serie | Razonamiento |
| :--- | :--- | :--- | :--- |
| Mecánico | Textos, estilo, renombrar; sin lógica nueva | GPT-6 Luna | `high` |
| Ordinario | Lo demás | GPT-6.2 Sol | `medium` |
| Riesgo | Datos, permisos, acceso, contratos o despliegue | GPT-6.2 Sol | `high` |
| Abierto | Propuestas y decisiones de diseño | GPT-6.2 Sol | `high` |

El [revisor](/n_ein-blood/usar/revisor/) usa GPT-6.3 Astra en `high`.

Durante un encargo la clase puede subir, no bajar sola. Cambiar de modelo a medias obliga a releer toda la conversación, y bajar podría dejar un cambio delicado en un modelo menos capaz.

## Elegir tú

Para un encargo, ponlo entre corchetes al principio:

```text
[astra] revisa por qué se pierden sesiones al renovar el token
[mecanico] renombra getUser a findUser
```

Valen los nombres `luna`, `sol`, `sol high` y `astra`, y las cuatro clases.

Para una sesión entera:

```sh
nein-blood tui --model gpt-6.2-sol --thinking high
```

Para cambiar la tabla, usa `/modelos` dentro de la sesión. Se guarda en `~/.n_ein-blood/<canal>/models.json` y admite perfiles con nombre.

## Empezar otro encargo

Escribe «otra cosa:» o «nueva tarea:» delante de la petición, y el modelo se elige de nuevo:

```text
otra cosa: actualiza el README con la opción nueva
```
