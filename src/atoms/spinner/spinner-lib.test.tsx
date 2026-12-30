import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { SpinnerLib } from "@/atoms/spinner/spinner-lib";

describe("SpinnerLib", () => {
    it("says that something is loading, in the language of the provider", () => {
        render(<LanaUIProvider base={LANA_LABELS_FR}><SpinnerLib /></LanaUIProvider>);
        expect(screen.getByRole("status", { name: LANA_LABELS_FR.common.loading })).toBeInTheDocument();
    });

    it("says what is loading with label", () => {
        render(<SpinnerLib label="Loading the orders" />);
        expect(screen.getByRole("status", { name: "Loading the orders" })).toBeInTheDocument();
    });

    it("is hidden when decorative", () => {
        const { container } = render(<SpinnerLib decorative />);
        expect(screen.queryByRole("status")).not.toBeInTheDocument();
        expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    });
});
