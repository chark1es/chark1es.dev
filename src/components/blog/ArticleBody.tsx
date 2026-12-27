import { useEffect } from "react";
import "virtual:expressive-code.css";

/** Rendered Markdown, with working copy buttons on its code blocks. */
export default function ArticleBody({ html }: { html: string }) {
    useEffect(() => {
        // Runs once and then watches the page, so later articles work too.
        void import("virtual:expressive-code.js");
    }, []);

    return (
        <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
