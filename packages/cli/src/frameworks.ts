export const frameworks: SupportedFramework[] = [
    {
        name: "nextjs",
        apiRouteDir: "src/app/api/mecha-agent",
        routeFileName: "route",
        snippetNames: ["nextjs-route-setup"],
    },
    {
        name: "sveltekit",
        apiRouteDir: "src/routes/api/mecha-agent",
        routeFileName: "+server",
        snippetNames: ["sveltekit2-route-setup", "sveltekit3-route-setup"],
    },
]

export function listSupportedFrameworks() {
    return `Supported frameworks are: ${frameworks.map(f => f.name).join(", ")}`
}
