import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { CalloutLib } from "@/molecules/callout/callout-lib";

describe("CalloutLib", () => {
    it.each([
        ["note", "Note"],
        ["info", "Info"],
        ["warning", "Warning"],
    ] as const)("variant %s: default title \"%s\"", (variant, label) => {
        render(<CalloutLib variant={variant}>Text</CalloutLib>);
        const note = screen.getByRole("note", { name: label });
        expect(note).toHaveTextContent(label);
        expect(note).toHaveTextContent("Text");
    });

    it("custom title", () => {
        render(<CalloutLib variant="warning" title="Estimates, not a headcount">Content</CalloutLib>);
        expect(screen.getByRole("note", { name: "Estimates, not a headcount" })).toBeInTheDocument();
    });

    it("does not interrupt screen readers (no alert role)", () => {
        render(<CalloutLib variant="warning">Content</CalloutLib>);
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
});
