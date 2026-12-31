---
title: Qué es nein-blood
description: Un agente de programación para la terminal, compilado en un solo programa.
---

nein-blood lee tu proyecto, cambia archivos y ejecuta órdenes para hacer lo que le encargas. Es [n_ein](https://github.com/samuhlo/n_ein) reescrito en [Blood](https://blood-lang.org/), un lenguaje compilado.

n_ein trabaja encima de Pi y de Claude Code. Este proyecto pregunta qué pasa si todo eso es un solo programa nativo, y si se nota. La respuesta corta: [abrir y escribir, sí; acabar antes un encargo, no](/n_ein-blood/entender/medidas/).

## Qué trae

| Pieza | Qué hace |
| :--- | :--- |
| Portada | Estado del proyecto, sesiones, configuración y sistema |
| [Sesión](/n_ein-blood/usar/sesion/) | Donde escribes los encargos y ves cada paso |
| [Permisos](/n_ein-blood/usar/permisos/) | Seis modos para decidir cuánto te pregunta |
| [Modelos](/n_ein-blood/usar/modelos/) | Uno por encargo, elegido según lo que pides |
| [Skills](/n_ein-blood/usar/skills/) | Instrucciones para trabajos concretos; puedes añadir las tuyas |
| [Revisor](/n_ein-blood/usar/revisor/) | Otro modelo revisa tu rama en una copia aislada |

## Para quién es

Para quien quiera probar la idea o leer cómo está hecha. Es una alpha, y la criptografía de Blood no está auditada. Ya funciona con una cuenta de ChatGPT, pero las pruebas automáticas van contra un servidor simulado, y el puente de Claude Code no se ha comprobado con una suscripción real. Para el trabajo diario está n_ein.

Los dos conviven en el mismo ordenador. nein-blood usa otra orden, otra carpeta (`~/.n_ein-blood`) y otra credencial, y ninguno toca al otro.

## Por dónde seguir

1. [Instálalo](/n_ein-blood/empezar/instalar/).
2. Mira la interfaz [sin cuenta](/n_ein-blood/empezar/sin-cuenta/).
3. Entra con ChatGPT y haz tu [primer encargo](/n_ein-blood/empezar/primera-sesion/).
