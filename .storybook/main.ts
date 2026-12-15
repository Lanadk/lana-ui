import path from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const config: StorybookConfig = {
    framework: "@storybook/react-vite",
    stories: ["./generated/*.stories.tsx"],
    viteFinal: async (viteConfig) => {
        viteConfig.plugins = [...(viteConfig.plugins ?? []), tailwindcss()];
        viteConfig.resolve = {
            ...viteConfig.resolve,
            alias: { ...(viteConfig.resolve?.alias ?? {}), "@": path.join(root, "src") },
        };
        // GitHub Pages sert le site sous /<dépôt>/ : chemins relatifs.
        viteConfig.base = "./";
        return viteConfig;
    },
};

export default config;
