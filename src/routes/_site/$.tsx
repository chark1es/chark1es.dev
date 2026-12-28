import { createFileRoute, notFound } from "@tanstack/react-router";
import { notFoundSeo } from "@/lib/seo";

/**
 * Unknown URLs in the dev server and in-app navigation. Matching them here
 * keeps the site's layout and styles around the router's not-found page. In
 * production the static server sends 404.html instead.
 */
export const Route = createFileRoute("/_site/$")({
    loader: () => {
        throw notFound();
    },
    head: notFoundSeo,
});
