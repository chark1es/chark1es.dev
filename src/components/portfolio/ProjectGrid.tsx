import Arrow from "@/components/Arrow";
import Mascot from "@/components/Mascot";
import { creatureFor, type Shape, type Tone } from "@/lib/cast";
import type { Project } from "@/lib/content/projects";
import SkillChips from "./SkillChips";

interface PanelLook {
    panel: Tone;
    blob: Tone;
    shape: Shape;
}

const panelLooks: Record<string, PanelLook> = {
    pink: { panel: "pink", blob: "sky", shape: "cloud" },
    amber: { panel: "butter", blob: "coral", shape: "nub" },
};

const fallbackLook: PanelLook = {
    panel: "mint",
    blob: "coral",
    shape: "round",
};

function ProjectLinks({
    project,
    className,
}: {
    project: Project;
    className: string;
}) {
    if (!project.links?.length) return null;
    return (
        <div className={className}>
            {project.links.map(({ link }) => {
                const label = link.includes("github.com") ? "Source" : "Visit";
                return (
                    <a
                        key={link}
                        href={link}
                        className="tlink"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.projectName}: ${label.toLowerCase()}`}
                    >
                        {label}
                        <Arrow />
                    </a>
                );
            })}
        </div>
    );
}

function FeaturedProject({ project }: { project: Project }) {
    const { panel, blob, shape } =
        panelLooks[project.accent ?? ""] ?? fallbackLook;
    return (
        <article className="panel-wrap" data-tone={panel}>
            <div className="panel__blob">
                <Mascot
                    seed={project.projectName}
                    shape={shape}
                    tone={blob}
                    hover="surprised"
                    label={`Poke the ${project.projectName} blobatar`}
                />
            </div>

            <div className="panel">
                <img
                    src={project.logo}
                    alt=""
                    width="60"
                    height="60"
                    loading="lazy"
                    className="panel__logo"
                />
                <p className="panel__kind">
                    {project.projectCategory} · {project.years}
                </p>
                <h2 className="panel__title">{project.projectName}</h2>
                <p className="panel__tagline">{project.summary}</p>

                <div
                    className="panel__body markdown"
                    dangerouslySetInnerHTML={{ __html: project.html }}
                />

                <SkillChips skills={project.technologies} />
                <ProjectLinks project={project} className="panel__links" />
            </div>
        </article>
    );
}

function SmallProject({ project }: { project: Project }) {
    const { shape, tone } = creatureFor(project.projectName);
    return (
        <article className="more__item" data-tone={tone}>
            <div className="more__face">
                <Mascot
                    seed={project.projectName}
                    shape={shape}
                    tone={tone}
                    label={`Poke the ${project.projectName} blobatar`}
                />
            </div>
            <div className="min-w-0">
                <h3>{project.projectName}</h3>
                <p className="more__meta">
                    {project.projectRole} · {project.years}
                </p>
                <p>{project.summary}</p>
                <ProjectLinks project={project} className="more__links" />
            </div>
        </article>
    );
}

export default function ProjectGrid({
    featured,
    more,
}: {
    featured: Project[];
    more: Project[];
}) {
    return (
        <>
            <div className="features">
                {featured.map((project) => (
                    <FeaturedProject key={project.id} project={project} />
                ))}
            </div>

            {more.length > 0 && (
                <section className="more" aria-labelledby="more-title">
                    <h2 className="more__title" id="more-title">
                        Smaller ones
                    </h2>
                    {more.map((project) => (
                        <SmallProject key={project.id} project={project} />
                    ))}
                </section>
            )}
        </>
    );
}
