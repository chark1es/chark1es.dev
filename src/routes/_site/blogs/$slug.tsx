import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import ArticleBody from "@/components/blog/ArticleBody";
import FormattedDate from "@/components/FormattedDate";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/config";
import { creatureFor } from "@/lib/cast";
import { ogImageFile } from "@/lib/og-image";
import { notFoundSeo, seo } from "@/lib/seo";

export const Route = createFileRoute("/_site/blogs/$slug")({
    loader: async ({ params }) => {
        const { getPost } = await import("@/lib/content/blogs");
        const post = getPost(params.slug);
        if (!post) throw notFound();
        return post;
    },
    head: ({ loaderData: post }) =>
        post
            ? seo({
                  title: `${post.title} · ${SITE.title}`,
                  description: post.description,
                  path: `/blogs/${post.slug}/`,
                  image: new URL(
                      post.heroImage ?? ogImageFile(post.title),
                      SITE.siteUrl,
                  ).href,
              })
            : notFoundSeo(),
    component: Post,
});

function Post() {
    const post = Route.useLoaderData();
    const creature = creatureFor(post.title);

    return (
        <div className="container-x page" data-tone={creature.tone}>
            <article>
                <Link
                    to="/blogs"
                    activeOptions={{ exact: true }}
                    className="back-link"
                >
                    <svg
                        width="20"
                        height="10"
                        viewBox="0 0 20 10"
                        fill="none"
                        aria-hidden="true"
                        stroke="currentColor"
                        strokeWidth="1.3"
                    >
                        <path d="M20 5H2" />
                        <path d="M6 1L2 5l4 4" />
                    </svg>
                    All writing
                </Link>

                <PageHeader
                    title={post.title}
                    className="page-head--post mt-8"
                    mascot={{
                        seed: post.title,
                        ...creature,
                        label: "Poke this blobatar",
                    }}
                >
                    <p>{post.description}</p>
                    <p className="!mt-5 !text-[0.95rem] !text-text-faint">
                        <FormattedDate date={post.pubDate} />
                        {[post.readingTime, ...post.tags].map(
                            (part) => ` · ${part}`,
                        )}
                    </p>
                </PageHeader>

                <ArticleBody html={post.html} />
            </article>
        </div>
    );
}
