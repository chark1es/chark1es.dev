import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pdfs/my_resume")({
    head: () => ({
        ...seo({
            title: "My Resume",
            description: "A pdf file of my resume",
            path: "/pdfs/my_resume/",
            url: "https://chark1es.dev/pdfs/my-resume",
            image: "/images/derp.png",
        }),
        styles: [{ children: "iframe { width: 100%; height: 100vh; }" }],
    }),
    component: () => <iframe src="/pdfs/my_resume.pdf" />,
});
