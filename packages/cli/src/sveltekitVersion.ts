import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export type SvelteKitMajorVersion = 2 | 3;

export function detectSvelteKitVersion(cwd = process.cwd()): SvelteKitMajorVersion | null {
    const installedVersion = detectInstalledVersion(cwd);

    if (installedVersion) {
        return installedVersion;
    }

    return detectVersionFromPackageJson(cwd);
}

function detectInstalledVersion(cwd: string): SvelteKitMajorVersion | null {
    try {
        const requireFromCwd = createRequire(join(cwd, "package.json"));
        const packageJsonPath = requireFromCwd.resolve("@sveltejs/kit/package.json");
        const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8")) as {
            version?: string;
        };

        return parseMajor(packageJson.version);
    } catch {
        return null;
    }
}

function detectVersionFromPackageJson(cwd: string): SvelteKitMajorVersion | null {
    try {
        const packageJson = JSON.parse(
            readFileSync(join(cwd, "package.json"), "utf8")
        ) as {
            dependencies?: Record<string, string>;
            devDependencies?: Record<string, string>;
            peerDependencies?: Record<string, string>;
            optionalDependencies?: Record<string, string>;
        };

        const versionSpec =
            packageJson.dependencies?.["@sveltejs/kit"] ??
            packageJson.devDependencies?.["@sveltejs/kit"] ??
            packageJson.peerDependencies?.["@sveltejs/kit"] ??
            packageJson.optionalDependencies?.["@sveltejs/kit"];

        return parseMajorRange(versionSpec);
    } catch {
        return null;
    }
}

function parseMajor(version?: string): SvelteKitMajorVersion | null {
    if (!version) {
        return null;
    }

    const major = Number.parseInt(version, 10);

    return major === 2 || major === 3 ? major : null;
}

function parseMajorRange(versionSpec?: string): SvelteKitMajorVersion | null {
    if (!versionSpec) {
        return null;
    }

    const majors = [
        ...new Set(
            [...versionSpec.matchAll(/(?:^|[^\d])([23])(?=\.|$)/g)].map((match) =>
                Number(match[1])
            )
        ),
    ];

    return majors.length === 1 ? (majors[0] as SvelteKitMajorVersion) : null;
}
