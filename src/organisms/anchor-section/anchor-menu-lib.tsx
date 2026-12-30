"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, ListTree, X } from "lucide-react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { ButtonLib } from "@/atoms/button/button-lib";
import { SpanLib } from "@/atoms/span/span-lib";
import { cn } from "@/_core/utils/cn";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { useAnchorSection } from "@/organisms/anchor-section/anchor-section-provider";
import { AnchorNavLib } from "@/organisms/anchor-section/anchor-nav-lib";
import { AnchorSection } from "@/organisms/anchor-section/anchor.types";

/**
 * AnchorNavLib for small screens: a sticky bar that tells where you are, and
 * opens the table of contents in a panel at the bottom of the screen (modal
 * `<dialog>`: Escape, focus trapped; a tap outside closes it).
 */
export function AnchorMenuLib({ sections, label, className }: { sections: AnchorSection[]; label?: string; className?: string }) {
    const { activeId } = useAnchorSection();
    const labels = useLanaLabels();
    const title = label ?? labels.sections.navLabel;
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);

    const current = sections
        .flatMap((section) => [section, ...(section.children ?? []).map((child) => ({ ...child, parent: section.label }))])
        .find((entry) => entry.id === activeId);
    const parent = current && "parent" in current ? current.parent : undefined;

    const show = () => {
        setOpen(true);
        dialog.current?.showModal();
    };
    const close = () => dialog.current?.close();

    // The page does not scroll under the panel; the lock is also released if the bar disappears while open.
    useEffect(() => {
        if (!open) return;
        const node = dialog.current;
        // The bar is hidden on large screens: the modal panel must not stay open there.
        const large = window.matchMedia?.("(min-width: 1280px)");
        const onLarge = () => large?.matches && node?.close();
        large?.addEventListener("change", onLarge);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            large?.removeEventListener("change", onLarge);
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    return (
        <div className={cn("anchor-menu xl:hidden", className)}>
            <BareButtonLib className="anchor-menu__button" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
                <ListTree className="w-5 h-5 shrink-0" aria-hidden="true" />
                <SpanLib className="anchor-menu__current">
                    <SpanLib className="anchor-menu__eyebrow">{parent ?? title}</SpanLib>
                    <SpanLib className="anchor-menu__title">{current?.label ?? title}</SpanLib>
                </SpanLib>
                <ChevronDown className="w-5 h-5 shrink-0" aria-hidden="true" />
            </BareButtonLib>

            <dialog
                ref={dialog}
                className="anchor-menu__panel"
                aria-label={title}
                onClose={() => setOpen(false)}
                onClick={(e) => e.target === e.currentTarget && close()}
            >
                {open && (
                    <div className="anchor-menu__content">
                        <ButtonLib variant="tertiary" size="small" icon={X} ariaLabel={labels.common.close} className="anchor-menu__close" onClick={close} />
                        <AnchorNavLib sections={sections} label={title} onNavigate={close} />
                    </div>
                )}
            </dialog>
        </div>
    );
}
