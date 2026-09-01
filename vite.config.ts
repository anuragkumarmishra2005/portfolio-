import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves from /portfolio-/ subdirectory
  base: "/portfolio-/",
  build: {
    // Three.js ecosystem bundles are large by nature — suppress the warning
    chunkSizeWarningLimit: 3000,
  },
});
