// [UI] CÓDIGO -> Un acento, blanco y grises: la sintaxis no trae otros colores a la página.

const PEACH = "#ff9160";
const PALE = "#ffd0b5";
const TEXT = "#ece4e0";
const DIM = "#8f8782";

export const codeTheme = {
	name: "nein-blood",
	type: "dark" as const,
	colors: { "editor.background": "#141212", "editor.foreground": TEXT },
	tokenColors: [
		{ scope: ["comment", "punctuation.definition.comment"], settings: { foreground: DIM } },
		{ scope: ["string", "constant.numeric", "constant.language"], settings: { foreground: PALE } },
		{ scope: ["keyword", "storage", "entity.name.function", "support.function", "entity.name.command"], settings: { foreground: PEACH } },
		{ scope: ["punctuation", "keyword.operator"], settings: { foreground: DIM } },
		{ scope: ["variable", "constant.other.option", "support.type.property-name"], settings: { foreground: TEXT } },
	],
};
