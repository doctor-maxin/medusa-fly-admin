import tailwindcss from "@tailwindcss/vite";
import { createResolver } from "nuxt/kit";

const { resolve } = createResolver(import.meta.url);

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2026-06-01",
    css: ["./app/assets/css/main.css"],

    vite: {
        optimizeDeps: {
            include: ["@vue/devtools-core", "@vue/devtools-kit"],
        },
        plugins: [tailwindcss()],
    },
    icon: {
        customCollections: [
            {
                prefix: "local",
                dir: resolve("./app/assets/icons"),
            },
        ],
    },
    modules: ["@nuxt/icon"],
});
