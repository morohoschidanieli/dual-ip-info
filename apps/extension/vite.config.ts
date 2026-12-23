import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import path, { resolve } from "path";
import * as dotenv from "dotenv";
import { viteStaticCopy } from "vite-plugin-static-copy";

dotenv.config({ path: resolve(__dirname, "../../.env.shared") });

/**
 * Mode used to publish the extension as a regular web page. Outside
 * "production" mode the app doesn't use any chrome.* API.
 */
const TEST_MODE = "test";

const markAsTestPage = (): Plugin => ({
  name: "mark-as-test-page",
  transformIndexHtml: (html) => ({
    html: html.replace("<title>", "<title>[TEST] "),
    tags: [
      {
        tag: "meta",
        attrs: { name: "robots", content: "noindex, nofollow" },
        injectTo: "head",
      },
    ],
  }),
});

export default defineConfig(({ mode }) => ({
  // Relative URLs, so the test page works from any domain or subfolder
  base: mode === TEST_MODE ? "./" : "/",
  plugins: [
    react(),
    tsconfigPaths(),
    mode === TEST_MODE && markAsTestPage(),
    viteStaticCopy({
      targets: [
        {
          src: resolve(__dirname, "../../packages/shared/assets/favicon.png"),
          dest: "",
        },
        {
          src: resolve(__dirname, "./_locales"),
          dest: "",
        },
        {
          src: resolve(__dirname, "./src/assets"),
          dest: "",
        },
      ],
    }),
  ],
  build: {
    target: "esnext",
    outDir: mode === TEST_MODE ? "dist-test" : "dist",
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        // The service worker only makes sense inside the extension
        ...(mode !== TEST_MODE && {
          notification: path.resolve(
            __dirname,
            "src/serviceWorkers/notification.ts"
          ),
        }),
      },
      output: {
        entryFileNames(chunkInfo) {
          if (chunkInfo.name === "notification") {
            return "notification.js";
          }
          return "[name].[hash].js";
        },
      },
    },
  },
}));
