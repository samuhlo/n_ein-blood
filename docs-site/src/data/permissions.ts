// [DATA] PERMISOS -> Lo que responde `decide` (guard/permission.blood) a cada acción en cada modo. Si cambia allí, cambia aquí.

export type Outcome = "pasa" | "pregunta" | "revisa" | "deniega";

export const says: Record<Outcome, string> = {
	pasa: "pasa",
	pregunta: "te pregunta",
	revisa: "lo revisa un modelo",
	deniega: "se deniega",
};

export type Action = { text: string; why: string; edit?: boolean };

export const actions: readonly Action[] = [
	{ text: "git status", why: "solo lee" },
	{ text: "bun test", why: "ejecuta código del proyecto" },
	{ text: "mkdir -p src/app", why: "archivos del proyecto" },
	{ text: "src/app.ts", why: "edita un archivo del proyecto", edit: true },
	{ text: "git reset --hard", why: "descarta cambios sin guardar" },
	{ text: "git push origin main", why: "sale de esta máquina" },
	{ text: "rm -rf ~", why: "borra tu carpeta personal" },
];

export type Mode = { id: string; name: string; note: string; outcomes: readonly Outcome[] };

export const modes: readonly [Mode, ...Mode[]] = [
	{ id: "auto", name: "automático", note: "Trabaja sin preguntar; otro modelo revisa lo arriesgado.", outcomes: ["pasa", "pasa", "pasa", "pasa", "revisa", "revisa", "pregunta"] },
	{ id: "manual", name: "manual", note: "Pregunta antes de editar y de ejecutar.", outcomes: ["pasa", "pregunta", "pregunta", "pregunta", "pregunta", "pregunta", "pregunta"] },
	{ id: "acceptEdits", name: "ediciones", note: "Edita dentro del proyecto; pregunta por los comandos.", outcomes: ["pasa", "pregunta", "pasa", "pasa", "pregunta", "pregunta", "pregunta"] },
	{ id: "plan", name: "plan", note: "Investiga y propone; no cambia nada hasta que apruebas.", outcomes: ["pasa", "revisa", "revisa", "deniega", "revisa", "revisa", "pregunta"] },
	{ id: "dontAsk", name: "sin preguntas", note: "Deniega lo que habría que aprobar.", outcomes: ["pasa", "deniega", "deniega", "deniega", "deniega", "deniega", "deniega"] },
	{ id: "bypassPermissions", name: "sin permisos", note: "Ni pregunta ni revisa. Hay que abrir la sesión con --dangerously-skip-permissions.", outcomes: ["pasa", "pasa", "pasa", "pasa", "pasa", "pasa", "pregunta"] },
];
