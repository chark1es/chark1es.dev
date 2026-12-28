import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Mascot from "@/components/Mascot";
import { creatureFor } from "@/lib/cast";
import type { Employer } from "@/lib/content/experiences";
import SkillChips from "./SkillChips";

/**
 * Without scripts the button can't work, so show the full entries instead.
 * Tailwind hides `[hidden]` with an `!important` rule in its base layer, which
 * only an `!important` rule in an earlier layer can override.
 */
const NO_SCRIPT_CSS = `
@layer theme { .role__full[hidden] { display: block !important; } }
.role:has(.role__full) .role__summary, .more-toggle { display: none; }
`;

function Role({ role }: { role: Employer["roles"][number] }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const fullId = `role-${role.id}`;

    const toggle = () => {
        flushSync(() => setOpen(!open));
        // Closing from the bottom of a long entry would strand the reader
        // below the shorter section, so bring it back into view.
        if (open)
            ref.current?.scrollIntoView({
                block: "nearest",
                behavior: "smooth",
            });
    };

    return (
        <div className="role" ref={ref}>
            <div className="role__head">
                <span className="role__title">{role.position}</span>
                <span className="role__years">{role.years}</span>
            </div>

            <p className="role__summary" hidden={open}>
                {role.excerpt}
            </p>

            {/* The button stays below the text: opening swaps the excerpt for
                the full entry above it, closing puts the excerpt back. */}
            {role.isTruncated && (
                <>
                    <div
                        className="role__full markdown"
                        id={fullId}
                        hidden={!open}
                        dangerouslySetInnerHTML={{ __html: role.html }}
                    />
                    <button
                        type="button"
                        className="more-toggle"
                        aria-expanded={open}
                        aria-controls={fullId}
                        onClick={toggle}
                    >
                        {open ? "Show less" : "Read the long version"}
                    </button>
                </>
            )}

            <SkillChips skills={role.skills} />
        </div>
    );
}

export default function ExperienceList({
    employers,
}: {
    employers: Employer[];
}) {
    return (
        <>
            <div className="orgs">
                {employers.map(({ location, roles }) => {
                    const { shape, tone } = creatureFor(location);
                    const current = roles.some(({ years }) =>
                        /present|now/i.test(years),
                    );
                    return (
                        <article
                            key={location}
                            className="org"
                            data-tone={tone}
                        >
                            <div className="org__face">
                                <Mascot
                                    seed={location}
                                    shape={shape}
                                    tone={tone}
                                    label={`Poke the ${location} blobatar`}
                                />
                            </div>

                            <div className="min-w-0">
                                <h2 className="org__name">
                                    {location}
                                    {current && (
                                        <span className="sticker">
                                            right now
                                        </span>
                                    )}
                                </h2>

                                <div className="org__roles">
                                    {roles.map((role) => (
                                        <Role key={role.id} role={role} />
                                    ))}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
            <noscript>
                <style dangerouslySetInnerHTML={{ __html: NO_SCRIPT_CSS }} />
            </noscript>
        </>
    );
}
