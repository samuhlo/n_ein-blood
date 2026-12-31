// [DATA] MEDIDAS -> Las de docs/investigacion/2026-12-31-medidas-del-port.md: mediana de 10 aperturas en un Apple M4.

export type Measure = {
	id: string;
	tab: string;
	what: string;
	/** Lo que se estampa en el margen, y su frase. */
	stamp: string;
	claim: string;
	unit: "ms" | "MB";
	blood: number;
	bun: number;
	nein: number;
};

export const measures: readonly [Measure, ...Measure[]] = [
	{ id: "abrir", tab: "Abrir", what: "de lanzarlo a poder escribir", stamp: "22×", claim: "antes que n_ein. Se puede escribir a los 5 milisegundos.", unit: "ms", blood: 4.8, bun: 37, nein: 107.3 },
	{ id: "tecla", tab: "Tecla", what: "de pulsar a verla pintada", stamp: "0,2 ms", claim: "por tecla, frente a 11,5 en n_ein.", unit: "ms", blood: 0.2, bun: 0.1, nein: 11.5 },
	{ id: "memoria", tab: "Memoria", what: "con la sesión recién abierta", stamp: "40×", claim: "menos memoria que n_ein con la sesión recién abierta.", unit: "MB", blood: 7, bun: 25, nein: 278 },
	{ id: "encargo", tab: "Encargo", what: "un encargo con una orden de bash", stamp: "4,6×", claim: "menos espera propia. Con un modelo de verdad no se nota: un turno dura segundos.", unit: "ms", blood: 15.1, bun: 7.4, nein: 70.2 },
];

export const figure = (n: number, unit: Measure["unit"]): string =>
	`${n.toLocaleString("es-ES", { minimumFractionDigits: unit === "ms" ? 1 : 0 })} ${unit}`;
