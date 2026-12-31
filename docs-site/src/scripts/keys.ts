// =============================================================================
// [UI] TECLAS
// Las de la sesión, llevadas a la web: j/k recorren la página, las flechas
// cambian lo que hay a la vista y ? lo cuenta. Quien tenga el foco manda: si un
// componente ya ha usado la tecla, aquí no se hace nada.
// =============================================================================
import { still } from "./halftone";

const SETTLE_MS = 900;

const typing = (el: Element | null): boolean =>
	el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement || (el instanceof HTMLElement && el.isContentEditable);

/** Los puntos donde para j/k: las secciones de la portada o los apartados de una página. */
const stops = (): HTMLElement[] => {
	const home = document.querySelectorAll<HTMLElement>(".home > .hero, .home > section");
	return home.length > 0 ? [...home] : [...document.querySelectorAll<HTMLElement>("h1#_top, .sl-markdown-content :is(h2, h3)[id]")];
};
/** Lo que tapan arriba la cabecera y, en pantallas medianas, el índice de la página. */
const covered = (): number => Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 56;

export function keys(routes: ReadonlyMap<string, string>, help: HTMLDialogElement, search: () => void): void {
	let target = -1;
	let moved = 0;

	const current = (all: readonly HTMLElement[]): number => {
		// Mientras la página aún se desplaza cuenta el destino: así dos pulsaciones seguidas avanzan dos.
		if (performance.now() - moved < SETTLE_MS && target >= 0) return target;
		const edge = covered() + 24;
		return Math.max(0, all.findLastIndex((one) => one.getBoundingClientRect().top <= edge));
	};
	const mark = (all: readonly HTMLElement[], index: number): void => {
		all.forEach((one, i) => one.toggleAttribute("data-here", i === index));
	};
	const move = (by: number): void => {
		const all = stops();
		const to = Math.min(all.length - 1, Math.max(0, current(all) + by));
		const stop = all[to];
		if (!stop) return;
		target = to;
		moved = performance.now();
		const top = to === 0 ? 0 : stop.getBoundingClientRect().top + scrollY - covered();
		scrollTo({ top, behavior: still() ? "auto" : "smooth" });
		// El tabulador sigue desde aquí, no desde donde se quedó.
		if (!stop.hasAttribute("tabindex")) stop.tabIndex = -1;
		stop.focus({ preventScroll: true });
		mark(all, to);
	};
	const aside = (by: number): void => {
		const list = stops()[current(stops())]?.querySelector("[role=tablist]");
		if (list) {
			const all = [...list.querySelectorAll<HTMLButtonElement>("[role=tab]")];
			const at = all.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
			all[(at + by + all.length) % all.length]?.click();
			return;
		}
		document.querySelector<HTMLAnchorElement>(`.pager a[rel=${by > 0 ? "next" : "prev"}]`)?.click();
	};

	// Al moverse de otra forma, la marca ya no dice dónde se está.
	const release = (): void => { target = -1; mark(stops(), -1); };
	addEventListener("wheel", release, { passive: true });
	addEventListener("pointerdown", release);

	help.addEventListener("click", (event) => { if (event.target === help) help.close(); });

	document.addEventListener("keydown", (event) => {
		// AltGr y opción escriben signos en muchos teclados: solo estorban con letras y flechas.
		if (event.defaultPrevented || event.metaKey || event.ctrlKey || (event.altKey && event.key !== "?") || typing(document.activeElement)) return;
		if (help.open) {
			if (event.key === "?" || event.key === "q") { event.preventDefault(); help.close(); return; }
			// Desde la ayuda se puede ir directamente a un sitio; recorrer la página de detrás, no.
			if (!routes.has(event.key.toLowerCase())) return;
		} else if (document.querySelector("dialog[open]")) return;

		const inCode = document.activeElement?.closest("pre");
		const key = event.key.toLowerCase();
		const act: Record<string, () => void> = {
			"?": () => help.showModal(),
			b: search,
			"/": search,
			j: () => move(1),
			k: () => move(-1),
			...(inCode ? {} : { arrowright: () => aside(1), arrowleft: () => aside(-1) }),
		};
		const to = routes.get(key);
		const run = act[key] ?? (to ? (): void => { location.href = to; } : undefined);
		if (!run) return;
		event.preventDefault();
		run();
	});
}
