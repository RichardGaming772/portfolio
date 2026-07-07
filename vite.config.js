import { fileURLToPath, URL } from "node:url";
import fs from "fs";
import path from "path";
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      port: env.PORT ?? 80,
      https:
        env.HTTPS_PRIVKEY && env.HTTPS_FULLCHAIN
          ? {
              key: fs.readFileSync(path.resolve(__dirname, env.HTTPS_PRIVKEY)),
              cert: fs.readFileSync(
                path.resolve(__dirname, env.HTTPS_FULLCHAIN),
              ),
            }
          : undefined,
    },
  };
});
