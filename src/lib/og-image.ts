/** File name of a post's generated social card, served from the site root. */
export const ogImageFile = (title: string) =>
    `${title.replace(/\s+/g, "-").toLowerCase()}.png`;
