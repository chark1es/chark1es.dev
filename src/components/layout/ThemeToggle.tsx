import { useEffect, useState } from "react";
import { applyTheme, currentTheme, type Theme } from "@/lib/theme";

const icon = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
} as const;

/** CSS picks the icon from `html[data-theme]`; state only feeds aria-pressed. */
export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => setTheme(currentTheme()), []);

    return (
        <button
            type="button"
            className="theme-toggle"
            aria-label="Light mode"
            aria-pressed={theme === "light"}
            title="Switch between dark and light"
            onClick={() => {
                const next = currentTheme() === "light" ? "dark" : "light";
                applyTheme(next);
                setTheme(next);
            }}
        >
            <svg className="icon-moon" {...icon}>
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
            </svg>
            <svg className="icon-sun" {...icon}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
        </button>
    );
}
