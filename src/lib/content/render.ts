import { evaluate } from "@mdx-js/mdx";
import getReadingTime from "reading-time";
import rehypeExpressiveCode from "rehype-expressive-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkSmartypants from "remark-smartypants";
import remarkToc from "remark-toc";
import { toString } from "mdast-util-to-string";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as runtime from "react/jsx-runtime";
import Alert from "../../components/blog/Alert";
import { codeRenderer } from "./code-blocks";

/** Components available in every `.mdx` file without an import. */
const components = { Alert };

/**
 * Turns an entry's body into HTML. Runs only while Content Collections builds,
 * so none of the Markdown tooling reaches the browser.
 */
export async function renderMarkdown(source: string, format: "md" | "mdx") {
    let readingTime = "";
    const { default: Content } = await evaluate(source, {
        ...runtime,
        format,
        remarkPlugins: [
            remarkGfm,
            remarkSmartypants,
            remarkToc,
            () => (tree) => {
                readingTime = getReadingTime(toString(tree)).text;
            },
        ],
        rehypePlugins: [
            [
                rehypeExpressiveCode,
                {
                    // Styles and scripts come from plugins/expressive-code-assets.
                    customCreateRenderer: async () => ({
                        ec: (await codeRenderer).ec,
                        baseStyles: "",
                        themeStyles: "",
                        jsModules: [],
                    }),
                },
            ],
            rehypeSlug,
        ],
    });
    const html = renderToStaticMarkup(createElement(Content, { components }));
    return { html, readingTime };
}
