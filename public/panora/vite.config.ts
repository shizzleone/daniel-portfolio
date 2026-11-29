import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative assets keep the showcase working from the portfolio's
  // /panora-demo/ route as well as when opened directly from its build folder.
  base: "./",
  server: { port: 5181, strictPort: true },
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: [{ find: "@", replacement: resolve(import.meta.dirname, "src") }],
  },
});
