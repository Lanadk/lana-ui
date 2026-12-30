import React, { useRef, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MatchNavigatorLib } from "@/molecules/match-navigator/match-navigator-lib";

function Page({ query }: { query: string }) {
    const zone = useRef<HTMLDivElement>(null);
    return (
        <>
            <div ref={zone}><mark>one</mark> <mark>two</mark></div>
            <MatchNavigatorLib targetRef={zone} query={query} />
        </>
    );
}

describe("MatchNavigatorLib", () => {
    it("does not appear without a searched word", () => {
        render(<Page query="" />);

        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("jumps from one match to the next, looping", async () => {
        render(<Page query="x" />);
        expect(await screen.findByText("2 matches")).toBeInTheDocument();
        const next = screen.getByRole("button", { name: "Next match" });

        fireEvent.click(next);
        expect(screen.getByText("1 of 2")).toBeInTheDocument();
        expect(screen.getByText("one")).toHaveClass("is-current-match");

        fireEvent.click(screen.getByRole("button", { name: "Previous match" }));
        expect(screen.getByText("2 of 2")).toBeInTheDocument();
        expect(screen.getByText("two")).toHaveClass("is-current-match");
        expect(screen.getByText("one")).not.toHaveClass("is-current-match");
    });

    it("counts the matches of a target mounted after it", async () => {
        function LatePage() {
            const zone = useRef<HTMLDivElement>(null);
            const [loaded, setLoaded] = useState(false);
            return (
                <>
                    <button type="button" onClick={() => setLoaded(!loaded)}>Load</button>
                    {loaded && <div ref={zone}><mark>one</mark></div>}
                    <MatchNavigatorLib targetRef={zone} query="x" />
                </>
            );
        }
        render(<LatePage />);
        expect(screen.getByText("0 match")).toBeInTheDocument();

        fireEvent.click(screen.getByText("Load"));
        expect(await screen.findByText("1 match")).toBeInTheDocument();

        fireEvent.click(screen.getByText("Load"));
        expect(await screen.findByText("0 match")).toBeInTheDocument();
    });
});
