import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BackLinkLib } from "./back-link-lib";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";

describe("BackLinkLib", () => {
    it("leads to the destination it names and adds the given class", () => {
        render(<BackLinkLib href="/list" label="List" className="extra" />);
        const link = screen.getByRole("link", { name: "Back to List" });
        expect(link).toHaveAttribute("href", "/list");
        expect(link).toHaveClass("back-link-lib", "extra");
    });

    it("forwards the click", () => {
        const onClick = jest.fn((e: React.MouseEvent) => e.preventDefault());
        render(<BackLinkLib href="/list" label="List" onClick={onClick} />);
        fireEvent.click(screen.getByRole("link"));
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("follows the given language", () => {
        render(<LanaUIProvider base={LANA_LABELS_FR}><BackLinkLib href="/list" label="Liste" /></LanaUIProvider>);
        expect(screen.getByRole("link", { name: "Retour : Liste" })).toBeInTheDocument();
    });
});