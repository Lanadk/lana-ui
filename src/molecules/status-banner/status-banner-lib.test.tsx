import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { StatusBannerLib } from "./status-banner-lib";

describe("StatusBannerLib", () => {
    it("announces the applied setting, with no action by default", () => {
        render(<StatusBannerLib label="Default scale" text="Can be changed." />);
        expect(screen.getByRole("status")).toHaveTextContent("Default scale");
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("offers the given action", () => {
        const onClick = jest.fn();
        render(<StatusBannerLib label="Your choice" text="Can be changed." highlighted action={{ text: "Undo", onClick }} />);
        fireEvent.click(screen.getByRole("button", { name: "Undo" }));
        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
