import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { frameworks } from "./frameworks";

// Keep snippets CLI-owned so preview app changes do not alter generated projects.
const dist = join(__dirname, "snippets");
const templates = join(__dirname, "..", "templates");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const framework of frameworks) {
    for (const extension of ["ts", "js"]) {
        copyFileSync(
            join(templates, `${framework.name}-route-setup.${extension}`),
            join(dist, `${framework.name}-route-setup.${extension}`)
        );
    }
}
