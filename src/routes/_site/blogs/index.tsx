import { createFileRoute } from "@tanstack/react-router";
import PostList from "@/components/blog/PostList";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/config";
import { FRIENDS } from "@/lib/cast";
import { seo } from "@/lib/seo";

const me = FRIENDS.writing;

export const Route = createFileRoute("/_site/blogs/")({
    loader: async () => {
        const { getPosts } = await import("@/lib/content/blogs");
        return getPosts();
    },
    head: () =>
        seo({
            title: `Writing · ${SITE.title}`,
            description: "Notes and write-ups",
            path: "/blogs/",
        }),
    component: Writing,
});

function Writing() {
    return (
        <div className="container-x page" data-tone={me.tone}>
            <PageHeader
                title="Writing"
                mascot={{
                    ...me,
                    hover: "thinking",
                    label: "Poke the writing blobatar",
                }}
            >
                <p>
                    Notes to myself that turned out to be useful to other people
                    too.
                </p>
            </PageHeader>

            <PostList posts={Route.useLoaderData()} />
        </div>
    );
}
