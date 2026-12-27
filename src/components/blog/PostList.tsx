import { Link } from "@tanstack/react-router";
import FormattedDate from "@/components/FormattedDate";
import Mascot from "@/components/Mascot";
import { creatureFor } from "@/lib/cast";
import type { PostSummary } from "@/lib/content/blogs";

export default function PostList({ posts }: { posts: PostSummary[] }) {
    return (
        <div className="notes">
            {posts.map((post) => (
                <Link
                    key={post.slug}
                    to="/blogs/$slug"
                    params={{ slug: post.slug }}
                    className="note-row"
                >
                    <div className="note-row__face">
                        <Mascot
                            seed={post.title}
                            {...creatureFor(post.title)}
                            label="Poke this blobatar"
                        />
                    </div>
                    <div>
                        <h2 className="note-row__title">{post.title}</h2>
                        <p className="note-row__meta">
                            <FormattedDate date={post.pubDate} />
                            {" · "}
                            {post.readingTime}
                        </p>
                        <p className="note-row__desc">{post.description}</p>
                    </div>
                </Link>
            ))}

            {posts.length === 0 && (
                <p className="py-14 text-text-muted">Nothing here yet.</p>
            )}
        </div>
    );
}
