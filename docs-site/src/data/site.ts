import manifest from "../../../package.blood?raw";

const found = /^ {4}version: "(.+)"/m.exec(manifest)?.[1];
if (!found) throw new Error("package.blood no dice la versión");

/** La que instala el enlace: `scripts/site.sh` dice cuál es al publicar. Sin él, la del código. */
export const version: string = process.env.NEIN_SITE_VERSION || found;
export const repo = "https://github.com/samuhlo/n_ein-blood";
export const installUrl = "https://samuhlo.github.io/n_ein-blood/install.sh";

export const base: string = import.meta.env.BASE_URL.replace(/\/$/, "");
export const page = (slug: string): string => `${base}/${slug}/`;
