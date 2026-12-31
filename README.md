<div align="center">
  <br />
  <h1><code>./N_EIN-BLOOD.sh</code></h1>

**n_ein entero en un solo programa de 7 MB, escrito en Blood: motor, herramientas, interfaz y revisor propios, sin Pi, Node ni Bun. GPT funciona sin Claude Code; el [puente local opcional](docs/guia.md#claude-code-opcional-prueba-local) usa el ejecutable oficial.**
<br /><br />

  <img src="https://img.shields.io/badge/STATUS-ALPHA-FF9160?style=for-the-badge&labelColor=000000" alt="Status" />
  <br/>
  <img src="https://img.shields.io/badge/Blood_0.0.28-0C0011?style=for-the-badge&labelColor=000000" alt="Blood 0.0.28" />
  <img src="https://img.shields.io/badge/ChatGPT-0C0011?style=for-the-badge&labelColor=000000" alt="ChatGPT" />
  <br/>
  <img src="https://img.shields.io/badge/macOS_arm64-0C0011?style=for-the-badge&logo=apple&logoColor=FF9160&labelColor=000000" alt="macOS arm64" />
  <img src="https://img.shields.io/badge/Linux_x86__64_·_arm64-0C0011?style=for-the-badge&logo=linux&logoColor=FF9160&labelColor=000000" alt="Linux x86_64 y arm64" />
  <br/><br/>

**[Documentación](https://samuhlo.github.io/n_ein-blood/)** ·
[Releases](https://github.com/samuhlo/n_ein-blood/releases) ·
[Guía](docs/guia.md) ·
[Arquitectura](docs/arquitectura.md) ·
[Medidas](docs/investigacion/2026-12-31-medidas-del-port.md) ·
[n_ein](https://github.com/samuhlo/n_ein)

  <code style="color:#737373;">// no hace falta tanto //</code>

  <br /><br />
  <img src="docs/assets/portada.png" alt="Portada de nein-blood: marca, proyecto y menú" width="720" />

  <br />
</div>

---

## // 00_ QUICK_START

```bash
curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh
nein-blood --demo     # la interfaz, sin cuenta ni modelo
nein-blood login      # entra con tu plan de ChatGPT
nein-blood            # la portada
```

Paso a paso en la web: [instalar](https://samuhlo.github.io/n_ein-blood/empezar/instalar/), [primera sesión](https://samuhlo.github.io/n_ein-blood/empezar/primera-sesion/) y [si algo falla](https://samuhlo.github.io/n_ein-blood/ayuda/problemas/).

macOS 15 o posterior en Apple Silicon, y Linux x86_64 o arm64 con glibc 2.36 o posterior (Ubuntu 24.04, Debian 12, Arch). Hacen falta curl, tar y Git. El instalador comprueba el SHA-256 antes de extraer nada e instala como usuario, sin sudo, en `~/.n_ein-blood`. Si `~/.local/bin` no está en el PATH, lo dice al terminar.

> _note: `curl -fsSL https://samuhlo.github.io/n_ein-blood/install.sh | sh -s -- --dry-run` enseña el plan sin instalar nada._

---

## // 01_ LA_PREGUNTA

[n_ein](https://github.com/samuhlo/n_ein) trabaja sobre Pi y Claude Code. Este repositorio es un proyecto paralelo que pregunta qué pasa si todo eso es un solo programa nativo, y si se nota. Los dos conviven en el mismo ordenador: otra orden, otra carpeta y otra credencial.

| MEDIANA DE 10 APERTURAS | NEIN-BLOOD | N_EIN |
| :--- | ---: | ---: |
| **Se puede escribir** | 4,8 ms | 107,3 ms |
| **Cada tecla** | 0,2 ms | 11,5 ms |
| **Memoria al abrir** | 7 MB | 278 MB |
| **Encargo con una orden de bash** | 15,1 ms | 70,2 ms |

Medido en un Apple M4 contra un servidor simulado que contesta al instante. Con un modelo de verdad, un turno dura segundos: abrir y escribir se nota; acabar antes el encargo, no. [Método y límites](docs/investigacion/2026-12-31-medidas-del-port.md).

---

## // 02_ ESTADO

Alpha de investigación. Ya funciona con una cuenta de ChatGPT, pero las pruebas automáticas van contra un servidor simulado y **el puente de Claude Code no se ha comprobado con una suscripción real**. Blood se declara «early pre-alpha» y su criptografía no está auditada: el token de tu cuenta viaja por ahí. Para el trabajo diario está [n_ein](https://github.com/samuhlo/n_ein).

---

## // 03_ QUÉ_HACE

<div align="center">
  <img src="docs/assets/sesion.png" alt="Sesión de demostración: el encargo, las herramientas y el carril lateral" width="820" />
</div>

| PIEZA | QUÉ ES |
| :--- | :--- |
| **Portada** | Estado del proyecto, sesiones, configuración y sistema. Avisa de la versión nueva: `u` la instala y `n` enseña qué trae. |
| **Sesión** | La interfaz de `nein tui`, con las mismas teclas y pantallas. |
| **Motor** | Bucle del agente, compactación, sesiones guardadas y modelo por encargo. |
| **Herramientas** | `read`, `write`, `edit`, `ls`, `grep`, `find` y `bash`, con seis modos de permisos. |
| **Skills** | La persona, el flujo y las skills de n_ein. |
| **Claude Code** | Opcional y experimental: sus modelos junto a los de GPT, y revisión cruzada entre los dos. |
| **Revisor** | Revisa la rama en una copia aislada, con tests y sondas. |

Cada pieza está en la [documentación](https://samuhlo.github.io/n_ein-blood/): [permisos](https://samuhlo.github.io/n_ein-blood/usar/permisos/), [modelos](https://samuhlo.github.io/n_ein-blood/usar/modelos/), [skills](https://samuhlo.github.io/n_ein-blood/usar/skills/), [revisor](https://samuhlo.github.io/n_ein-blood/usar/revisor/) y [diferencias con n_ein](https://samuhlo.github.io/n_ein-blood/entender/diferencias/).

---

## // 04_ COMMAND_DECK

```bash
nein-blood                    # portada
nein-blood tui --continue     # sigue la última sesión
nein-blood -p "encargo"       # un encargo sin interfaz; --json para guiones
nein-blood previewer review   # revisa la rama actual
nein-blood work open          # encargo, evidencia y diseños
nein-blood update             # instala la última versión publicada
nein-blood restore            # vuelve a la anterior
nein-blood claude login       # opcional: entra en tu Claude Code local
nein-blood doctor             # comprueba lo instalado
nein-blood uninstall          # quita el programa y conserva tus datos
```

---

## // 05_ BLUEPRINT

```text
app/        argumentos y cada orden
engine/     bucle del agente, sesiones, contexto y permisos en marcha
model/      inicio de sesión, Responses API, catálogo y enrutador
tools/      las herramientas
guard/      lo que se les deja hacer
ui/ front/  la sesión y la portada
review/     el revisor
work/       documento de trabajo, comprobaciones y diseños
setup/      instalar, actualizar, volver atrás y doctor
mock/       el OpenAI de mentira para las pruebas
assets/     persona, flujo, skills y vista web
scripts/    compilador fijado, comprobación, versión y paquete
docs-site/  la web de documentación, en Astro
```

---

## // 06_ DESARROLLO

```bash
git clone https://github.com/samuhlo/n_ein-blood && cd n_ein-blood
./scripts/check.sh            # tipos, estilo, pruebas y dist/nein
./dist/nein --demo
```

Hace falta Clang 16 o posterior. El compilador de Blood se baja solo en `.toolchain/`, en la versión que fija `toolchain.lock` y con su suma comprobada. [Arquitectura](docs/arquitectura.md) explica por dónde pasa cada cosa y [versiones](docs/versiones.md), cómo se publica.

---

## // 07_ LICENCIA

[MIT](LICENSE). El programa enlaza [AWS-LC](licencias/AWS-LC-LICENSE.txt) y código de [Blood](https://github.com/anomalyco/blood); sus avisos viajan en cada paquete, en `licencias/`.

---

<div align="center">
<br />

<code>DESIGNED & CODED BY <a href="https://github.com/samuhlo">samuhlo</a></code>

</div>
