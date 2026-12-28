import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/PageHeader";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import { FRIENDS } from "@/lib/cast";
import { seo } from "@/lib/seo";

const me = FRIENDS.projects;

export const Route = createFileRoute("/_site/projects")({
    loader: async () => {
        const { getProjects } = await import("@/lib/content/projects");
        return getProjects();
    },
    head: () =>
        seo({
            title: "Projects · Charles Nguyen",
            description:
                "ChopChop, Aulora, and the products Charles Nguyen designed and shipped end to end.",
            path: "/projects/",
        }),
    component: Projects,
});

function Projects() {
    return (
        <div className="container-x page" data-tone={me.tone}>
            <PageHeader
                title="Projects"
                mascot={{
                    ...me,
                    hover: "surprised",
                    label: "Poke the projects blobatar",
                }}
            >
                <p>
                    Things I built from the first commit to the release
                    pipeline. ChopChop and Aulora are mine alone; the smaller
                    ones are for communities I'm part of.
                </p>
            </PageHeader>

            <ProjectGrid {...Route.useLoaderData()} />
        </div>
    );
}
