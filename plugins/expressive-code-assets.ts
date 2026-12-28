import type { Plugin } from "vite";
import { codeRenderer } from "../src/lib/content/code-blocks.ts";

const CSS = "virtual:expressive-code.css";
const JS = "virtual:expressive-code.js";

/**
 * Expressive Code's shared stylesheet and browser script (copy button, keyboard
 * scrolling) as importable modules, so they are bundled once instead of being
 * inlined into every article.
 */
export function expressiveCodeAssets(): Plugin {
    return {
        name: "expressive-code-assets",
        resolveId(id) {
            if (id === CSS || id === JS) return `\0${id}`;
            return undefined;
        },
        async load(id) {
            if (id !== `\0${CSS}` && id !== `\0${JS}`) return undefined;
            const { baseStyles, themeStyles, jsModules } = await codeRenderer;
            return id === `\0${CSS}`
                ? baseStyles + themeStyles
                : jsModules.join("\n");
        },
    };
}
