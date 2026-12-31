// [UI] PESTAÑAS -> Clic o flechas; quien las usa recibe el índice elegido.

export function tabs(list: Element | null, change: (index: number) => void): void {
	const all = [...(list?.querySelectorAll<HTMLButtonElement>("[role=tab]") ?? [])];
	const pick = (index: number, focus: boolean): void => {
		all.forEach((tab, i) => {
			tab.setAttribute("aria-selected", String(i === index));
			tab.tabIndex = i === index ? 0 : -1;
		});
		if (focus) all[index]?.focus();
		change(index);
	};
	all.forEach((tab, i) => {
		tab.addEventListener("click", () => pick(i, false));
		tab.addEventListener("keydown", (event) => {
			const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
			if (!by) return;
			event.preventDefault();
			pick((i + by + all.length) % all.length, true);
		});
	});
}

/** Enseña el panel `index` de una lista y esconde los demás. */
export const show = (panels: Iterable<HTMLElement>, index: number): void => {
	[...panels].forEach((panel, i) => { panel.hidden = i !== index; });
};
