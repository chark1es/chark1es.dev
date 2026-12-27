import { allProjects } from "content-collections";

/** Latest first, going by the number in the file name. */
export function getProjects() {
    const sorted = [...allProjects].sort((a, b) => b.id.localeCompare(a.id));
    return {
        featured: sorted.filter((project) => project.featured),
        more: sorted.filter((project) => !project.featured),
    };
}

export type Project = ReturnType<typeof getProjects>["featured"][number];
