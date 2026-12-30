import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
    DEFAULT_NOTIFICATION_DURATION_MS,
    NotificationInput,
    NotificationProvider,
    useNotifications,
} from "@/organisms/notification/notification-lib";

function Trigger({ input }: { input: NotificationInput }) {
    const { notify } = useNotifications();
    return <button type="button" onClick={() => notify(input)}>Notify</button>;
}

const renderWith = (input: NotificationInput) =>
    render(<NotificationProvider><Trigger input={input} /></NotificationProvider>);

describe("NotificationLib", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it("shows an error (role alert), then removes it after its duration", () => {
        renderWith({ message: "Could not load.", variant: "error" });

        fireEvent.click(screen.getByText("Notify"));
        expect(screen.getByRole("alert")).toHaveTextContent("Could not load.");

        act(() => jest.advanceTimersByTime(DEFAULT_NOTIFICATION_DURATION_MS));
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("an info is announced politely (role status)", () => {
        renderWith({ message: "Data up to date." });

        fireEvent.click(screen.getByText("Notify"));

        expect(screen.getByRole("status")).toHaveTextContent("Data up to date.");
    });

    it("runs the action then closes the notification", () => {
        const onRetry = jest.fn();
        renderWith({ message: "Failed.", variant: "error", action: { label: "Retry", onClick: onRetry } });

        fireEvent.click(screen.getByText("Notify"));
        fireEvent.click(screen.getByRole("button", { name: "Retry" }));

        expect(onRetry).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("closes with the “Close the notification” button", () => {
        renderWith({ message: "Failed.", variant: "error" });

        fireEvent.click(screen.getByText("Notify"));
        fireEvent.click(screen.getByRole("button", { name: "Close the notification" }));

        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("pauses auto-dismiss on hover", () => {
        renderWith({ message: "Failed.", variant: "error" });

        fireEvent.click(screen.getByText("Notify"));
        fireEvent.mouseEnter(screen.getByRole("alert"));
        act(() => jest.advanceTimersByTime(DEFAULT_NOTIFICATION_DURATION_MS * 2));
        expect(screen.getByRole("alert")).toBeInTheDocument();

        fireEvent.mouseLeave(screen.getByRole("alert"));
        act(() => jest.advanceTimersByTime(DEFAULT_NOTIFICATION_DURATION_MS));
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("does not stack the same message twice", () => {
        renderWith({ message: "Failed.", variant: "error" });

        fireEvent.click(screen.getByText("Notify"));
        fireEvent.click(screen.getByText("Notify"));

        expect(screen.getAllByRole("alert")).toHaveLength(1);
    });

    it("stays shown until closed with duration: 0", () => {
        renderWith({ message: "Permanent.", variant: "error", duration: 0 });

        fireEvent.click(screen.getByText("Notify"));
        act(() => jest.advanceTimersByTime(60_000));

        expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    it("a repeated message returns the id of the notification already shown", () => {
        const ids: number[] = [];
        function Repeat() {
            const { notify, dismiss } = useNotifications();
            return (
                <>
                    <button type="button" onClick={() => ids.push(notify({ message: "Offline." }), notify({ message: "Offline." }))}>Notify</button>
                    <button type="button" onClick={() => dismiss(ids.at(-1)!)}>Dismiss</button>
                </>
            );
        }
        render(<NotificationProvider><Repeat /></NotificationProvider>);

        fireEvent.click(screen.getByText("Notify"));
        fireEvent.click(screen.getByText("Notify"));
        expect(screen.getAllByRole("status")).toHaveLength(1);
        expect(new Set(ids).size).toBe(1);

        fireEvent.click(screen.getByText("Dismiss"));
        expect(screen.queryByRole("status")).not.toBeInTheDocument();

        // Once closed, the message can be shown again.
        fireEvent.click(screen.getByText("Notify"));
        expect(screen.getByRole("status")).toHaveTextContent("Offline.");
    });
});
