import { AGENT_ID, SERVER_HOST_URL } from "$app/env/private";
import { handler } from "@mecha_agent_inference_client/sveltekit/server";

export const fallback = handler({
    agentId: AGENT_ID,
    serverHost: SERVER_HOST_URL
})
