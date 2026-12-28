function getPlainText(markdown: string) {
    return markdown
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/^#{1,6}\s+/gm, "")
        .replace(/^[-*+]\s+/gm, "")
        .replace(/[*_~>]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

export function getExcerpt(markdown: string, maxLength: number) {
    const text = getPlainText(markdown);
    if (text.length <= maxLength) return { excerpt: text, isTruncated: false };

    const truncated = text.slice(0, maxLength);
    const lastSpace = truncated.lastIndexOf(" ");
    return {
        excerpt: `${truncated.slice(0, lastSpace > 0 ? lastSpace : maxLength)}…`,
        isTruncated: true,
    };
}
