import React from "react";
import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";

/** Header of a page layout: a custom `header`, or at least a `title`. */
export type LayoutHeaderProps = {
    /** Subtitle shown in the PageHeaderLib (without `header`) */
    subtitle?: string;
    /** On phones, subtitle clamped to two lines with "Read more" (see PageHeaderLib) */
    collapsibleSubtitle?: boolean;
} & (
    | {
        /** Custom header, shown instead of the title and subtitle */
        header: NonNullable<React.ReactNode>;
        title?: string;
    }
    | {
        header?: undefined;
        /** Title shown in the PageHeaderLib */
        title: string;
    }
);

/** Header block shared by AnchorLayoutLib and TabLayoutLib. */
export function LayoutHeaderLib(props: LayoutHeaderProps) {
    if (props.header != null) return <>{props.header}</>;
    return (
        <div className="border-b border-main pb-2 mb-4 sm:pb-6 sm:mb-8">
            <PageHeaderLib title={props.title} subtitle={props.subtitle} collapsible={props.collapsibleSubtitle} />
        </div>
    );
}
