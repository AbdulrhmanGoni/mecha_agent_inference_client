export function parseOptions(args: string[]) {
    const options: RouteSetupOptions = { useTs: false }

    for (let i = 0; i < args.length; i++) {
        const arg = args[i]

        if (arg === "-ts") {
            options.useTs = true
        }

        if (arg === "--sveltekit-version") {
            options.sveltekitVersion = parseSvelteKitVersion(args[i + 1])
            i++
        } else if (arg.startsWith("--sveltekit-version=")) {
            options.sveltekitVersion = parseSvelteKitVersion(
                arg.slice("--sveltekit-version=".length)
            )
        }
    }

    return options
};

function parseSvelteKitVersion(value?: string): 2 | 3 {
    if (value === "2") {
        return 2
    }

    if (value === "3") {
        return 3
    }

    throw (
        '❌ Invalid SvelteKit version. Use "--sveltekit-version 2" or "--sveltekit-version 3".'
    )
}
