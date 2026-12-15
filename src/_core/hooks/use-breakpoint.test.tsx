import React from "react";
import { renderToString } from "react-dom/server";
import { act, renderHook } from "@testing-library/react";
import { useBreakpoint } from "@/_core/hooks/use-breakpoint";
import { useMediaQuery } from "@/_core/hooks/use-media-query";
import { mockMatchMedia } from "@/_core/hooks/match-media.mock";

describe("useBreakpoint", () => {
    it.each([
        [390, "phone"],
        [639, "phone"],
        [640, "tablet"],
        [820, "tablet"],
        [1279, "tablet"],
        [1280, "desktop"],
        [1920, "desktop"],
    ] as const)("%i px → %s", (width, expected) => {
        mockMatchMedia(width);
        const { result } = renderHook(() => useBreakpoint());
        expect(result.current).toBe(expected);
    });

    it("follows resizing", () => {
        const win = mockMatchMedia(390);
        const { result } = renderHook(() => useBreakpoint());
        expect(result.current).toBe("phone");

        act(() => win.resize(820));
        expect(result.current).toBe("tablet");

        act(() => win.resize(1440));
        expect(result.current).toBe("desktop");
    });

    it("returns null on the server, without reading window.matchMedia", () => {
        const matchMedia = jest.fn();
        window.matchMedia = matchMedia as unknown as typeof window.matchMedia;
        const Probe = () => <span>{String(useBreakpoint())}</span>;

        expect(renderToString(<Probe />)).toBe("<span>null</span>");
        expect(matchMedia).not.toHaveBeenCalled();
    });
});

describe("useMediaQuery", () => {
    it("unsubscribes on unmount", () => {
        const remove = jest.fn();
        window.matchMedia = jest.fn().mockReturnValue({
            matches: true,
            addEventListener: jest.fn(),
            removeEventListener: remove,
        }) as unknown as typeof window.matchMedia;

        const { result, unmount } = renderHook(() => useMediaQuery("(min-width: 40rem)"));
        expect(result.current).toBe(true);

        unmount();
        expect(remove).toHaveBeenCalled();
    });
});
