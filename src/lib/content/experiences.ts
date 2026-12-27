import { allExperiences } from "content-collections";

/** Roles grouped by employer. File names set the order of both. */
export function getEmployers() {
    const employers = new Map<string, typeof allExperiences>();
    const sorted = [...allExperiences].sort((a, b) => a.id.localeCompare(b.id));
    for (const role of sorted) {
        const roles = employers.get(role.location);
        if (roles) roles.push(role);
        else employers.set(role.location, [role]);
    }
    return [...employers].map(([location, roles]) => ({ location, roles }));
}

export type Employer = ReturnType<typeof getEmployers>[number];
