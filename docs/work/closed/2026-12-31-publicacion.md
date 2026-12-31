# Publicar nein-blood

Estado: cerrado · Rama: feat/publicacion · Tests: `./scripts/check.sh`
Autorización: crear el repositorio público en GitHub, subirlo, publicar una versión y el enlace de instalación. No incluye instalarlo en el ordenador de Samu ni tocar el repositorio n_ein.
Objetivo: que nein-blood sea un proyecto paralelo a n_ein, público, con versiones, que se instala desde un enlace y se abre con `nein-blood`.
Siguiente: nada; el encargo real con ChatGPT sigue en el [port](../2026-12-31-port-completo.md).

## Pedidos

- P1 «Publica el respositorio, subelo» → github.com/samuhlo/n_ein-blood. Sonda: se clona sin credenciales y su CI está en verde.
- P2 «crea el README y la doc» → `README.md`, `docs/`. Sonda: enlaces y órdenes que existen.
- P3 «asi como el control de versiones» → `scripts/version.sh`, tags, releases, notas y `nein-blood update`. Sonda: un tag que no es la versión del código no se publica; actualizar guarda la anterior.
- P4 «poder instalarlo desde un link» → `install.sh` en GitHub Pages. Sonda: el enlace público instala en un hogar vacío; un paquete cambiado, no.
- P5 «totalmente como un proyecto paralelo de nein y que lo pueda arracar al instalar en el ordenador con nein-blood» → la orden `nein-blood`, su hogar y su entorno. Sonda: instalado desde el enlace, `nein-blood` abre la portada y n_ein no cambia.

## Decisiones

- **Empieza en 0.1.0-alpha.1, canal `preview`:** no se ha usado con una cuenta real.
- **Tres paquetes: macOS arm64, Linux x86_64 y Linux arm64.** Linux se compila en Debian 12: el enlazador de Blood pide glibc 2.36 y Ubuntu 22.04 queda fuera.
- **El enlace lleva dentro la versión que instala** y se publica después de la release: nunca apunta a algo que no se puede bajar.
- **`update` baja ese mismo instalador** en vez de tener otro camino: solo hay una forma de instalar que probar.
- **La portada no consulta si hay versión nueva:** abrir no debe esperar a la red.
- **`N_EIN_BLOOD_CHANNEL` sustituye a `N_EIN_CHANNEL`:** abierto desde una sesión de n_ein, nein-blood tomaba el canal del otro programa.

## Tareas

- [x] T1 · Instalar, versionar y actualizar — `check.sh` e `installer-e2e.sh` en macOS arm64 y Linux arm64
- [x] T2 · README y documentación — enlaces y órdenes comprobados
- [x] T3 · Repositorio, CI y primera versión — el enlace público instala en un hogar vacío de macOS arm64 y en Ubuntu 24.04 arm64

## Registro

- 31 de diciembre. Petición: «Publica el respositorio, subelo, crea el README y la doc, asi como el control de versiones y poder instalarlo desde un link. Que sea totalmente como un proyecto paralelo de nein y que lo pueda arracar al instalar en el ordenador con nein-blood»
- Resultado: v0.1.0-alpha.1 publicada con tres paquetes y su atestación; n_ein, intacto. Commits: 9988644 (T1 y T2) y bf6fd6c (plazo de la prueba de pantallas en macOS).
- La prueba de pantallas pasa de 30 s en el macOS de GitHub: tiene su propio plazo en `check.sh`.
- Tras publicar, la CI de `main` falló una vez en Linux arm64: dos copias apartadas en el mismo milisegundo tomaban el mismo nombre. Arreglado en 90bf131; llegará con la siguiente versión.
