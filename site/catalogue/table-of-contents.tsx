import { useEffect, useState } from "react";
import { decodeHash } from "@/_core/utils/decode-hash";

type Heading = { id: string; text: string; level: string };

/** Headings of the page marked `data-toc`. The examples load after the page: the list follows the content. */
export function TableOfContents({ page }: { page: string }) {
    const [headings, setHeadings] = useState<Heading[]>([]);
    const [active, setActive] = useState("");

    useEffect(() => {
        const content = document.getElementById("content")!;
        let targetReached = false;
        let previous = "";
        const read = () => {
            const found = [...content.querySelectorAll<HTMLElement>("[data-toc]")].map((heading) => ({
                id: heading.id, text: heading.textContent ?? "", level: heading.tagName,
            }));
            // An example that changes also triggers the observer.
            const key = found.map(({ id }) => id).join();
            if (key === previous) return;
            previous = key;
            setHeadings(found);
            const target = decodeHash(window.location.hash);
            if (!targetReached && found.some(({ id }) => id === target)) {
                targetReached = true;
                document.getElementById(target)?.scrollIntoView();
            }
        };
        read();
        const observer = new MutationObserver(read);
        observer.observe(content, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [page]);

    useEffect(() => {
        const update = () => {
            const passed = headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 140);
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            setActive((atBottom && window.scrollY > 0 ? headings.at(-1) : passed.at(-1) ?? headings[0])?.id ?? "");
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, [headings]);

    return (
        <aside className="site-toc">
            {headings.length > 1 && (
                <nav aria-label="On this page">
                    <h2>On this page</h2>
                    <ul>
                        {headings.map(({ id, text, level }) => (
                            <li key={id} className={level === "H3" ? "site-toc__sub" : undefined}>
                                <a href={`#${id}`} aria-current={id === active ? "location" : undefined}>{text}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </aside>
    );
}
