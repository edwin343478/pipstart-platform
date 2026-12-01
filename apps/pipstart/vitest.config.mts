import { fileURLToPath } from "node:url";
import mdx from "@mdx-js/rollup";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(
        new URL("./src/test/server-only.ts", import.meta.url),
      ),
    },
  },
  plugins: [mdx()],
  test: {
    environment: "node",
    // Launch: tests run the site as production does, with the SMC path switched on.
    // smc-path.test.ts still checks the switched-off behaviour on its own.
    env: { PIPSTART_SMC_ENABLED: "true" },
  },
});
