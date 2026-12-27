interface Props {
    title?: string;
    description: string;
    variant?: "note" | "info";
}

export default function Alert({
    title = "Note",
    description,
    variant = "note",
}: Props) {
    return (
        <aside className="callout not-prose" role="note" data-variant={variant}>
            <div className="mt-0.5 shrink-0 text-note" aria-hidden="true">
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
            </div>
            <div className="callout-body min-w-0">
                <p className="callout-title">{title}</p>
                <p>{description}</p>
            </div>
        </aside>
    );
}
