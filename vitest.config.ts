import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { defineConfig } from "vitest/config";

const rootDir = dirname(fileURLToPath(import.meta.url));
const srcDir = resolve(rootDir, "src");

export default defineConfig({
  resolve: {
    alias: {
      "@routes": resolve(srcDir, "routes"),
      "@customtypes": resolve(srcDir, "types"),
      "@services": resolve(srcDir, "services"),
    },
  },
  test: {
    server: {
      deps: {
        inline: ["@fastify/autoload"],
      },
    },
  },
});
