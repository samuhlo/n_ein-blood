---
title: Primera sesión
description: Entrar con ChatGPT, hacer un encargo y saber qué ha cambiado.
---

## Entrar

```sh
nein-blood login
```

Se abre el navegador para que des permiso. El consumo va a tu plan de ChatGPT. nein-blood guarda su propia credencial en `~/.n_ein-blood/<canal>/auth.json`, que solo puede leer tu usuario; no copia la de Codex ni la de ningún otro programa.

:::caution[Es una alpha]
El token de tu cuenta pasa por la criptografía de Blood, que no está auditada. Si no quieres correr ese riesgo, [pruébalo sin cuenta](/n_ein-blood/empezar/sin-cuenta/).
:::

## Abrir una sesión

Entra en la carpeta de un proyecto con Git y abre la portada:

```sh
cd mi-proyecto
nein-blood
```

Con `t` empiezas una sesión. `nein-blood tui` la abre sin pasar por la portada.

## Hacer un encargo

Escribe lo que quieres y pulsa <kbd>enter</kbd>:

```text
arregla el ancho de la portada
```

Verás qué lee, qué busca, qué cambia y qué ejecuta. A la derecha, el carril lleva el encargo, los cambios y el contexto gastado.

- <kbd>esc</kbd> interrumpe el turno.
- Si escribes mientras trabaja, el mensaje espera su turno.
- Escribe `@` para nombrar un archivo del proyecto.
- Pulsa `?` con la entrada vacía para ver todas las teclas.

La sesión se abre en modo automático: trabaja sin preguntar y otro modelo revisa lo arriesgado. Si prefieres aprobar cada paso, cambia de modo con <kbd>mayús</kbd>+<kbd>tab</kbd>. Los explica [Permisos](/n_ein-blood/usar/permisos/).

## Seguir otro día

```sh
nein-blood tui --continue
```

Las conversaciones se guardan solas, una por archivo. `/sesiones` abre otra desde dentro.
