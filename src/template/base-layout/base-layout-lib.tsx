import React from "react";
import { cn } from "@/_core/utils/cn";

interface BaseLayoutLibProps {
    className?: string;
    children: React.ReactNode;
    /** No margins on mobile (edge-to-edge content), usual margins from `sm` on */
    bleedOnMobile?: boolean;
}

export const BaseLayoutLib: React.FC<BaseLayoutLibProps> = ({ className, children, bleedOnMobile = false }) => {
    const padding = bleedOnMobile ? "sm:px-6 sm:py-6 lg:px-8 lg:py-10" : "px-4 py-6 sm:px-6 lg:px-8 lg:py-10";
    return (
        <div className={cn("min-h-screen bg-main", className)}>
            <div className={`mx-auto max-w-screen-2xl ${padding}`}>
                {children}
            </div>
        </div>
    );
};

/** @deprecated Renamed `BaseLayoutLib`. */
export const BaseLayout = BaseLayoutLib;
