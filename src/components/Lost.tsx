import { Link, type ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import Mascot from "./Mascot";

function Lost({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="container-x page">
            <div className="lost">
                <div className="lost__face">
                    <Mascot
                        seed="lost"
                        shape="triangle"
                        tone="pink"
                        rest="sad"
                        hover="unsure"
                        pokes={["scared", "surprised", "sad"]}
                        label="Poke the lost blobatar"
                    />
                </div>
                <h1 className="text-[clamp(3rem,9vw,6rem)] font-extrabold leading-none tracking-tight">
                    {title}
                </h1>
                {children}
            </div>
        </div>
    );
}

const text = "max-w-md text-[1.15rem] text-text-muted";

export function NotFound() {
    return (
        <Lost title="Nothing here.">
            <p className={text}>
                I looked everywhere. Either this page moved or it never existed,
                and the blob is taking it personally.
            </p>
            <Link to="/" className="btn mt-2">
                Back home
            </Link>
        </Lost>
    );
}

/** Mostly seen when a page's script fails to load, so it offers a reload. */
export function ErrorPage({ error }: ErrorComponentProps) {
    console.error(error);
    return (
        <Lost title="That broke.">
            <p className={text}>
                Something went wrong loading this page. Trying again usually
                sorts it out.
            </p>
            <button
                type="button"
                className="btn mt-2"
                onClick={() => window.location.reload()}
            >
                Try again
            </button>
        </Lost>
    );
}
