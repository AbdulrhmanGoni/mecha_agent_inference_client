#!/usr/bin/env node
import { installPackage } from "./installPackage";
import { argsValidation } from "./argsValidation";
import { setupRouteHandler } from "./setupRouteHandler";

try {
    const { framework, options } = argsValidation(process.argv)

    installPackage(`@mecha_agent_inference_client/${framework.name}`)

    setupRouteHandler(framework, options)
} catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
}
