# @mecha_agent_inference_client/cli

The CLI tool that helps you add the `Mecha Agent inference client` into your
project by one command!.

## Usage

```bash
npx @mecha_agent_inference_client/cli nextjs
npx @mecha_agent_inference_client/cli sveltekit
```

Use `-ts` to generate TypeScript route files:

```bash
npx @mecha_agent_inference_client/cli sveltekit -ts
```

### SvelteKit 2 and 3

The CLI detects the installed SvelteKit major version and generates the
matching route handler:

- **SvelteKit 2:** uses `$env/static/private`.
- **SvelteKit 3:** uses `$app/env/private`. You must declare `AGENT_ID` in your
  SvelteKit environment config yourself.

If detection is not possible, pass the version explicitly:

```bash
npx @mecha_agent_inference_client/cli sveltekit --sveltekit-version 3
```

For SvelteKit 3, declare `AGENT_ID` in your environment config (by default
`src/env.ts`):

```ts
import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
    AGENT_ID: {},
});
```

If you manage your environment configuration differently, adapt this
declaration to your setup.

Set `AGENT_ID` in your app's `.env` file:

```dotenv
AGENT_ID=your-agent-id
```

After setup, start the dev server or run `svelte-kit sync` so SvelteKit picks up
your environment config.
