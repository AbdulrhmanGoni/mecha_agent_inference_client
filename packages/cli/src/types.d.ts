type SupportedFramework = {
    name: string,
    apiRouteDir: string,
    routeFileName: string,
    snippetNames: string[],
}

type RouteSetupOptions = {
    useTs: boolean,
    sveltekitVersion?: 2 | 3,
}
