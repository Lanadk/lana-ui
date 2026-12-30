import React from "react";
import { render, screen } from "@testing-library/react";
import { PageStateLib } from "@/organisms/page-state/page-state-lib";

describe("PageStateLib", () => {
    it("is named by its own title, even with another one on the page", () => {
        render(<><PageStateLib title="Page not found" /><PageStateLib title="Server error" /></>);

        expect(screen.getByRole("region", { name: "Page not found" })).toBeInTheDocument();
        expect(screen.getByRole("region", { name: "Server error" })).toBeInTheDocument();
    });
});
