import { defineCollection, defineConfig } from "@content-collections/core";
import { slug } from "github-slugger";
import getReadingTime from "reading-time";
import { z } from "zod";
import { getExcerpt } from "./src/lib/content/excerpt";
import { renderMarkdown } from "./src/lib/content/render";

const skillSchema = z.object({
    skill: z.string(),
    skillLogo: z.string(),
});

const linkSchema = z.object({
    link: z.string(),
    linkLogo: z.string(),
});

const blogs = defineCollection({
    name: "blogs",
    directory: "src/content/blogs",
    include: "[^_]*.mdx",
    schema: z.object({
        content: z.string(),
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: z.string().optional(),
        tags: z.array(z.string()).default(["others"]),
        author: z.string().optional(),
        draft: z.boolean().optional(),
        featured: z.boolean().optional(),
    }),
    transform: async ({ _meta, content, ...data }, { skip }) => {
        // Drafts never reach the site: no page, listing, feed or social card.
        if (data.draft) return skip("draft");
        return {
            ...data,
            slug: slug(_meta.path),
            /** Counts the source, code included. Shown in the listing. */
            sourceReadingTime: getReadingTime(content).text,
            ...(await renderMarkdown(content, "mdx")),
        };
    },
});

const experiences = defineCollection({
    name: "experiences",
    directory: "src/content/experiences",
    include: "**/*.md",
    schema: z.object({
        content: z.string(),
        location: z.string(),
        position: z.string(),
        years: z.string(),
        logo: z.string().optional(),
        logoWidth: z.number().optional(),
        logoHeight: z.number().optional(),
        skillType: z.string().optional(),
        skills: z.array(skillSchema).optional(),
    }),
    transform: async ({ _meta, content, ...data }) => ({
        ...data,
        id: slug(_meta.path),
        html: (await renderMarkdown(content, "md")).html,
        ...getExcerpt(content, 210),
    }),
});

const projects = defineCollection({
    name: "projects",
    directory: "src/content/projects",
    include: "**/*.md",
    schema: z.object({
        content: z.string(),
        projectName: z.string(),
        projectRole: z.string(),
        projectTeamSize: z.string(),
        projectCompany: z.string(),
        projectCategory: z.string(),
        years: z.string(),
        logo: z.string(),
        logoWidth: z.number().optional(),
        logoHeight: z.number().optional(),
        tagline: z.string().optional(),
        featured: z.boolean().optional(),
        accent: z.string().optional(),
        technologies: z.array(skillSchema).optional(),
        links: z.array(linkSchema).optional(),
    }),
    transform: async ({ _meta, content, ...data }) => ({
        ...data,
        id: slug(_meta.path),
        html: (await renderMarkdown(content, "md")).html,
        summary: data.tagline ?? getExcerpt(content, 180).excerpt,
    }),
});

export default defineConfig({ content: [blogs, experiences, projects] });
