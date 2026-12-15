import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { InstallPromptLib } from "@/molecules/install-prompt/install-prompt-lib";

describe("InstallPromptLib", () => {
    it("region named by its title, without interrupting screen readers", () => {
        render(<InstallPromptLib icon={<span />} title="Install My app" description="Text" onDismiss={() => {}} />);
        expect(screen.getByRole("region", { name: "Install My app" })).toHaveTextContent("Text");
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("steps: numbered list, in order", () => {
        render(<InstallPromptLib icon={<span />} title="Install" description="Text" steps={["Share", "Add"]} onDismiss={() => {}} />);
        const items = within(screen.getByRole("list")).getAllByRole("listitem");
        expect(items.map((item) => item.textContent)).toEqual(["1Share", "2Add"]);
    });

    it("without steps or action: no list, no install button", () => {
        render(<InstallPromptLib icon={<span />} title="Install" description="Text" onDismiss={() => {}} />);
        expect(screen.queryByRole("list")).not.toBeInTheDocument();
        expect(screen.getAllByRole("button")).toHaveLength(1);
    });

    it("down arrow only when requested, ignored by screen readers", () => {
        const { container, rerender } = render(<InstallPromptLib icon={<span />} title="Install" description="Text" onDismiss={() => {}} />);
        expect(container.querySelector(".install-prompt-lib__pointer")).toBeNull();

        rerender(<InstallPromptLib icon={<span />} title="Install" description="Text" pointsDown onDismiss={() => {}} />);
        expect(container.querySelector(".install-prompt-lib__pointer")).toHaveAttribute("aria-hidden", "true");
    });

    it("action and dismissal", async () => {
        const onInstall = jest.fn();
        const onDismiss = jest.fn();
        render(
            <InstallPromptLib
                icon={<span />}
                title="Install"
                description="Text"
                action={{ label: "Install the app", onClick: onInstall }}
                onDismiss={onDismiss}
            />,
        );

        await userEvent.click(screen.getByRole("button", { name: "Install the app" }));
        expect(onInstall).toHaveBeenCalledTimes(1);

        await userEvent.click(screen.getByRole("button", { name: "Later" }));
        expect(onDismiss).toHaveBeenCalledTimes(1);
    });
});
