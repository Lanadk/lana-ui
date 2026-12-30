"use client";

import React from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { SpanLib } from "@/atoms/span/span-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

type Props = {
    page: number;
    pageCount: number;
    total?: number;
    loading?: boolean;

    onPrevAction: () => void;
    onNextAction: () => void;
    /** Shows "First" when given. */
    onFirstAction?: () => void;
    /** Shows "Last" when given. */
    onLastAction?: () => void;
    className?: string;
};

export function TablePaginationLib({
                                       page,
                                       pageCount,
                                       total,
                                       loading,
                                       onPrevAction,
                                       onNextAction,
                                       onFirstAction,
                                       onLastAction,
                                       className,
                                   }: Props) {
    const l = useLanaLabels().table;
    const atStart = page <= 1 || !!loading;
    const atEnd = page >= pageCount || !!loading;
    return (
        <div className={cn("table-pagination", className)}>
            {onFirstAction && (
                <ButtonLib
                    text={l.first}
                    size="small"
                    variant="secondary"
                    onClick={onFirstAction}
                    type="button"
                    disabled={atStart}
                />
            )}
            <ButtonLib
                text={l.previous}
                size="small"
                variant="secondary"
                onClick={onPrevAction}
                type="button"
                disabled={atStart}
            />

            <SpanLib className="table-pagination__info">
                {l.pageInfo(page, pageCount)}
                {typeof total === "number" ? l.totalInfo(total) : ""}
                {loading ? l.loadingInfo : ""}
            </SpanLib>

            <ButtonLib
                text={l.next}
                size="small"
                variant="secondary"
                onClick={onNextAction}
                type="button"
                disabled={atEnd}
            />

            {onLastAction && (
                <ButtonLib
                    text={l.last}
                    size="small"
                    variant="secondary"
                    onClick={onLastAction}
                    type="button"
                    disabled={atEnd}
                />
            )}
        </div>
    );
}