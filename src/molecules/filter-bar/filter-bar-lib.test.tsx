import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FilterBarQuery, FilterField, SortOption } from "@/_core/filtering/filter-bar.types";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { FilterBarLib } from "@/molecules/filter-bar/filter-bar-lib";

const SORTS: SortOption[] = [
    { id: "name", label: "By name", field: "name", direction: "asc" },
    { id: "date", label: "By date", field: "date", direction: "desc" },
];
const FIELDS: FilterField[] = [
    { field: "name", label: "Name", type: "string" },
    { field: "date", label: "Date of birth", type: "date" },
    { field: "status", label: "Status", type: "enum", enumValues: ["open"] },
    { field: "team", label: "Team", type: "select", selectOptions: [{ value: "a", label: "A" }] },
];

const addButton = () => screen.getByRole("button", { name: "+ Add a filter" });

describe("FilterBarLib — accessibility", () => {
    it("announces the active sort", async () => {
        render(<FilterBarLib sortOptions={SORTS} onQueryChange={() => {}} />);
        await userEvent.click(screen.getByRole("button", { name: "By name" }));
        expect(screen.getByRole("button", { name: "By name" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("button", { name: "By date" })).toHaveAttribute("aria-pressed", "false");
    });

    it.each(FIELDS.map((f) => [f.type, f] as const))("names the operator and the value of a %s field", async (_type, field) => {
        render(<FilterBarLib sortOptions={SORTS} filterFields={[field]} onQueryChange={() => {}} />);
        await userEvent.click(addButton());
        await userEvent.click(screen.getByRole("button", { name: new RegExp(field.label) }));
        expect(screen.getByRole("combobox", { name: `Operator for “${field.label}”` })).toBeInTheDocument();
        expect(screen.getByLabelText(`Value for “${field.label}”`)).toBeInTheDocument();
    });

    it("says whether the menu is open; Escape closes it and gives the focus back", async () => {
        const outerKeyDown = jest.fn();
        render(<div onKeyDown={outerKeyDown}><FilterBarLib sortOptions={SORTS} filterFields={FIELDS} onQueryChange={() => {}} /></div>);
        expect(addButton()).toHaveAttribute("aria-expanded", "false");

        await userEvent.click(addButton());
        expect(addButton()).toHaveAttribute("aria-expanded", "true");
        const menu = document.getElementById(addButton().getAttribute("aria-controls")!)!;
        within(menu).getByRole("button", { name: /Status/ }).focus();

        await userEvent.keyboard("{Escape}");
        expect(addButton()).toHaveAttribute("aria-expanded", "false");
        expect(addButton()).toHaveFocus();
        expect(outerKeyDown).not.toHaveBeenCalled();
    });

    it("gives the focus back to the button after a choice", async () => {
        render(<FilterBarLib sortOptions={SORTS} filterFields={FIELDS} onQueryChange={() => {}} />);
        await userEvent.click(addButton());
        await userEvent.click(screen.getByRole("button", { name: /Status/ }));
        expect(addButton()).toHaveFocus();
    });

    it("shows the field types in the provider's language", async () => {
        render(
            <LanaUIProvider base={LANA_LABELS_FR}>
                <FilterBarLib sortOptions={SORTS} filterFields={FIELDS} onQueryChange={() => {}} />
            </LanaUIProvider>,
        );
        await userEvent.click(screen.getByRole("button", { name: "+ Ajouter un filtre" }));
        expect(screen.getByText("Texte")).toBeInTheDocument();
        expect(screen.getAllByText("Liste")).toHaveLength(2);
        expect(screen.queryByText("string")).not.toBeInTheDocument();
    });
});


describe("FilterBarLib — numeric defaults", () => {
    const fields: FilterField[] = [
        { field: "amount", label: "Amount", type: "number" },
        { field: "count", label: "Count", type: "number" },
        { field: "date", label: "Date", type: "date" },
    ];
    const defaultQuery: FilterBarQuery = {
        orderBy: [],
        where: { AND: [{ amount: { gte: 20 } }, { count: { equals: 0 } }, { date: { lte: "2026-12-30" } }] },
    };

    it("shows a numeric default in manual mode without a spurious pending change", async () => {
        const onDraftChange = jest.fn();
        const onQueryChange = jest.fn();
        render(<FilterBarLib sortOptions={SORTS} filterFields={fields} defaultQuery={defaultQuery} applyMode="manual" onDraftChange={onDraftChange} onQueryChange={onQueryChange} />);
        const apply = screen.getByRole("button", { name: "Apply" });
        const amount = screen.getByLabelText("Value for “Amount”");
        expect(amount).toHaveValue("20");
        expect(screen.getByLabelText("Value for “Count”")).toHaveValue("0");
        expect(screen.getByLabelText("Value for “Date”")).toHaveValue("2026-12-30");
        expect(apply).toBeDisabled();
        expect(onDraftChange).toHaveBeenLastCalledWith(defaultQuery);
        expect(onQueryChange).not.toHaveBeenCalled();

        // The operator changes, not the numeric value from the default query.
        await userEvent.selectOptions(screen.getByRole("combobox", { name: "Operator for “Amount”" }), "lte");
        const changed: FilterBarQuery = { ...defaultQuery, where: { AND: [{ amount: { lte: 20 } }, { count: { equals: 0 } }, { date: { lte: "2026-12-30" } }] } };
        expect(apply).toBeEnabled();
        expect(onDraftChange).toHaveBeenLastCalledWith(changed);
        await userEvent.click(apply);
        expect(onQueryChange).toHaveBeenLastCalledWith(changed);

        // User-entered values continue to be strings. Returning to the same text
        // restores the original numeric default, rather than changing its type.
        fireEvent.change(amount, { target: { value: "100" } });
        expect(onDraftChange).toHaveBeenLastCalledWith({ ...changed, where: { AND: [{ amount: { lte: "100" } }, { count: { equals: 0 } }, { date: { lte: "2026-12-30" } }] } });
        fireEvent.change(amount, { target: { value: "20" } });
        expect(onDraftChange).toHaveBeenLastCalledWith(changed);
        expect(apply).toBeDisabled();
    });

    it("emits the original numeric types in automatic mode", () => {
        const onQueryChange = jest.fn();
        render(<FilterBarLib sortOptions={SORTS} filterFields={fields} defaultQuery={defaultQuery} onQueryChange={onQueryChange} />);
        expect(onQueryChange).toHaveBeenLastCalledWith(defaultQuery);
    });
});
