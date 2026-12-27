import { blobatar } from "blobatar";
import { INK, look, type Shape, type Tone } from "@/lib/cast";
import { MOODS, type Mood } from "./moods";

interface Props {
    name: string;
    shape: Shape;
    tone?: Tone;
    /** Overrides the tone with a raw colour, for tone-on-tone scenery. */
    head?: string;
    eye?: string;
    mood?: Mood;
    className?: string;
}

/** A creature that doesn't move or react: the header mark, the giants. */
export default function StaticBlobatar({
    name,
    shape,
    tone = "coral",
    head,
    eye = INK,
    mood = "idle",
    className,
}: Props) {
    const { traits, palette } = look(shape, tone);
    const svg = blobatar(name, {
        background: false,
        traits,
        palette: { head: head ?? palette.head, eye },
        expression: MOODS[mood],
    });

    return (
        <span
            className={`blobatar ${className ?? ""}`}
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: svg }}
        />
    );
}
