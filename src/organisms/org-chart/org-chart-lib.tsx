"use client";

import React, { useId, useState } from "react";
import { cn } from "@/_core/utils/cn";
import { ChevronDown, ChevronRight } from "lucide-react";
import { safeHref } from "@/_core/utils/safe-href";
import { AvatarLib } from "@/atoms/avatar/avatar-lib";
import { ButtonLib } from "@/atoms/button/button-lib";
import { InfoTipLib } from "@/molecules/info-tip/info-tip-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { safeColor } from "@/_core/utils/safe-color";

export type OrgChartBadge = {
    label: string;
    /** Badge colors (e.g. a team's color). */
    background: string;
    color: string;
    /** Full label, as a tooltip and for screen readers. */
    title?: string;
};

export type OrgChartInfo = {
    /** What the bubble explains (e.g. "Treasury"), for the button's accessible name. */
    subject: string;
    content: React.ReactNode;
};

export type OrgChartNode = {
    id: string;
    title: string;
    subtitle?: string | null;
    /** Link to a detail page (e.g. a person's). */
    href?: string | null;
    /** Secondary note (e.g. "until 03/01/2026"). */
    note?: string | null;
    /** Avatar: photo when `src`, otherwise initials of `title`. Absent: no avatar. */
    avatar?: { src: string | null } | null;
    badge?: OrgChartBadge | null;
    /**
     * Info bubble (e.g. definition of the role): "i" icon after
     * a group label, or after a card's subtitle.
     */
    info?: OrgChartInfo | null;
    /**
     * `group`: plain group label (e.g. "Tech team"),
     * shown as a section heading rather than a card. `subtitle` there
     * becomes a discreet counter.
     */
    variant?: "card" | "group";
    children?: OrgChartNode[];
};

/**
 * `tree`: indented lists, top to bottom and left to right (default).
 * `pyramid`: each level centered under the previous one, leaves of the same
 * parent in a row; more visual, wider.
 */
export type OrgChartLayout = "tree" | "pyramid";

export type OrgChartLibProps = {
    className?: string;
    root: OrgChartNode;
    ariaLabel?: string;
    /** Shows "Expand all / Collapse all" above the tree. */
    showExpandControls?: boolean;
    /** Layout; without `onLayoutChange`, initial value of an internal state. */
    layout?: OrgChartLayout;
    /** Makes the layout controlled (e.g. kept from one tab to another by the page). */
    onLayoutChange?: (layout: OrgChartLayout) => void;
    /** Shows the "Tree / Pyramid" selector next to the buttons. */
    showLayoutToggle?: boolean;
    /**
     * Row placed above the buttons (e.g. tabs), with a fixed minimum
     * height. `null` or `false`: row reserved but empty, so the
     * buttons stay at the same height as a neighboring view that has one.
     * Absent (`undefined`): no row.
     */
    toolbar?: React.ReactNode;
    /** Attributes of the tree container alone (e.g. `tabPanelProps` when `toolbar` holds the tabs). */
    treeProps?: React.HTMLAttributes<HTMLDivElement>;
};

/** Beyond this number, children without descendants are shown in a compact grid. */
const GRID_THRESHOLD = 3;

function NodeCard({ node, isRoot }: { node: OrgChartNode; isRoot?: boolean }) {
    const title = safeHref(node.href)
        ? <a href={safeHref(node.href)} className="org-chart-lib__title" title={node.title}>{node.title}</a>
        : <span className="org-chart-lib__title" title={node.title}>{node.title}</span>;
    return (
        <div className={`org-chart-lib__card${isRoot ? " org-chart-lib__card--root" : ""}`}>
            {node.avatar && <AvatarLib src={node.avatar.src ?? undefined} name={node.title} size="small" alt="" />}
            <div className="org-chart-lib__text">
                {title}
                {node.subtitle && (
                    <span className="org-chart-lib__subtitle-row">
                        <span className="org-chart-lib__subtitle" title={node.subtitle}>{node.subtitle}</span>
                        {node.info && <NodeInfo info={node.info} />}
                    </span>
                )}
                {!node.subtitle && node.info && <NodeInfo info={node.info} />}
                {node.note && <span className="org-chart-lib__note">{node.note}</span>}
            </div>
            {/* Always in the top-right corner of the card, whatever the name length. */}
            {node.badge && (
                <span
                    className="org-chart-lib__badge"
                    style={{ backgroundColor: safeColor(node.badge.background), color: safeColor(node.badge.color) }}
                    title={node.badge.title}
                >
                    {node.badge.title
                        ? <><span aria-hidden="true">{node.badge.label}</span><span className="sr-only">{node.badge.title}</span></>
                        : node.badge.label}
                </span>
            )}
        </div>
    );
}

