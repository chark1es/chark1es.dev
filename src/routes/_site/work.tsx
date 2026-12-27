import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/PageHeader";
import ExperienceList from "@/components/portfolio/ExperienceList";
import { FRIENDS } from "@/lib/cast";
import { seo } from "@/lib/seo";

const me = FRIENDS.work;

export const Route = createFileRoute("/_site/work")({
    loader: async () => {
        const { getEmployers } = await import("@/lib/content/experiences");
        return getEmployers();
    },
    head: () =>
        seo({
            title: "Work · Charles Nguyen",
            description:
                "Charles Nguyen's software engineering work across ElitAxis LLC, IEEE UCSD, HDSI Lab 3.0, Chadwick School, and Ralphs.",
            path: "/work/",
        }),
    component: Work,
});

function Work() {
    return (
        <div className="container-x page" data-tone={me.tone}>
            <PageHeader
                title="Work"
                mascot={{
                    ...me,
                    hover: "wink",
                    label: "Poke the work blobatar",
                }}
            >
                <p>
                    Mostly software, some teaching, and a few years behind a
                    register. I like owning the whole thing: the code, the
                    people who use it, and getting it out the door.
                </p>
            </PageHeader>

            <ExperienceList employers={Route.useLoaderData()} />
        </div>
    );
}
