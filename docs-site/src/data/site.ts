import manifest from "../../../package.blood?raw";

const found = /^ {4}version: "(.+)"/m.exec(manifest)?.[1];
if (!found) throw new Error("package.blood no dice la versión");

/** La del código: `scripts/version.sh` la cambia y la web la sigue. */
export const version: string = found;
export const repo = "https://github.com/samuhlo/n_ein-blood";
export const installUrl = "https://samuhlo.github.io/n_ein-blood/install.sh";

export const base: string = import.meta.env.BASE_URL.replace(/\/$/, "");
export const page = (slug: string): string => `${base}/${slug}/`;
