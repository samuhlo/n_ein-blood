# Medidas del port, frente a n_ein y a un cliente mínimo

Fecha: 31 de diciembre de 2026. Responde al pedido P4: «ver si conseguiriamos algo realmente rapidisimo». Apple M4, macOS 26.3, Blood 0.0.28 en `--release`, n_ein preview con Pi 1.11.0, Bun 1.5.0.

## Respuesta corta

- **Abrir y escribir sí se nota.** Se puede escribir a los 5 ms, frente a 107 ms de n_ein. Cada tecla tarda menos de 1 ms, frente a 11,5 ms.
- **La memoria baja de 278 MB a 7 MB** con la sesión recién abierta.
- **Los encargos no acaban antes de forma apreciable.** El programa añade unos 15 a 30 ms a un encargo con una herramienta, frente a 70 ms de n_ein. Un turno mediano del modelo dura 6,9 s, según el [estudio](2026-12-31-n-ein-en-blood.md).
- **Bun no es el cuello de botella de n_ein.** El cliente mínimo en Bun escribe a los 37 ms y gasta 25 MB: casi todo lo que separa a n_ein de ahí es lo que carga encima, no el lenguaje.

## Tabla

Mediana de 10 aperturas de cada uno, tras una de calentamiento, en una pseudo-terminal de 120×34 y contra el mismo servidor simulado.

| | nein-blood | n_ein | Bun mínimo |
|---|---:|---:|---:|
| Primer fotograma | 4,5 ms | 92,2 ms | 36,0 ms |
| Se puede escribir | 4,8 ms | 107,3 ms | 37,0 ms |
| Memoria al abrir | 7 MB | 278 MB | 25 MB |
| Tecla, mediana | 0,2 ms | 11,5 ms | 0,1 ms |
| Tecla, percentil 95 | 0,6 ms | 13,2 ms | 0,2 ms |
| Primer texto tras enviar | 3,3 ms | 62,5 ms | 3,1 ms |
| Encargo con una orden de bash | 15,1 ms | 70,2 ms | 7,4 ms |
| Memoria al final | 14 MB | 290 MB | 30 MB |

Entre tandas, el primer texto de nein-blood fue de 3 a 9 ms y el encargo, de 15 a 32 ms.

Con una conversación guardada de 10.000 entradas (5 MB), nein-blood tarda unos 300 ms en abrirla; después una tecla cuesta 0,7 ms y la memoria sube a 71 MB. Es una sola medida, sin comparación con n_ein.

## Tamaño

- El programa pesa 7 MB. Los textos y las skills van al lado.
- No necesita los runtimes de `~/.n_ein` (1,3 GB en el estudio), salvo CodeGraph si se quiere.

## Límites

- El servidor simulado contesta al instante. Con OpenAI manda la red, y ahí no hay nada medido todavía.
- n_ein corre con un hogar temporal, sin el puente de Claude configurado y sin índice de CodeGraph. Lo que tarda en estar listo Pi por detrás no aparece como tal: la interfaz deja escribir antes.
- La latencia va de escribir en la terminal a ver los bytes pintados. No incluye lo que tarde el emulador en dibujarlos.
- El cliente mínimo no tiene interfaz, permisos ni sesiones: marca el suelo de Bun, no un n_ein en Bun.

## Repetirlo

```sh
python3 bench/medir.py --vueltas 10 blood n_ein bun
```

`BENCH_BUN` y `BENCH_N_EIN` dicen dónde están Bun y n_ein si no son los de siempre.
