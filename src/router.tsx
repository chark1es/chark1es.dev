import { createRouter } from "@tanstack/react-router";
import { ErrorPage, NotFound } from "@/components/Lost";
import { lostUrlRewrite } from "@/lib/lost-url";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
    return createRouter({
        routeTree,
        // Content only changes with a deploy, so loaded data never goes stale.
        defaultStaleTime: Infinity,
        defaultPreload: "intent",
        defaultErrorComponent: ErrorPage,
        defaultNotFoundComponent: NotFound,
        // The static server answers with and without a trailing slash; leave
        // whichever URL the visitor arrived on alone.
        trailingSlash: "preserve",
        rewrite: lostUrlRewrite(),
        scrollRestoration: true,
        // The page scrolls smoothly in CSS; navigation should still jump.
        scrollRestorationBehavior: "instant",
    });
}
