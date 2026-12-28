import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import type { Plugin } from "vite";
import type { allBlogs } from "content-collections";
import { SITE } from "../src/config.ts";
import { ogImageFile } from "../src/lib/og-image.ts";

const fetchFont = async (weight: 400 | 700) => {
    const url = `https://api.fontsource.org/v1/fonts/roboto-mono/latin-${weight}-normal.ttf`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} responded with ${res.status}`);
    return res.arrayBuffer();
};

const Card = ({ text }: { text: string }) => (
    <div
        style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            background: "#f5f5f5",
        }}
    >
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                flexGrow: "1",
                width: "100%",
                padding: "40px",
                boxSizing: "border-box",
                justifyContent: "center",
            }}
        >
            <h1
                style={{
                    fontSize: "60px",
                    fontWeight: "bold",
                    color: "black",
                }}
            >
                {text}
            </h1>
        </div>
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                padding: "40px",
                boxSizing: "border-box",
                borderTop: "1px solid",
                borderColor: "#737373",
                fontSize: "20px",
            }}
        >
            <div style={{ display: "flex", alignItems: "center" }}>
                <p style={{ fontWeight: "600" }}>{SITE.title}</p>
            </div>
            <p>by {SITE.author}</p>
        </div>
    </div>
);

/**
 * Emits a social card for every post without a `heroImage`. This is a build
 * plugin rather than a prerendered server route because Start's prerenderer
 * writes responses as text, which corrupts a PNG.
 */
export function ogImages(): Plugin {
    let root: string;
    return {
        name: "og-images",
        apply: "build",
        applyToEnvironment: (environment) => environment.name === "client",
        configResolved(config) {
            root = config.root;
        },
        async generateBundle() {
            const generated = resolve(root, ".content-collections/generated");
            const content = (await import(
                pathToFileURL(resolve(generated, "index.js")).href
            )) as { allBlogs: typeof allBlogs };
            const posts = content.allBlogs.filter((post) => !post.heroImage);
            if (posts.length === 0) return;

            const [regular, bold] = await Promise.all([
                fetchFont(400),
                fetchFont(700),
            ]);
            for (const { title } of posts) {
                const svg = await satori(<Card text={title} />, {
                    width: 1200,
                    height: 630,
                    embedFont: true,
                    fonts: [
                        { name: "Roboto Mono", data: regular, weight: 400 },
                        { name: "Roboto Mono", data: bold, weight: 600 },
                    ],
                });
                this.emitFile({
                    type: "asset",
                    fileName: ogImageFile(title),
                    source: new Resvg(svg).render().asPng(),
                });
            }
        },
    };
}
