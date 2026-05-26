import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

// Disable @cloudflare/vite-plugin (the default) and use Nitro instead,
// so the build produces Vercel-compatible serverless output.
export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    server: { entry: "server" },
  },
  plugins: [nitro()],
});
