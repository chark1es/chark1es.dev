import contentCollections from "@content-collections/vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { expressiveCodeAssets } from "./plugins/expressive-code-assets.ts";
import { ogImages } from "./plugins/og-images.tsx";

const server = { host: true, port: 1341 };

export default defineConfig({
    server,
    preview: server,
    resolve: { tsconfigPaths: true },
    plugins: [
        contentCollections(),
        tailwindcss(),
        tanstackStart({
            // The site is served as static files, so every URL has to be
            // rendered here. Pages, posts and the RSS feed are found by
            // crawling links; the rest is listed below.
            prerender: { enabled: true, crawlLinks: true },
            pages: [
                { path: "/" },
                { path: "/404", prerender: { outputPath: "/404.html" } },
                { path: "/rss.xml" },
                { path: "/sitemap-index.xml" },
                { path: "/sitemap-0.xml" },
            ],
        }),
        // React's plugin must come after Start's.
        viteReact(),
        expressiveCodeAssets(),
        ogImages(),
    ],
});
