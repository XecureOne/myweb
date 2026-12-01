import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    // scripts/pages.mjs reads the manifest to link each pre-rendered page's own CSS and JavaScript.
    manifest: true,
  },
});
