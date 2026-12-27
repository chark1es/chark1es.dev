import { createFileRoute } from "@tanstack/react-router";
import Cast from "@/components/Cast";
import StaticBlobatar from "@/components/StaticBlobatar";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_site/")({
    head: () =>
        seo({
            title: "Charles Nguyen, Software Engineer",
            description:
                "Charles Nguyen is a software engineer in San Diego who ships full-stack products: ChopChop, Aulora, and the systems behind ElitAxis and IEEE UCSD.",
            path: "/",
        }),
    component: Home,
});

function Home() {
    return (
        <div className="home">
            <StaticBlobatar
                name="giant one"
                shape="cloud"
                head="#15303a"
                mood="sleepy"
                className="home__giant home__giant--a on-dark"
            />
            <StaticBlobatar
                name="giant one"
                shape="cloud"
                head="#f3e9d1"
                eye="#e6dbbf"
                mood="sleepy"
                className="home__giant home__giant--a on-light"
            />
            <StaticBlobatar
                name="giant two"
                shape="round"
                head="#143039"
                mood="sleepy"
                className="home__giant home__giant--b on-dark"
            />
            <StaticBlobatar
                name="giant two"
                shape="round"
                head="#f1e6cb"
                eye="#e6dbbf"
                mood="sleepy"
                className="home__giant home__giant--b on-light"
            />

            <div className="container-x home__grid">
                <div className="home__copy">
                    <h1 className="home__title">
                        Hi, I'm <span className="scribble">Charles</span>.
                    </h1>
                    <p className="home__lede">
                        I'm a software engineer with a CS degree from UC San
                        Diego. I like building whole things: the app, the
                        backend, and the deploy script nobody asks about.
                    </p>
                    <p className="home__more">
                        Lately that means ElitAxis, ChopChop and Aulora. The
                        blob is me, more or less. Poke it, or wander over to one
                        of its friends.
                    </p>
                    <div className="home__actions">
                        <a className="btn" href="mailto:contact@chark1es.dev">
                            Say hi
                        </a>
                        <a
                            className="home__link"
                            href="https://github.com/chark1es"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                        </a>
                        <span className="home__status">Open to new roles</span>
                    </div>
                </div>

                <Cast />
            </div>
        </div>
    );
}
