# La web de nein-blood

Portada y documentación en Astro con Starlight. Se publica en <https://samuhlo.github.io/n_ein-blood/> junto a `install.sh` ([cómo](../docs/versiones.md#la-web)).

```sh
bun install
bun run dev
bun run check && bun run build && bun test   # tipos, compilación, enlaces y datos
```

## Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `src/content/docs/` | Las páginas, en Markdown |
| `src/data/areas.ts` | El orden de las páginas; de ahí salen la barra lateral, el índice y las teclas |
| `src/data/` | Las medidas y la tabla de permisos de la portada |
| `src/components/home/` | Las secciones de la portada |
| `src/scripts/` | El semitono, la gota, los grabados y las teclas |
| `src/styles/theme.css` | Color, letra, sellos y pestañas |

La versión sale de `package.blood`, o de la etiqueta que se publica (`scripts/site.sh`), y el fragmento de Blood, de `guard/permission.blood`. La tabla de permisos está escrita a mano: si cambia `decide`, cambia también `src/data/permissions.ts` y `usar/permisos.md`.

## Decisiones de diseño

- **Un solo acento, el melocotón `#ff9160`:** la sangre de Blood mezclada con el amarillo de n_ein. Ni rojo ni amarillo por separado. Lo eligió Samu, y el programa usa el mismo (`ACCENT` en `ui/paint.blood`).
- **De n_ein:** las palas de la marca, los rótulos `// 001`, las teclas y la sesión. **De Blood:** los sellos, el margen con el título, las barras tramadas y los grabados que se tocan.
- **Los grabados se dibujan con código.** No son imágenes ni copias de los de Blood.
- **Solo tema oscuro**, como la terminal y la web de Blood.
- **Los ejemplos son reales:** el guion de `--demo`, una salida de `-p` contra el servidor simulado y las medidas del informe.
- **Sin movimiento** si el sistema pide reducirlo, y legible sin JavaScript.
