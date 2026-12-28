import { SITE } from "@/config";

interface Seo {
    title: string;
    description: string;
    /** Path of the page, as it should appear in its canonical URL. */
    path: `/${string}`;
    /** `og:url`, when it isn't the site itself. */
    url?: string;
    image?: string;
}

/** Per-page head tags. The ones every page shares live in the root route. */
export function seo({ title, description, path, url, image }: Seo) {
    const canonical = new URL(path, SITE.siteUrl).href;
    const siteUrl = url ?? SITE.siteUrl;
    const preview = image ?? `${SITE.siteUrl}${SITE.ogImage}`;

    return {
        meta: [
            { title },
            { name: "title", content: title },
            { name: "description", content: description },
            { property: "twitter:url", content: canonical },
            { property: "twitter:title", content: title },
            { property: "twitter:description", content: description },
            { property: "twitter:image", content: preview },
            { property: "og:url", content: siteUrl },
            { property: "og:image", content: preview },
            { property: "og:site_name", content: siteUrl },
            { property: "og:title", content: title },
            { property: "og:description", content: description },
        ],
        links: [
            { rel: "canonical", href: canonical },
            {
                rel: "alternate",
                type: "application/rss+xml",
                title,
                href: "/rss.xml",
            },
        ],
    };
}

/** For unknown URLs and missing posts. */
export const notFoundSeo = () =>
    seo({
        title: "404 · Charles Nguyen",
        description: "Page not found",
        path: "/404/",
    });