/** Group label: a section heading, not a card. */
function GroupLabel({ node }: { node: OrgChartNode }) {
    return (
        <div className="org-chart-lib__group">
            <span className="org-chart-lib__group-title">{node.title}</span>
            {node.subtitle && <span className="org-chart-lib__group-count">{node.subtitle}</span>}
            {node.info && <NodeInfo info={node.info} />}
        </div>
    );
}

function NodeInfo({ info }: { info: OrgChartInfo }) {
    return <InfoTipLib subject={info.subject}>{info.content}</InfoTipLib>;
}

/** A node and, if any, its collapsible children (open by default). */
function Branch({ node, isRoot, defaultOpen }: { node: OrgChartNode; isRoot?: boolean; defaultOpen: boolean }) {
    const [open, setOpen] = useState(defaultOpen);
    const children = node.children ?? [];
    const childrenId = useId();

    return (
        <>
            <div className={`org-chart-lib__row${node.variant === "group" ? " org-chart-lib__row--group" : ""}`}>
                {children.length > 0 && <ToggleButton open={open} childrenId={childrenId} title={node.title} onClick={() => setOpen((o) => !o)} />}
                {node.variant === "group" ? <GroupLabel node={node} /> : <NodeCard node={node} isRoot={isRoot} />}
            </div>
            {children.length > 0 && open && <Children id={childrenId} nodes={children} defaultOpen={defaultOpen} />}
        </>
    );
}

function Children({ id, nodes, defaultOpen }: { id: string; nodes: OrgChartNode[]; defaultOpen: boolean }) {
    const allLeaves = nodes.every((n) => !n.children?.length);
    if (allLeaves && nodes.length > GRID_THRESHOLD) {
        return (
            <ul id={id} className="org-chart-lib__children org-chart-lib__children--grid">
                {nodes.map((n) => <li key={n.id} className="org-chart-lib__item"><NodeCard node={n} /></li>)}
            </ul>
        );
    }
    return (
        <ul id={id} className="org-chart-lib__children">
            {nodes.map((n) => (
                <li key={n.id} className="org-chart-lib__item">
                    <Branch node={n} defaultOpen={defaultOpen} />
                </li>
            ))}
        </ul>
    );
}

/** Collapse button of a branch (both layouts). */
function ToggleButton({ open, childrenId, title, onClick }: { open: boolean; childrenId: string; title: string; onClick: () => void }) {
    const l = useLanaLabels().orgChart;
    return (
        <button
            type="button"
            className="org-chart-lib__toggle"
            aria-expanded={open}
            aria-controls={childrenId}
            aria-label={open ? l.collapse(title) : l.expand(title)}
            onClick={onClick}
        >
            {open ? <ChevronDown size={16} aria-hidden="true" /> : <ChevronRight size={16} aria-hidden="true" />}
        </button>
    );
}

/** Pyramid: the node centered, then its children below, joined by a vertical line. */
function PyramidBranch({ node, isRoot, defaultOpen }: { node: OrgChartNode; isRoot?: boolean; defaultOpen: boolean }) {
    const [open, setOpen] = useState(defaultOpen);
    const children = node.children ?? [];
    const childrenId = useId();

    return (
        <div className="org-chart-lib__pyr-node">
            <div className="org-chart-lib__pyr-head">
                {node.variant === "group" ? <GroupLabel node={node} /> : <NodeCard node={node} isRoot={isRoot} />}
                {children.length > 0 && <ToggleButton open={open} childrenId={childrenId} title={node.title} onClick={() => setOpen((o) => !o)} />}
            </div>
            {children.length > 0 && open && (
                <>
                    <span className="org-chart-lib__pyr-stem" aria-hidden="true" />
                    <PyramidChildren id={childrenId} nodes={children} defaultOpen={defaultOpen} />
                </>
            )}
        </div>
    );
}

