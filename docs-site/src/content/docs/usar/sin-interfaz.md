---
title: Sin interfaz
description: Un encargo desde un guion, con la respuesta por stdout.
---

```sh
nein-blood -p "¿qué hace suma.ts?"
```

Ejecuta el encargo, escribe la respuesta y sale. Los pasos van por stderr, así que puedes encadenar la salida:

```sh
nein-blood -p "resume los cambios de esta rama" 2>/dev/null > resumen.md
```

## Con JSON

```sh
nein-blood -p "¿qué hace suma.ts?" --json
```

```json
{"session":"adbd1c6d-da80-4315-9ecb-19f872d8d4a8","result":"suma.ts exporta una función que suma dos números.","ok":true}
```

El código de salida es 0 si terminó y 1 si falló o se interrumpió.

## Permisos

No hay nadie que conteste. Lo que pediría permiso se detiene y el agente lo cuenta en la respuesta. Para un guion que solo debe leer:

```sh
nein-blood -p "busca usos de getUser" --permission-mode dontAsk
```

## Seguir la conversación

La sesión se guarda como las demás. Ábrela con el identificador que devuelve `--json`:

```sh
nein-blood tui --session adbd1c6d-da80-4315-9ecb-19f872d8d4a8
```
