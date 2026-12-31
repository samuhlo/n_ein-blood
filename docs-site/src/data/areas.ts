// [DATA] ÁREAS -> Las leen la barra lateral, la portada y los atajos: el número que se ve es la tecla que funciona.

export type Area = {
	key: string;
	label: string;
	desc: string;
	/** Páginas en orden; la primera es la que abre la tecla. */
	pages: readonly [string, ...string[]];
};

export const areas: readonly Area[] = [
	{
		key: "0",
		label: "Empezar",
		desc: "Qué es, instalarlo y la primera sesión, con cuenta o sin ella.",
		pages: ["empezar/que-es", "empezar/instalar", "empezar/primera-sesion", "empezar/sin-cuenta"],
	},
	{
		key: "1",
		label: "Usar",
		desc: "La sesión, los permisos, los modelos, las skills, el revisor y los guiones.",
		pages: ["usar/sesion", "usar/permisos", "usar/modelos", "usar/skills", "usar/encargos", "usar/revisor", "usar/sin-interfaz"],
	},
	{
		key: "2",
		label: "Entender",
		desc: "Cómo está hecho, cuánto tarda y en qué se aparta de n_ein.",
		pages: ["entender/arquitectura", "entender/medidas", "entender/diferencias", "entender/seguridad"],
	},
	{
		key: "3",
		label: "Referencia",
		desc: "Órdenes, teclas, archivos y variables, para consultar.",
		pages: ["referencia/ordenes", "referencia/teclas", "referencia/archivos", "referencia/variables"],
	},
	{
		key: "4",
		label: "Ayuda",
		desc: "Qué hacer si algo falla, actualizar, volver atrás y desinstalar.",
		pages: ["ayuda/problemas", "ayuda/versiones"],
	},
];
