import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { DEFAULT_ERROR_MESSAGE, ErrorStateLib } from "@/molecules/error-state/error-state-lib";

describe("ErrorStateLib", () => {
    it("announces the error (role alert) with the default message", () => {
        render(<ErrorStateLib />);

        expect(screen.getByRole("alert")).toHaveTextContent(DEFAULT_ERROR_MESSAGE);
    });

    it("shows the given message", () => {
        render(<ErrorStateLib message="Could not load the articles." />);

        expect(screen.getByRole("alert")).toHaveTextContent("Could not load the articles.");
    });

    it("offers “Retry” when onRetry is given, and calls it on click", () => {
        const onRetry = jest.fn();
        render(<ErrorStateLib onRetry={onRetry} />);

        fireEvent.click(screen.getByRole("button", { name: "Retry" }));

        expect(onRetry).toHaveBeenCalledTimes(1);
    });

    it("without onRetry, no button", () => {
        render(<ErrorStateLib />);

        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});
