import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { ComingSoonLib } from "@/molecules/coming-soon/coming-soon-lib";

describe("ComingSoonLib", () => {
    it("“Coming soon” label by default; the preview is blurred, hidden from screen readers and keyboard", () => {
        render(<ComingSoonLib><button>Hidden action</button></ComingSoonLib>);

        expect(screen.getByRole("status")).toHaveTextContent("Coming soon");
        const preview= screen.getByText("Hidden action").closest(".coming-soon__preview")!;
        expect(preview).toHaveAttribute("aria-hidden", "true");
        expect(preview).toHaveAttribute("inert");
        expect(screen.queryByRole("button", { name: "Hidden action" })).not.toBeInTheDocument();
    });

    it("custom label", () => {
        render(<ComingSoonLib label="Computation in progress"><p>preview</p></ComingSoonLib>);
        expect(screen.getByRole("status")).toHaveTextContent("Computation in progress");
    });

    it("adjustable blur strength (`blur`), CSS default value otherwise", () => {
        const { container, rerender } = render(<ComingSoonLib blur={2}><p>preview</p></ComingSoonLib>);
        expect((container.firstElementChild as HTMLElement).style.getPropertyValue("--coming-soon-blur")).toBe("2px");

        rerender(<ComingSoonLib><p>preview</p></ComingSoonLib>);
        expect((container.firstElementChild as HTMLElement).style.getPropertyValue("--coming-soon-blur")).toBe("");
    });
});
