# @mecha_agent_inference_client/core

## 1.5.1

### Patch Changes

- 2edbeb6: Upgrade the toolchain and dependencies for Node 24, Vite 8, SvelteKit 3, and Next.js 16, and add Next.js 16 support to the `nextjs` package's peer dependency range.
- d91b228: Validate the Mecha Agent server host configuration, return a clear error when it is missing, and use build-time env constants for the core client URLs.

## 1.5.0

### Minor Changes

- make the host of mecha agent server configurable
- make the path of the api route handler configurable

## 1.4.0

### Minor Changes

- add `agentId` prop to `MechaAgentChat` component

## 1.3.0

### Minor Changes

- enable chatting with public agents without auth

## 1.2.0

### Minor Changes

- 65e6977: Add "Retry" button to retry fetching the data of the agent when the first attempt fails

## 1.1.0

### Major Changes

- The first release of the `core` package of Mecha Agent inference client
