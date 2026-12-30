import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export type KpiBarCardItem = {
    label: string;
    value: number;
    displayValue?: string;
    color?: string;
};

type KpiBarCardLibProps = {
    title?: string;
    items: KpiBarCardItem[];
    /**
     * Base value of the bars.
     * Default: 100
     */
    maxValue?: number;
    /**
     * Text shown at the bottom of the card
     */
    footer?: string;
    /**
     * If true, a separator is shown before the footer
     */
    showFooterDivider?: boolean;
    className?: string;
};

export const KpiBarCardLib: React.FC<KpiBarCardLibProps> = ({
                                                                title,
                                                                items,
                                                                maxValue = 100,
                                                                footer,
                                                                showFooterDivider = true,
                                                                className,
                                                            }) => {
    const safeMax = maxValue <= 0 ? 100 : maxValue;

    return (
        <div className={cn("border border-main rounded-lg bg-surface-2 p-5", className)}>
            {title && (
                <h3 className="text-sm font-bold uppercase tracking-wide mb-5">
                    {title}
                </h3>
            )}

            <div className="flex flex-col gap-4">
                {items.map((item, index) => {
                    const percentage = Math.max(0, Math.min((item.value / safeMax) * 100, 100));

                    return (
                        // The label comes first, the bar is capped at 35% of the row (≈ 140 px on a wide card),
                        // the value takes its own width: the row fits in the card even on a small screen (320 px).
                        <div key={`${item.label}-${index}`} className="grid grid-cols-[minmax(0,1fr)_minmax(2.5rem,35%)_auto] items-center gap-3 sm:gap-4">
                            <span className="text-sm font-medium break-words">
                                {item.label}
                            </span>

                            <div className="h-2 w-full rounded-full bg-surface-3 overflow-hidden">
                                <div
                                    className="h-full rounded-full"
                                    style={{
                                        width: `${percentage}%`,
                                        backgroundColor: safeColor(item.color) ?? "var(--lana-accent)",
                                    }}
                                />
                            </div>

                            <span className="min-w-8 text-sm font-semibold text-right tabular-nums">
                                {item.displayValue ?? item.value}
                            </span>
                        </div>
                    );
                })}
            </div>

            {footer && (
                <>
                    {showFooterDivider && (
                        <div className="my-5 border-t border-main" />
                    )}
                    <p className="text-sm text-subtitle-accent">{footer}</p>
                </>
            )}
        </div>
    );
};