import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/config";
import { xmlResponse } from "@/lib/xml";

export const Route = createFileRoute("/sitemap-index.xml")({
    server: {
        handlers: {
            GET: () =>
                xmlResponse(
                    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
                        `<sitemap><loc>${SITE.siteUrl}sitemap-0.xml</loc></sitemap></sitemapindex>`,
                ),
        },
    },
});
