import {
    createRootRoute,
    HeadContent,
    Outlet,
    Scripts,
} from "@tanstack/react-router";
import { SITE } from "@/config";
import { isTheme, type Theme } from "@/lib/theme";

export const Route = createRootRoute({
    validateSearch: ({ theme }): { theme?: Theme } =>
        isTheme(theme) ? { theme } : {},
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { httpEquiv: "X-UA-Compatible", content: "ie=edge" },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1.0",
            },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:creator", content: "@your-handle" },
            { name: "keywords", content: SITE.keywords },
            { name: "author", content: SITE.author },
            { name: "msapplication-TileColor", content: "#141219" },
            { name: "theme-color", content: "#141219" },
            { name: "robots", content: "index" },
            { name: "color-scheme", content: "dark" },
        ],
        links: [
            { rel: "sitemap", href: "/sitemap-index.xml" },
            {
                rel: "apple-touch-icon",
                sizes: "180x180",
                href: "/apple-touch-icon.png",
            },
            {
                rel: "icon",
                type: "image/png",
                sizes: "32x32",
                href: "/favicon-32x32.png",
            },
            {
                rel: "icon",
                type: "image/png",
                sizes: "16x16",
                href: "/favicon-16x16.png",
            },
            { rel: "manifest", href: "/site.webmanifest" },
            {
                rel: "mask-icon",
                href: "/safari-pinned-tab.svg",
                color: "#5bbad5",
            },
        ],
    }),
    component: RootDocument,
});

function RootDocument() {
    return (
        // The theme script sets data-theme before React hydrates.
        <html lang="en" suppressHydrationWarning>
            <head>
                <HeadContent />
            </head>
            <body>
                <Outlet />
                <Scripts />
            </body>
        </html>
    );
}
