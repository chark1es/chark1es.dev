export type Theme = "light" | "dark";

export const isTheme = (value: unknown): value is Theme =>
    value === "light" || value === "dark";

export const currentTheme = (): Theme =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function applyTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme;
    try {
        localStorage.setItem("theme", theme);
    } catch {
        // Storage can be blocked; the choice then lasts for this page only.
    }
}

/** Sets the theme before first paint. Dark is the default; ?theme=light previews. */
export const THEME_SCRIPT = `(function () {
    var t = null;
    try {
        var q = new URLSearchParams(location.search).get("theme");
        if (q === "light" || q === "dark") localStorage.setItem("theme", q);
        t = localStorage.getItem("theme");
    } catch (e) {}
    document.documentElement.dataset.theme = t === "light" ? "light" : "dark";
})();`;
