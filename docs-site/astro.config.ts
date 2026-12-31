import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { codeTheme } from "./src/code-theme";
import { areas } from "./src/data/areas";

export default defineConfig({
	site: "https://samuhlo.github.io",
	base: "/n_ein-blood",
	integrations: [
		starlight({
			title: "nein-blood",
			description: "Un agente de programación entero en un solo programa nativo de 7 MB, escrito en Blood.",
			defaultLocale: "root",
			locales: { root: { label: "Español", lang: "es" } },
			customCss: ["./src/styles/theme.css", "./src/styles/docs.css"],
			favicon: "/favicon.svg",
			head: [
				{ tag: "meta", attrs: { name: "theme-color", content: "#0b0a0a" } },
				{ tag: "meta", attrs: { property: "og:image", content: "https://samuhlo.github.io/n_ein-blood/card.png" } },
			],
			editLink: { baseUrl: "https://github.com/samuhlo/n_ein-blood/edit/main/docs-site/" },
			expressiveCode: { themes: [codeTheme], defaultProps: { frame: "none" }, styleOverrides: { borderRadius: "0", borderColor: "#2b2725", codeFontSize: "0.88rem" } },
			components: {
				Header: "./src/components/Header.astro",
				PageTitle: "./src/components/PageTitle.astro",
				Pagination: "./src/components/Pagination.astro",
				ThemeProvider: "./src/components/DarkOnly.astro",
				ThemeSelect: "./src/components/Nothing.astro",
			},
			sidebar: areas.map((area) => ({ label: `${area.key} · ${area.label}`, items: [...area.pages] })),
		}),
	],
});
