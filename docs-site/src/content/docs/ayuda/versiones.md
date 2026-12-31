---
title: Actualizar y desinstalar
description: Cambiar de versión, volver atrás y quitarlo sin perder tus datos.
---

## Actualizar

La portada avisa cuando hay una versión nueva: `u` la instala y vuelve a abrir la portada, y `n` enseña qué trae. Desde la terminal:

```sh
nein-blood update --dry-run   # qué haría
nein-blood update
```

Guarda la versión que tenías. Si la nueva no arranca, vuelve sola la anterior.

El aviso llegó con la `0.1.0-alpha.3`. Desde una anterior, actualiza con la orden.

## Volver atrás

```sh
nein-blood restore
```

Se conservan las tres últimas versiones. Para una concreta:

```sh
curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh -s -- --version 0.1.0-alpha.1
```

## Desinstalar

```sh
nein-blood uninstall
```

Quita el programa y su enlace. Tus sesiones, ajustes y credencial se quedan, y una copia del programa también, por si quieres volver con `restore`. Para borrarlo todo:

```sh
nein-blood logout
nein-blood uninstall
rm -r ~/.n_ein-blood
```

## Canales

| Canal | Qué recibe |
| :--- | :--- |
| `preview` | Las versiones de prueba, como `0.1.0-alpha.1` |
| `stable` | Las definitivas. Todavía no hay ninguna |

Cada canal guarda sus sesiones y ajustes aparte. Los cambios de cada versión están en las [releases](https://github.com/samuhlo/n_ein-blood/releases), y cómo se publica una, en el [repositorio](https://github.com/samuhlo/n_ein-blood/blob/main/docs/versiones.md).
