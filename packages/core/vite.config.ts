import { defineConfig, loadEnv } from 'vite';
import dts from 'vite-plugin-dts';
import path from 'node:path';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, "./", "");
    return {
        define: {
            "MECHA_AGENT_HOST_URL":
                `'${mode === "production" ? env.PROD_MECHA_AGENT_HOST_URL : env.DEV_MECHA_AGENT_HOST_URL}'`,
            "MECHA_AGENT_APP_URL":
                `'${mode === "production" ? env.PROD_MECHA_AGENT_APP_URL : env.DEV_MECHA_AGENT_APP_URL}'`,
        },
        build: {
            cssCodeSplit: false,
            lib: {
                entry: [
                    path.resolve(import.meta.dirname, 'src/lib/server.ts'),
                    path.resolve(import.meta.dirname, 'src/lib/client.ts'),
                ],
                formats: ['es', 'cjs'],
                fileName: (format, entry) => `${entry.split("/").at(-1)}/index.${format}.js`,
                cssFileName: "styles",
            },
            rolldownOptions: {
                input: {
                    server: path.resolve(import.meta.dirname, 'src/lib/server.ts'),
                    client: path.resolve(import.meta.dirname, 'src/lib/client.ts'),
                },
                output: {
                    dir: 'dist',
                },
            },
        },
        plugins: [
            dts({
                entryRoot: 'src/lib',
                outDirs: 'dist/types',
                copyDtsFiles: true,
            }),
        ],
    }
})