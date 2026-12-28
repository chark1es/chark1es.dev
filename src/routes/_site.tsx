import { createFileRoute, Outlet, ScriptOnce } from "@tanstack/react-router";
import { useEffect } from "react";
import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { applyTheme, THEME_SCRIPT } from "@/lib/theme";
import globalsCss from "@/styles/globals.css?url";

/** Everything except the résumé viewer, which is a bare page of its own. */
export const Route = createFileRoute("/_site")({
    head: () => ({
        links: [
            { rel: "stylesheet", href: "/fonts/fonts.css" },
            { rel: "stylesheet", href: globalsCss },
        ],
    }),
    component: SiteLayout,
});

function SiteLayout() {
    const { theme } = Route.useSearch();

    // THEME_SCRIPT covers page loads; this covers in-app links to ?theme=.
    useEffect(() => {
        if (theme) applyTheme(theme);
    }, [theme]);

    return (
        <>
            <ScriptOnce>{THEME_SCRIPT}</ScriptOnce>
            <a href="#main" className="skip-link">
                Skip to content
            </a>

            <div className="min-h-svh flex flex-col">
                <Navigation />
                <div id="main" className="flex-1">
                    <Outlet />
                </div>
                <Footer />
            </div>

            <ScrollToTop />
        </>
    );
}
