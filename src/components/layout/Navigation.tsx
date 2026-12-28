import { Link, linkOptions, useLocation } from "@tanstack/react-router";
import StaticBlobatar from "@/components/StaticBlobatar";
import ThemeToggle from "./ThemeToggle";

const links = [
    { tone: "butter", label: "Work", link: linkOptions({ to: "/work" }) },
    { tone: "mint", label: "Projects", link: linkOptions({ to: "/projects" }) },
    { tone: "sky", label: "Writing", link: linkOptions({ to: "/blogs" }) },
];

export default function Navigation() {
    const isHome = useLocation({ select: ({ pathname }) => pathname === "/" });

    return (
        <header className="masthead">
            <div className="container-x masthead__row">
                <Link
                    to="/"
                    activeOptions={{ exact: true }}
                    className="masthead__brand"
                    aria-label="chark1es.dev, home"
                >
                    <StaticBlobatar
                        name="Charles Nguyen"
                        shape="organic"
                        tone="coral"
                        className="masthead__face"
                    />
                    <span>
                        chark1es<em>.dev</em>
                    </span>
                </Link>

                <div className="masthead__right">
                    {isHome ? (
                        <a
                            className="masthead__mail"
                            href="mailto:contact@chark1es.dev"
                        >
                            contact@chark1es.dev
                        </a>
                    ) : (
                        <nav className="masthead__nav" aria-label="Main">
                            {links.map(({ tone, label, link }) => (
                                // Sets aria-current="page" on the section and
                                // everything under it.
                                <Link
                                    key={label}
                                    {...link}
                                    className="masthead__link"
                                    data-tone={tone}
                                >
                                    {label}
                                </Link>
                            ))}
                            <Link
                                to="/pdfs/my_resume"
                                className="masthead__link"
                                data-tone="pink"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Résumé
                            </Link>
                        </nav>
                    )}

                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
