/** Points up and right, for links that leave the site. */
export default function Arrow() {
    return (
        <svg
            className="arrow arrow--up-right"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M3.5 10.5L10.5 3.5" />
            <path d="M4.5 3.5h6v6" />
        </svg>
    );
}
