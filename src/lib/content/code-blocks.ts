import { createRenderer } from "rehype-expressive-code";

/** One Expressive Code instance for the articles and their shared assets. */
export const codeRenderer = createRenderer({
    themes: ["vesper"],
    defaultProps: { wrap: false },
    styleOverrides: {
        borderRadius: "0.125rem",
        frames: { shadowColor: "transparent" },
    },
});
