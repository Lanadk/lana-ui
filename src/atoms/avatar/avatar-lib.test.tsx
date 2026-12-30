import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { AvatarLib } from "@/atoms/avatar/avatar-lib";

describe("AvatarLib", () => {
    it("describes the image with the name by default", () => {
        render(<AvatarLib name="Alice Martin" src="/a.jpg" />);
        expect(screen.getByRole("img", { name: "Alice Martin" })).toBeInTheDocument();
    });

    it("is decorative with an empty alt, image or initials", () => {
        const { container, rerender } = render(<AvatarLib name="Alice Martin" src="/a.jpg" alt="" />);
        expect(container.querySelector("img")).toHaveAttribute("alt", "");
        rerender(<AvatarLib name="Alice Martin" alt="" />);
        expect(screen.getByText("AM")).toHaveAttribute("aria-hidden", "true");
    });

    it("shows the initials when the image fails, then tries a new image", () => {
        const { rerender } = render(<AvatarLib name="Alice Martin" src="/broken.jpg" />);
        fireEvent.error(screen.getByRole("img"));
        expect(screen.getByText("AM")).toBeInTheDocument();

        rerender(<AvatarLib name="Alice Martin" src="/a.jpg" />);
        expect(screen.getByRole("img")).toHaveAttribute("src", "/a.jpg");
    });

    it("does not tell the site of the photo which page is read", () => {
        render(<AvatarLib name="Alice Martin" src="https://hostname.domain/a.jpg" />);
        expect(screen.getByRole("img")).toHaveAttribute("referrerpolicy", "no-referrer");
    });
});
