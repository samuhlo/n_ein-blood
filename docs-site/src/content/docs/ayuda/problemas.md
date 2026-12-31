---
title: Si algo falla
description: Lo que se puede comprobar y qué significa cada mensaje.
---

Empieza por aquí:

```sh
nein-blood doctor
```

Comprueba que los archivos son los que se instalaron, que el programa arranca y que los ajustes se entienden. Dice también si has entrado y si encuentra CodeGraph.

## Al instalar

| Mensaje | Qué hacer |
| :--- | :--- |
| `NO_PACKAGE` | No hay paquete para tu sistema. Mira los [requisitos](/n_ein-blood/empezar/instalar/#requisitos) |
| `NO_TOOL` | Falta el programa que nombra. Instálalo y repite |
| `NO_DOWNLOAD` | Falló la red o esa versión no existe |
| `BAD_CHECKSUM` | Lo descargado no es lo publicado. No se instaló nada; repite, y si sigue, [avisa](https://github.com/samuhlo/n_ein-blood/issues) |
| `NO_START` | Tu sistema es anterior a lo que pide |

`nein-blood: command not found` quiere decir que `~/.local/bin` no está en tu [PATH](/n_ein-blood/empezar/instalar/#si-no-encuentra-la-orden).

Si dice que `~/.local/bin/nein-blood` ya existe y apunta a otro sitio, hay otro archivo con ese nombre. No lo pisa: muévelo tú y repite.

## Al entrar

- **No se abre el navegador.** Copia la dirección que escribe la terminal.
- **Estás por SSH.** La vuelta llega al puerto 1455 de la máquina remota. Reenvíalo con `ssh -L 1455:127.0.0.1:1455 servidor`.

## En la sesión

- **Se ve descolocada.** Prueba `/movimiento` para calmarla. Comprueba con `nein-blood --demo` si pasa también sin modelo.
- **No puedes seleccionar texto con el ratón.** Arrastra: se copia al soltar. Con `N_EIN_MOUSE=off` lo hace tu terminal.
- **Bloquea algo que sí querías.** Dilo en el mensaje con el nombre de la acción, o cambia a manual con <kbd>mayús</kbd>+<kbd>tab</kbd> y apruébala tú.
- **Un proceso no termina.** `/nein:procesos` lo enseña y lo para.

## Contarlo

Abre un [issue](https://github.com/samuhlo/n_ein-blood/issues) con la salida de `nein-blood --version`, tu sistema y los pasos. Quita antes tu correo de la salida de `doctor`, y no adjuntes `auth.json`.