/** Leaves of the same parent: a centered row. Otherwise: subtrees stacked on the central axis. */
function PyramidChildren({ id, nodes, defaultOpen }: { id: string; nodes: OrgChartNode[]; defaultOpen: boolean }) {
    const allLeaves = nodes.every((n) => !n.children?.length);
    return (
        <ul id={id} className={`org-chart-lib__pyr-children org-chart-lib__pyr-children--${allLeaves ? "row" : "stack"}`}>
            {nodes.map((n) => (
                <li key={n.id} className="org-chart-lib__pyr-item">
                    {allLeaves
                        ? (n.variant === "group" ? <GroupLabel node={n} /> : <NodeCard node={n} />)
                        : <PyramidBranch node={n} defaultOpen={defaultOpen} />}
                </li>
            ))}
        </ul>
    );
}

const LAYOUTS: OrgChartLayout[] = ["tree", "pyramid"];

/**
 * Org chart: a hierarchical tree as nested lists (readable by
 * screen readers). Two layouts: `tree` (indented lists joined by
 * connectors; a long list of leaves, e.g. twelve secretaries, in a compact
 * grid) and `pyramid` (levels centered one under another). Each
 * branch collapses and expands (open by default).
 */
export function OrgChartLib({ className,
    root,
    ariaLabel,
    showExpandControls = false,
    layout: layoutProp = "tree",
    onLayoutChange,
    showLayoutToggle = false,
    toolbar,
    treeProps,
}: OrgChartLibProps) {
    // Changing the key remounts the tree: every branch takes the requested state.
    const [state, setState] = useState({ open: true, version: 0 });
    const [layoutInterne, setLayoutInterne] = useState<OrgChartLayout>(layoutProp);
    const layout = onLayoutChange ? layoutProp : layoutInterne;
    const changeLayout = onLayoutChange ?? setLayoutInterne;
    const showButtons = showExpandControls || showLayoutToggle;
    const l = useLanaLabels().orgChart;

    return (
        <div className={cn(`org-chart-lib org-chart-lib--${layout}`, className)} role="group" aria-label={ariaLabel ?? root.title}>
            {(showButtons || toolbar !== undefined) && (
                <div className="org-chart-lib__controls">
                    {toolbar !== undefined && <div className="org-chart-lib__toolbar">{toolbar}</div>}
                    {showButtons && (
                        <div className="org-chart-lib__buttons">
                            {showExpandControls && (
                                <>
                                    <ButtonLib text={l.expandAll} size="small" variant="tertiary" onClick={() => setState((s) => ({ open: true, version: s.version + 1 }))} />
                                    <ButtonLib text={l.collapseAll} size="small" variant="tertiary" onClick={() => setState((s) => ({ open: false, version: s.version + 1 }))} />
                                </>
                            )}
                            {showLayoutToggle && (
                                <div className="org-chart-lib__layout" role="group" aria-label={l.layoutGroup}>
                                    {LAYOUTS.map((id) => (
                                        <button
                                            key={id}
                                            type="button"
                                            className={`org-chart-lib__layout-btn${layout === id ? " org-chart-lib__layout-btn--active" : ""}`}
                                            aria-pressed={layout === id}
                                            onClick={() => changeLayout(id)}
                                        >
                                            {l.layouts[id]}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
            <div {...treeProps}>
                {layout === "pyramid"
                    ? <PyramidBranch key={state.version} node={root} isRoot defaultOpen={state.open} />
                    : <Branch key={state.version} node={root} isRoot defaultOpen={state.open} />}
            </div>
        </div>
    );
}
