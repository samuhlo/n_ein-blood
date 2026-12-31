---
title: Seguridad y límites
description: Qué protege, qué no, y qué conviene saber antes de entrar con tu cuenta.
---

:::caution[Antes de entrar con tu cuenta]
Blood se declara «early pre-alpha» y su criptografía y su TLS no están auditados. El token de tu cuenta de ChatGPT viaja por ahí. Ya funciona con una cuenta de ChatGPT, pero las pruebas automáticas van contra un servidor simulado, y el puente de Claude Code no se ha comprobado con una suscripción real.
:::

## Qué sale de tu máquina

- **A OpenAI:** la conversación, con lo que el agente ha leído de tu proyecto. Va a tu plan de ChatGPT.
- **A Anthropic:** lo mismo, solo si activas [Claude Code](/n_ein-blood/usar/modelos/#claude-code-opcional) y eliges uno de sus modelos.
- **A GitHub:** la portada de una versión instalada descarga `install.sh` al abrirse para saber si hay una nueva. No envía nada de tu proyecto. También al instalar, al actualizar y al pedir las novedades.
- Lo que hagan las órdenes que se ejecuten: instalar dependencias, `git push` y demás.

## Tu credencial

La crea su propio inicio de sesión y se guarda en `auth.json`, legible solo por tu usuario. Nunca se escribe en un registro. No está cifrada en disco: quien pueda leer tus archivos puede leerla.

```sh
nein-blood logout             # cierra la sesión
nein-blood logout --olvidar   # borra también el registro de este equipo
```

## Qué protegen los permisos

Los [permisos](/n_ein-blood/usar/permisos/) paran lo que se reconoce como peligroso al leer la orden. No encierran lo que se ejecuta: un script del proyecto puede hacer lo mismo que tú. Las revisiones sí se ejecutan [aisladas](/n_ein-blood/usar/revisor/#dónde-se-ejecuta).

## Los paquetes

Cada paquete publicado lleva su SHA-256, que el instalador comprueba. Lleva también una atestación de que salió de este repositorio; esa la compruebas tú:

```sh
gh attestation verify nein-blood-<versión>-<plataforma>.tar.gz --repo samuhlo/n_ein-blood
```
