"use client";

import React from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { SpanLib } from "@/atoms/span/span-lib";
import {ExportFormat} from "@/_core/export/export.types";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";


type TableExportActionsLibProps = {
    title?: string;

    exportEnabled?: boolean;
    /** Export in progress: both buttons are disabled. */
    exporting?: boolean;

    onExportAction?: (format: ExportFormat) => void;

    // optional: show a hint (e.g. "Export: all filtered results")
    hint?: string;
    className?: string;
};

export const TableExportActionsLib: React.FC<TableExportActionsLibProps> = ({
                                                              title,
                                                              exportEnabled = true,
                                                              exporting = false,
                                                              onExportAction,
                                                              hint,
                                                              className,
                                                          }) => {
    const labels = useLanaLabels().table;
    if (!title && !exportEnabled && !hint) return null;

    return (
        <div className={cn("table-actions", className)}>
            <div className="table-actions__left">
                {title && <SpanLib className="table-actions__title">{title}</SpanLib>}
                {hint && <SpanLib className="table-actions__hint">{hint}</SpanLib>}
            </div>

            {exportEnabled && onExportAction && (
                <div className="table-actions__right">
                    <ButtonLib
                        text={exporting ? `${labels.exporting} CSV` : labels.exportCsv}
                        disabled={exporting}
                        size="small"
                        variant="secondary"
                        type="button"
                        onClick={() => onExportAction("csv")}
                    />
                    <ButtonLib
                        text={exporting ? `${labels.exporting} JSON` : labels.exportJson}
                        disabled={exporting}
                        size="small"
                        variant="tertiary"
                        type="button"
                        onClick={() => onExportAction("json")}
                    />
                </div>
            )}
        </div>
    );
};

/** @deprecated Renamed `TableExportActionsLib`. */
export const TableExportActions = TableExportActionsLib;
