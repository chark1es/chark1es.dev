import type { ComponentProps, ReactNode } from "react";
import Mascot from "./Mascot";

interface Props {
    title: string;
    mascot: ComponentProps<typeof Mascot>;
    className?: string;
    children?: ReactNode;
}

/** Big title with the page's creature at the right. */
export default function PageHeader({
    title,
    mascot,
    className = "",
    children,
}: Props) {
    return (
        <header className={`page-head ${className}`}>
            <div className="page-head__text">
                <h1>{title}</h1>
                {children}
            </div>
            <div className="page-head__friend">
                <Mascot {...mascot} />
            </div>
        </header>
    );
}
