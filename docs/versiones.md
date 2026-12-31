# Versiones

nein-blood lleva su propia numeración, aparte de la de n_ein. Sigue [SemVer](https://semver.org/lang/es/).

| Canal | Versiones | Quién lo recibe |
|---|---|---|
| `preview` | `0.1.0-alpha.1`, `0.2.0-beta.1`… | El enlace de instalación, mientras no haya una estable |
| `stable` | `0.1.0`, `1.0.0`… | Todavía ninguna |

Cada canal guarda sus datos en `~/.n_ein-blood/<canal>`.

## Publicar

Antes de integrar y etiquetar, la revisión independiente de esa rama tiene que haber terminado y sus hallazgos, estar resueltos. Un arreglo delicado se vuelve a revisar. No se etiqueta con una revisión en marcha: lo que encuentre obligaría a sacar otra versión.

`main` tiene siempre lo publicable y se llega por pull request. Una versión es un tag sobre `main`.

```sh
./scripts/version.sh 0.1.0-alpha.2       # la cambia en package.blood, app/args.blood e install.sh
$EDITOR docs/releases/0.1.0-alpha.2.md   # qué cambia para quien la usa
./scripts/check.sh                       # falla si las versiones no coinciden o faltan las notas
```

Con eso integrado en `main`:

```sh
git tag -a v0.1.0-alpha.2 -m "nein-blood 0.1.0-alpha.2"
git push origin v0.1.0-alpha.2
```

El tag pone en marcha [`release.yml`](../.github/workflows/release.yml):

1. Comprueba que el tag es la versión del código y que sale de `main`.
2. En macOS arm64, Linux x86_64 y Linux arm64: pruebas, paquete e instalación completa desde ese paquete.
3. Publica los tres paquetes con su SHA-256 y su atestación de origen.
4. Despliega la web de `main` con el `install.sh` de esa versión: `https://samuhlo.github.io/n_ein-blood/install.sh` lleva dentro la que instala.

El enlace cambia al final: si algo falla antes, sigue instalando la versión anterior. Un tag publicado no se mueve; un error se arregla con otra versión.

## La web

La documentación está en [`docs-site/`](../docs-site) y comparte sitio con el instalador. [`web.yml`](../.github/workflows/web.yml) la publica en cada cambio que llega a `main`, siempre con el `install.sh` de la última versión publicada, y no con el de `main`. Si `main` lleva una versión sin publicar, la web espera y la despliega su release: Pages no sustituye un despliegue por otro del mismo commit. Cada despliegue sustituye el sitio entero: `install.sh` no se puede desplegar aparte.

```sh
./scripts/site.sh v0.1.0-alpha.1   # monta en docs-site/dist lo mismo que se publica
```

## Comprobar un paquete

```sh
shasum -a 256 -c nein-blood-<versión>-<plataforma>.tar.gz.sha256
gh attestation verify nein-blood-<versión>-<plataforma>.tar.gz --repo samuhlo/n_ein-blood
```

La suma demuestra que la descarga llegó entera; la atestación, que el paquete salió de este repositorio. El instalador comprueba la suma, no la atestación.

## Instalar otra versión

```sh
curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh -s -- --version 0.1.0-alpha.1
```

## Probar el instalador en local

```sh
git commit …                  # el paquete lleva los textos del último commit
./scripts/check.sh && ./scripts/package.sh && ./scripts/installer-e2e.sh
```

`installer-e2e.sh` sirve el paquete en `127.0.0.1` y lo instala con `curl | sh` en un hogar temporal. Prueba también el paquete cambiado, el instalador cortado, la actualización, la vuelta atrás y la desinstalación.
