// [CHECK] LA WEB YA COMPILADA -> Enlaces que llevan a algo, y órdenes documentadas que el programa conoce. Necesita `bun run build`.
import { describe, expect, test } from "bun:test";
import { Glob } from "bun";
import { areas } from "../src/data/areas";

const BASE = "/n_ein-blood/";
const dist = `${import.meta.dir}/../dist/`;
const files = new Set(await Array.fromAsync(new Glob("**/*").scan(dist)));
const pages = new Map<string, string>();
for (const file of files) if (file.endsWith(".html")) pages.set(file, await Bun.file(dist + file).text());
const read = (path: string): Promise<string> => Bun.file(`${import.meta.dir}/../../${path}`).text();

describe("enlaces", () => {
	test("hay una página por cada entrada de las áreas", () => {
		const missing = areas.flatMap((area) => area.pages).filter((slug) => !pages.has(`${slug}/index.html`));
		expect(missing).toEqual([]);
	});

	test("los internos llevan a una página y a un apartado que existen", () => {
		const broken: string[] = [];
		for (const [from, html] of pages) {
			for (const [, raw = ""] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
				const link = decodeURIComponent(raw.replaceAll("&amp;", "&"));
				if (/^(https?:|mailto:|data:)/.test(link)) continue;
				const [path = "", anchor] = link.split("#");
				if (path && !path.startsWith(BASE)) { broken.push(`${from} → ${link}`); continue; }
				const inside = path.slice(BASE.length);
				const file = !path ? from : inside === "" || inside.endsWith("/") ? `${inside}index.html` : inside;
				const found = files.has(file);
				if (!found || (anchor && !pages.get(file)?.includes(`id="${anchor}"`))) broken.push(`${from} → ${link}`);
			}
		}
		expect(broken).toEqual([]);
	});
});

describe("lo que dice es lo que hay", () => {
	test("cada orden del programa está en Órdenes", async () => {
		const args = await read("app/args.blood");
		const verbs = [...args.matchAll(/^ {8}"([a-z]+)" => \.Some/gm)].map(([, verb = ""]) => verb);
		const doc = await read("docs-site/src/content/docs/referencia/ordenes.md");
		expect(verbs.length).toBeGreaterThan(10);
		// `version` y `help` se documentan con su forma habitual.
		expect(verbs.filter((verb) => !new RegExp(`nein-blood (--)?\\[?${verb}\\b`).test(doc))).toEqual([]);
	});

	test("cada variable documentada la lee el programa o el instalador", async () => {
		const doc = await read("docs-site/src/content/docs/referencia/variables.md");
		const names = new Set(doc.match(/N_EIN_[A-Z_]+/g));
		const root = `${import.meta.dir}/../../`;
		let code = await read("install.sh");
		for await (const file of new Glob("{app,core,engine,front,guard,model,review,setup,ui,work}/*.blood").scan(root)) code += await read(file);
		expect([...names].filter((name) => !code.includes(`"${name}"`) && !code.includes(`\${${name}`))).toEqual([]);
	});

	test("las medidas de la portada son las del informe", async () => {
		const { measures, figure } = await import("../src/data/measures");
		const report = await read("docs/investigacion/2026-12-31-medidas-del-port.md");
		const rows = measures.map((one) => `| ${figure(one.blood, one.unit)} | ${figure(one.nein, one.unit)} | ${figure(one.bun, one.unit)} |`);
		expect(rows.filter((row) => !report.includes(row))).toEqual([]);
	});
});
