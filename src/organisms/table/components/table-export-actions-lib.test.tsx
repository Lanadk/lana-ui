import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { TableExportActionsLib } from "@/organisms/table/components/table-export-actions-lib";

describe("TableExportActionsLib", () => {
    it("exports in the format of the button", () => {
        const onExportAction = jest.fn();
        render(<TableExportActionsLib onExportAction={onExportAction} />);

        fireEvent.click(screen.getByRole("button", { name: "Export CSV" }));
        fireEvent.click(screen.getByRole("button", { name: "Export JSON" }));
        expect(onExportAction.mock.calls).toEqual([["csv"], ["json"]]);
    });

    it("blocks both buttons during an export, each keeping its format", () => {
        const onExportAction = jest.fn();
        render(<TableExportActionsLib exporting onExportAction={onExportAction} />);

        for (const name of ["Exporting CSV", "Exporting JSON"]) {
            const button = screen.getByRole("button", { name });
            expect(button).toBeDisabled();
            fireEvent.click(button);
        }
        expect(onExportAction).not.toHaveBeenCalled();
    });
});
