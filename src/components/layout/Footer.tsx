const socials = [
    { label: "GitHub", href: "https://github.com/chark1es", external: true },
    { label: "Email", href: "mailto:contact@chark1es.dev" },
    { label: "RSS", href: "/rss.xml" },
];

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container-x footer-inner">
                {/* The page may have been built last year. */}
                <span suppressHydrationWarning>
                    © {new Date().getFullYear()} Charles Nguyen. Faces by{" "}
                    <a
                        href="https://blobatar.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        blobatar
                    </a>
                    .
                </span>
                <nav aria-label="Social">
                    {socials.map(({ label, href, external }) => (
                        <a
                            key={label}
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            </div>
        </footer>
    );
}
