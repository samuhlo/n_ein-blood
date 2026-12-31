---
title: Medidas
description: Cuánto tarda frente a n_ein y frente a un cliente mínimo.
---

Abrir y escribir se nota. Acabar antes un encargo, no: un turno mediano del modelo dura 6,9 segundos, y ahí el programa pesa muy poco.

| | nein-blood | n_ein | Bun mínimo |
| :--- | ---: | ---: | ---: |
| Primer fotograma | 4,5 ms | 92,2 ms | 36,0 ms |
| Se puede escribir | 4,8 ms | 107,3 ms | 37,0 ms |
| Memoria al abrir | 7 MB | 278 MB | 25 MB |
| Tecla, mediana | 0,2 ms | 11,5 ms | 0,1 ms |
| Tecla, percentil 95 | 0,6 ms | 13,2 ms | 0,2 ms |
| Primer texto tras enviar | 3,3 ms | 62,5 ms | 3,1 ms |
| Encargo con una orden de bash | 15,1 ms | 70,2 ms | 7,4 ms |
| Memoria al final | 14 MB | 290 MB | 30 MB |

Mediana de 10 aperturas tras una de calentamiento, en un Apple M4 con macOS 26.3. Todos hablan con el mismo servidor simulado.

## Qué significa

- **Bun no es lo que frena a n_ein.** El cliente mínimo en Bun escribe a los 37 ms. Casi todo lo que separa a n_ein de ahí es lo que carga encima.
- **El cliente mínimo no es un rival.** No tiene interfaz, permisos ni sesiones: marca el suelo.
- **Una conversación enorme cuesta más.** Con 10.000 entradas guardadas (5 MB), abrirla tarda unos 300 ms y la memoria sube a 71 MB. Es una sola medida.

## Límites

- El servidor simulado contesta al instante. Con OpenAI manda la red, y eso no está medido.
- n_ein se midió sin el puente de Claude y sin índice de CodeGraph.
- La latencia llega hasta los bytes pintados. No incluye lo que tarde tu terminal en dibujarlos.

## Repetirlas

Desde un checkout compilado:

```sh
python3 bench/medir.py --vueltas 10 blood n_ein bun
```

El [informe completo](https://github.com/samuhlo/n_ein-blood/blob/main/docs/investigacion/2026-12-31-medidas-del-port.md) está en el repositorio.
