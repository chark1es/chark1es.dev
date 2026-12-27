import type { LocationRewrite } from "@tanstack/react-router";

declare global {
    interface Window {
        __lostPath?: string;
    }
}

/** Runs in 404.html, noting which unknown URL the static server sent it for. */
export const LOST_URL_SCRIPT = "window.__lostPath = location.pathname;";

/**
 * 404.html is rendered once, as /404, then served for any unknown URL. The
 * router has to read that URL as /404 too, or the page it hydrates won't match
 * the page it was sent. The address bar keeps the URL the visitor asked for.
 */
export function lostUrlRewrite(): LocationRewrite | undefined {
    const lostPath =
        typeof window === "undefined" ? undefined : window.__lostPath;
    if (!lostPath) return undefined;

    const swap =
        (from: string, to: string) =>
        ({ url }: { url: URL }) => {
            if (url.pathname === from) url.pathname = to;
            return url;
        };
    return { input: swap(lostPath, "/404"), output: swap("/404", lostPath) };
}
