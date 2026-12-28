import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/config";
import { getPosts } from "@/lib/content/blogs";
import { xmlResponse } from "@/lib/xml";

/** Every page worth indexing. New static pages need a line here. */
const paths = () => [
    "/",
    "/blogs/",
    ...getPosts().map((post) => `/blogs/${post.slug}/`),
    "/pdfs/my_resume/",
    "/projects/",
    "/work/",
];

export const Route = createFileRoute("/sitemap-0.xml")({
    server: {
        handlers: {
            GET: () => {
                const urls = paths().map(
                    (path) =>
                        `<url><loc>${new URL(path, SITE.siteUrl).href}</loc></url>`,
                );
                return xmlResponse(
                    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
                );
            },
        },
    },
});
