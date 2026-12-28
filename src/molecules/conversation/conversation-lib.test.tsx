import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ConversationLib } from "@/molecules/conversation/conversation-lib";
import { mockTextHeight } from "@/_core/hooks/text-height.mock";

const message = (id: string, author: string, text = id) => ({ id, author, text });

describe("ConversationLib", () => {
    beforeEach(() => mockTextHeight(400));

    it("has no button when the message fits", () => {
        mockTextHeight(60);
        render(<ConversationLib messages={[message("1", "Alice", "a".repeat(500))]} />);

        expect(screen.queryByRole("button", { name: "Read more" })).not.toBeInTheDocument();
    });

    it("names the author once per run of messages and counts people", () => {
        render(<ConversationLib messages={[message("1", "Alice"), message("2", "Alice"), message("3", "Bruno")]} />);

        expect(screen.getAllByText("Alice")).toHaveLength(1);
        expect(screen.getByText("2 participants")).toBeInTheDocument();
    });

    it("shows the rest in batches", () => {
        render(<ConversationLib pageSize={1} messages={[message("one", "Alice"), message("two", "Bruno")]} />);
        expect(screen.queryByText("two")).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Show more (1)" }));

        expect(screen.getByText("two")).toBeInTheDocument();
    });

    it("highlights the searched word while keeping the whole thread, unfolded", () => {
        render(<ConversationLib pageSize={1} highlight="santé" messages={[message("1", "Alice", "a".repeat(500) + " la sante"), message("two", "Bruno")]} />);

        expect(screen.getByText("two")).toBeInTheDocument();

        expect(screen.getByText("sante").tagName).toBe("MARK");
        expect(screen.getAllByRole("button", { name: "Show less" })).toHaveLength(2);
    });

    it("clamps a long message", () => {
        render(<ConversationLib messages={[message("1", "Alice", "a".repeat(500))]} />);

        fireEvent.click(screen.getByRole("button", { name: "Read more" }));

        expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
    });
});
