import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/config";
import { getPosts } from "@/lib/content/blogs";
import { escapeXml, xmlResponse } from "@/lib/xml";

const item = (post: ReturnType<typeof getPosts>[number]) => {
    const url = new URL(`/blogs/${post.slug}/`, SITE.siteUrl).href;
    return (
        `<item><title>${escapeXml(post.title)}</title>` +
        `<link>${url}</link><guid isPermaLink="true">${url}</guid>` +
        `<description>${escapeXml(post.description)}</description>` +
        `<pubDate>${post.pubDate.toUTCString()}</pubDate></item>`
    );
};

export const Route = createFileRoute("/rss.xml")({
    server: {
        handlers: {
            GET: () =>
                xmlResponse(
                    `<rss version="2.0"><channel><title>${escapeXml(SITE.title)}</title>` +
                        `<description>${escapeXml(SITE.desc)}</description>` +
                        `<link>${SITE.siteUrl}</link>` +
                        `${getPosts().map(item).join("")}</channel></rss>`,
                ),
        },
    },
});
