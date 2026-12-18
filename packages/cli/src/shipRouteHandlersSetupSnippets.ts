import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { frameworks } from "./frameworks";

// Keep snippets CLI-owned so preview app changes do not alter generated projects.
const dist = join(__dirname, "snippets");
const templates = join(__dirname, "..", "templates");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const snippetNames = frameworks.flatMap((framework) => framework.snippetNames);

for (const snippetName of snippetNames) {
    for (const extension of ["ts", "js"]) {
        copyFileSync(
            join(templates, `${snippetName}.${extension}`),
            join(dist, `${snippetName}.${extension}`)
        );
    }
}
