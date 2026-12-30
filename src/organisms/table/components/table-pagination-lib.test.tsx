import { fireEvent, render, screen } from "@testing-library/react";
import { TablePaginationLib } from "@/organisms/table/components/table-pagination-lib";

const noop = () => {};

describe("TablePaginationLib", () => {
    it("shows First and Last only when their actions are given", () => {
        render(<TablePaginationLib page={2} pageCount={5} onPrevAction={noop} onNextAction={noop} />);
        expect(screen.queryByRole("button", { name: "First" })).toBeNull();
        expect(screen.queryByRole("button", { name: "Last" })).toBeNull();
    });

    it("calls First and Last", () => {
        const onFirst = jest.fn();
        const onLast = jest.fn();
        render(<TablePaginationLib page={2} pageCount={5} onPrevAction={noop} onNextAction={noop} onFirstAction={onFirst} onLastAction={onLast} />);
        fireEvent.click(screen.getByRole("button", { name: "First" }));
        fireEvent.click(screen.getByRole("button", { name: "Last" }));
        expect(onFirst).toHaveBeenCalledTimes(1);
        expect(onLast).toHaveBeenCalledTimes(1);
    });

    it("disables First on the first page and Last on the last one", () => {
        const { rerender } = render(<TablePaginationLib page={1} pageCount={5} onPrevAction={noop} onNextAction={noop} onFirstAction={noop} onLastAction={noop} />);
        expect(screen.getByRole("button", { name: "First" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Last" })).toBeEnabled();
        rerender(<TablePaginationLib page={5} pageCount={5} onPrevAction={noop} onNextAction={noop} onFirstAction={noop} onLastAction={noop} />);
        expect(screen.getByRole("button", { name: "First" })).toBeEnabled();
        expect(screen.getByRole("button", { name: "Last" })).toBeDisabled();
    });
});
