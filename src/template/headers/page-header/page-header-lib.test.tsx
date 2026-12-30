import { mockTextHeight } from "@/_core/hooks/text-height.mock";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";

describe("PageHeaderLib", () => {
    beforeEach(() => mockTextHeight(400));

    it("shows the whole subtitle, without a button, by default", () => {
        render(<PageHeaderLib title="Messages" subtitle="The shop's orders."/>);
        expect(screen.getByText("The shop's orders.")).not.toHaveClass("line-clamp-2");
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("styles the title and the subtitle with the library's own classes", () => {
        render(<PageHeaderLib title="Messages" subtitle="The shop's orders."/>);
        expect(screen.getByRole("heading", { name: "Messages" })).toHaveClass("page-header-lib__title");
        expect(screen.getByText("The shop's orders.")).toHaveClass("page-header-lib__subtitle");
    });

    it("renders the title alone, without an empty paragraph", () => {
        const { container } = render(<PageHeaderLib collapsible title="Messages"/>);
        expect(screen.getByRole("heading", { name: "Messages" })).toBeInTheDocument();
        expect(container.querySelector("p")).toBeNull();
    });

    it("clamps the collapsible subtitle and expands it with “Read more”", async () => {
        render(<PageHeaderLib collapsible title="Messages" subtitle="The shop's orders."/>);
        const subtitle = screen.getByText("The shop's orders.");
        const toggle = screen.getByRole("button", { name: "Read more" });
        expect(subtitle).toHaveClass("line-clamp-2");
        expect(toggle).toHaveAttribute("aria-expanded", "false");
        expect(toggle).toHaveAttribute("aria-controls", subtitle.parentElement?.id);

        await userEvent.click(toggle);

        expect(subtitle).not.toHaveClass("line-clamp-2");
        expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
    });

    it("reveals the extra content only once expanded", async () => {
        render(<PageHeaderLib collapsible collapsibleMore={<p>A team has at least fifteen people.</p>} title="Teams" subtitle="The teams."/>);
        expect(screen.queryByText("A team has at least fifteen people.")).not.toBeInTheDocument();

        await userEvent.click(screen.getByRole("button", { name: "Read more" }));

        expect(screen.getByText("A team has at least fifteen people.")).toBeInTheDocument();
    });
});
