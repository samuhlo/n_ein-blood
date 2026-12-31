---
title: Instalar
description: Un enlace, sin sudo y sin dependencias que mantener.
---

```sh
curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh
```

## Requisitos

| Sistema | Versión |
| :--- | :--- |
| macOS en Apple Silicon | 15 o posterior |
| Linux x86_64 o arm64 | glibc 2.36 o posterior: Ubuntu 24.04, Debian 12, Arch |

Hacen falta `curl`, `tar` y Git. No hay paquete para macOS en Intel ni para Windows.

## Qué hace el instalador

1. Descarga el paquete de tu sistema desde las releases de GitHub.
2. Comprueba su SHA-256. Si no coincide, no extrae nada.
3. Deja el programa en `~/.n_ein-blood/installations/<canal>`.
4. Pone un enlace en `~/.local/bin/nein-blood`.
5. Comprueba que lo instalado está entero y arranca.

Para ver el plan sin instalar nada:

```sh
curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh -s -- --dry-run
```

Detrás de `sh -s --` admite también `--version X.Y.Z` y `--channel preview|stable`.

## Si no encuentra la orden

El instalador avisa si `~/.local/bin` no está en tu PATH. Para añadirla:

```sh
# fish
fish_add_path ~/.local/bin

# zsh
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
```

Abre una terminal nueva y comprueba la instalación:

```sh
nein-blood doctor
```

## Desde el código

```sh
git clone https://github.com/samuhlo/n_ein-blood
cd n_ein-blood
./scripts/check.sh
./dist/nein --demo
```

Pide Clang 16 o posterior. El compilador de Blood se descarga solo, en la versión que fija el proyecto. `./dist/nein setup` instala esa compilación.
