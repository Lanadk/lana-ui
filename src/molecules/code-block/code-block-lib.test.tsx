import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// react-syntax-highlighter (ESM styles): the code is rendered as is.
jest.mock("react-syntax-highlighter", () => ({
    Prism: ({ children }: { children: string }) => <pre>{children}</pre>,
}));
jest.mock("react-syntax-highlighter/dist/esm/styles/prism", () => ({ vscDarkPlus: {} }));

import { CodeBlockLib } from "@/molecules/code-block/code-block-lib";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";

describe("CodeBlockLib", () => {
    it("preview always visible, code shown then hidden on click", () => {
        const { container } = render(<CodeBlockLib code="<Example />" className="here"><span>Preview</span></CodeBlockLib>);
        expect(container.firstElementChild).toHaveClass("rounded-lg", "here");
        expect(screen.getByText("Preview")).toBeInTheDocument();
        expect(screen.queryByText("<Example />")).toBeNull();

        fireEvent.click(screen.getByText("▶ Show Code"));
        expect(screen.getByText("<Example />")).toBeInTheDocument();

        fireEvent.click(screen.getByText("▼ Hide Code"));
        expect(screen.queryByText("<Example />")).toBeNull();
    });

    it("labels from the provider", () => {
        render(
            <LanaUIProvider labels={{ codeBlock: { show: "See the code", hide: "Fold the code" } }}>
                <CodeBlockLib code="x">{null}</CodeBlockLib>
            </LanaUIProvider>,
        );
        fireEvent.click(screen.getByText("See the code"));
        expect(screen.getByText("Fold the code")).toBeInTheDocument();
    });
});
