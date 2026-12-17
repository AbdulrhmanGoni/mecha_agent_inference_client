import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	AGENT_ID: {},
	SERVER_HOST_URL: {}
});
