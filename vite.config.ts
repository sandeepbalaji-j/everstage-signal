import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative, so dist/ works when opened from the filesystem as well as served.
  base: "./",
  build: {
    // One chunk, so the standalone build has exactly one script to inline.
    rollupOptions: { output: { inlineDynamicImports: true, manualChunks: undefined } },
  },
});
