import { allBlogs } from "content-collections";

/** Newest first. Drafts are already left out by the collection. */
const posts = [...allBlogs].sort(
    (a, b) => b.pubDate.valueOf() - a.pubDate.valueOf(),
);

export const getPosts = () =>
    posts.map(({ slug, title, description, pubDate, sourceReadingTime }) => ({
        slug,
        title,
        description,
        pubDate,
        readingTime: sourceReadingTime,
    }));

export type PostSummary = ReturnType<typeof getPosts>[number];

export const getPost = (slug: string) =>
    posts.find((post) => post.slug === slug);
