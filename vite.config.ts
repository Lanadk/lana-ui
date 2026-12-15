import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Site du catalogue (site/), publié sur GitHub Pages.
export default defineConfig({
    root: "site",
    base: "./",
    plugins: [react(), tailwindcss()],
    resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
    build: { outDir: "../site-dist", emptyOutDir: true },
});
