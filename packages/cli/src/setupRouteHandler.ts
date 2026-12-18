import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import {
    detectSvelteKitVersion,
    type SvelteKitMajorVersion,
} from "./sveltekitVersion";

export function setupRouteHandler(framework: SupportedFramework, options: RouteSetupOptions) {
    const cwd = process.cwd();
    const extension = options.useTs ? "ts" : "js";
    const sveltekitVersion = framework.name === "sveltekit"
        ? resolveSvelteKitVersion(options.sveltekitVersion)
        : undefined;

    const snippetName = sveltekitVersion
        ? `sveltekit${sveltekitVersion}-route-setup`
        : `${framework.name}-route-setup`;
    const snippetFile = join(__dirname, "snippets", `${snippetName}.${extension}`);

    if (!existsSync(snippetFile)) {
        throw new Error(`❌ Missing route setup template: "${snippetFile}"`);
    }

    const routeDir = join(cwd, framework.apiRouteDir);
    const routeFile = join(routeDir, `${framework.routeFileName}.${extension}`);

    mkdirSync(routeDir, { recursive: true });
    copyFileSync(snippetFile, routeFile);

    console.log(
        "The Mecha Agent inference client route handler was set up in",
        `"${framework.apiRouteDir}/${framework.routeFileName}.${extension}" file successfully ✅`
    );

    if (sveltekitVersion === 3) {
        console.log(
            "\n⚠️ SvelteKit 3 requires AGENT_ID to be declared in your SvelteKit env config\n" +
            "(by default src/env.ts), for example:\n\n" +
            '    import { defineEnvVars } from "@sveltejs/kit/env";\n\n' +
            "    export const variables = defineEnvVars({\n" +
            "        AGENT_ID: {},\n" +
            "    });\n\n" +
            "Make sure AGENT_ID is also set in your .env file."
        );
    }
}

function resolveSvelteKitVersion(version?: 2 | 3): SvelteKitMajorVersion {
    if (version) {
        return version;
    }

    const detected = detectSvelteKitVersion();

    if (!detected) {
        throw (
            "❌ Could not detect the SvelteKit version used by this project.\n" +
            'Pass "--sveltekit-version 2" or "--sveltekit-version 3" and rerun the command.'
        );
    }

    return detected;
}
