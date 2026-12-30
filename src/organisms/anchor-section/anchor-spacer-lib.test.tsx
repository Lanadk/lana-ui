import { act, render } from "@testing-library/react";
import { Users } from "lucide-react";
import { AnchorSpacerLib } from "@/organisms/anchor-section/anchor-spacer-lib";

const SECTIONS = [{ id: "end", label: "End", icon: Users }];

describe("AnchorSpacerLib", () => {
    it("adds the room missing to bring the last entry to the top of the screen", () => {
        window.innerHeight = 800;
        const target = document.body.appendChild(document.createElement("div"));
        target.id = "end";
        target.style.scrollMarginTop = "64px";
        jest.spyOn(target, "getBoundingClientRect").mockReturnValue({ top: 900 } as DOMRect);
        jest.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(1100);
        const observer = jest.fn();
        window.ResizeObserver = jest.fn(() => ({ observe: observer, disconnect: jest.fn(), unobserve: jest.fn() }));

        const { container, unmount } = render(<AnchorSpacerLib sections={SECTIONS} />);
        act(() => {
            window.dispatchEvent(new Event("resize"));
        });

        // Below the target: 200 px; 800 - 64 are needed.
        expect(container.firstChild).toHaveStyle({ height: "536px" });
        expect(observer).toHaveBeenCalledWith(document.body);
        unmount();
        target.remove();
    });

    it("stays empty until the target is there", () => {
        const { container } = render(<AnchorSpacerLib sections={SECTIONS} />);

        expect(container.firstChild).toHaveStyle({ height: "0px" });
    });
});
