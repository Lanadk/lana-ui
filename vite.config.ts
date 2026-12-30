import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { componentApi } from "./site/component-api";

// Catalog site (site/), published on GitHub Pages.
export default defineConfig({
    root: "site",
    base: "./",
    plugins: [react(), tailwindcss(), componentApi(import.meta.dirname)],
    resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
    build: { outDir: "../site-dist", emptyOutDir: true },
});
