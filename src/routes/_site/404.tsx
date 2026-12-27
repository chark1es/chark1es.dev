import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "@/components/Lost";
import { LOST_URL_SCRIPT } from "@/lib/lost-url";
import { notFoundSeo } from "@/lib/seo";

/** Prerendered to 404.html, which the static server sends for unknown URLs. */
export const Route = createFileRoute("/_site/404")({
    head: () => ({
        ...notFoundSeo(),
        scripts: [{ children: LOST_URL_SCRIPT }],
    }),
    component: NotFound,
});
