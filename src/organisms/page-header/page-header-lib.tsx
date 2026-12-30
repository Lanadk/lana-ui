import React from 'react';
import { LucideIcon } from 'lucide-react';
import { IconType } from 'react-icons';
import { PageHeaderCollapsibleSubtitleLib } from './page-header-collapsible-subtitle-lib';
import { cn } from "@/_core/utils/cn";

export interface PageHeaderProps {
    /** Page title */
    title: string;
    /** (optional) Subtitle / description */
    subtitle?: string;
    /** (optional) Icon shown to the left of the title (same style as AnchorSectionBlockLib) */
    icon?: LucideIcon | IconType;
    /** (optional) Extra CSS class to customize the header style */
    className?: string;
    /** (optional) On phones, subtitle clamped to two lines with "Read more" (list pages: the list first) */
    collapsible?: boolean;
    /** (optional, with `collapsible`) Content revealed with the expanded subtitle, on phones only */
    collapsibleMore?: React.ReactNode;
}

export const PageHeaderLib: React.FC<PageHeaderProps> = ({
                                                          title,
                                                          subtitle,
                                                          icon: Icon,
                                                          className,
                                                          collapsible = false,
                                                          collapsibleMore,
                                                      }) => {
    return (
        <div className={cn("mb-4 sm:mb-8", className)}>
            <div className="flex items-start gap-3">
                {Icon && (
                    <div
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                        style={{ backgroundColor: "var(--lana-surface-3)" }}
                    >
                        <Icon className="h-4 w-4" style={{ color: "var(--lana-accent)" }} />
                    </div>
                )}
                <div className="min-w-0">
                    <h2 className="page-header-lib__title">{title}</h2>
                    {subtitle && (collapsible ? (
                        <PageHeaderCollapsibleSubtitleLib more={collapsibleMore}>{subtitle}</PageHeaderCollapsibleSubtitleLib>
                    ) : (
                        <p className="page-header-lib__subtitle mt-2">{subtitle}</p>
                    ))}
                </div>
            </div>
        </div>
    );
};
