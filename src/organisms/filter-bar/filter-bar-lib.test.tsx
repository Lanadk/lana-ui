import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FilterBarQuery, FilterField, SortOption } from "@/_core/filtering/filter-bar.types";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { FilterBarLib } from "@/organisms/filter-bar/filter-bar-lib";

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

    it("keeps the original type when a removed default filter is typed again", async () => {
        const onDraftChange = jest.fn();
        const query: FilterBarQuery = { orderBy: [], where: { count: { equals: 5 } } };
        render(<FilterBarLib filterFields={fields} defaultQuery={query} applyMode="manual" onDraftChange={onDraftChange} onQueryChange={jest.fn()} />);
        await userEvent.clear(screen.getByLabelText("Value for “Count”"));
        await userEvent.click(screen.getByRole("button", { name: "+ Add a filter" }));
        await userEvent.click(screen.getByText("Count"));
        await userEvent.type(screen.getByLabelText("Value for “Count”"), "5");
        expect(onDraftChange).toHaveBeenLastCalledWith(query);
        expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    });

    it("emits the original numeric types in automatic mode", () => {
        const onQueryChange = jest.fn();
        render(<FilterBarLib sortOptions={SORTS} filterFields={fields} defaultQuery={defaultQuery} onQueryChange={onQueryChange} />);
        expect(onQueryChange).toHaveBeenLastCalledWith(defaultQuery);
    });
});

describe("FilterBarLib — notifications", () => {
    const EMPTY: FilterBarQuery = { orderBy: [], where: {} };
    const FIELDS: FilterField[] = [{ field: "name", label: "Name", type: "string" }];

    /** A page that keeps the query in state. It stops updating after 50 calls, so that a loop fails instead of hanging. */
    function renderPage(props: Partial<React.ComponentProps<typeof FilterBarLib>>, inlineSort = false) {
        const onQueryChange = jest.fn();
        const onDraftChange = jest.fn();
        function Page() {
            const [, setQuery] = React.useState<FilterBarQuery>(EMPTY);
            const [, setDraft] = React.useState<FilterBarQuery>(EMPTY);
            const sort = inlineSort ? { sortOptions: [{ id: "name-asc", label: "By name", field: "name", direction: "asc" as const }] } : {};
            return (
                <FilterBarLib
                    filterFields={FIELDS}
                    {...sort}
                    {...props}
                    onQueryChange={(query) => {
                        onQueryChange(query);
                        if (onQueryChange.mock.calls.length < 50) setQuery(query);
                    }}
                    onDraftChange={(draft) => {
                        onDraftChange(draft);
                        if (onDraftChange.mock.calls.length < 50) setDraft(draft);
                    }}
                />
            );
        }
        render(<Page />);
        return { onQueryChange, onDraftChange };
    }

    it("does not loop without sortOptions", () => {
        const { onQueryChange, onDraftChange } = renderPage({});
        expect(onQueryChange.mock.calls).toEqual([[EMPTY]]);
        expect(onDraftChange.mock.calls).toEqual([[EMPTY]]);
    });

    it("does not loop with inline sortOptions, and sends each change once", async () => {
        const { onQueryChange, onDraftChange } = renderPage({}, true);
        await userEvent.click(screen.getByRole("button", { name: "By name" }));
        const sorted = { orderBy: [{ name: "asc" }], where: {} };
        expect(onQueryChange.mock.calls).toEqual([[EMPTY], [sorted]]);
        expect(onDraftChange.mock.calls).toEqual([[EMPTY], [sorted]]);
    });

    it("does not loop on the draft in manual mode", async () => {
        const { onQueryChange, onDraftChange } = renderPage({ applyMode: "manual" }, true);
        expect(onDraftChange.mock.calls).toEqual([[EMPTY]]);
        await userEvent.click(screen.getByRole("button", { name: "By name" }));
        expect(onQueryChange).not.toHaveBeenCalled();
        await userEvent.click(screen.getByRole("button", { name: "Apply" }));
        expect(onQueryChange.mock.calls).toEqual([[{ orderBy: [{ name: "asc" }], where: {} }]]);
    });
});

describe("FilterBarLib — Apply and Reset", () => {
    const EMPTY: FilterBarQuery = { orderBy: [], where: {} };
    const SORT_BY_NAME: SortOption[] = [{ id: "name-asc", label: "By name", field: "name", direction: "asc" }];
    const FIELDS: FilterField[] = [{ field: "name", label: "Name", type: "string" }];
    const DEFAULT: FilterBarQuery = { orderBy: [], where: { name: { contains: "ann" } } };
    const DEFAULT_SORTED: FilterBarQuery = { ...DEFAULT, orderBy: [{ name: "asc" }] };
    const SORTED: FilterBarQuery = { orderBy: [{ name: "asc" }], where: {} };

    function renderBar(props: Partial<React.ComponentProps<typeof FilterBarLib>>) {
        const onQueryChange = jest.fn();
        const onDraftChange = jest.fn();
        render(<FilterBarLib sortOptions={SORT_BY_NAME} filterFields={FIELDS} showActions {...props} onQueryChange={onQueryChange} onDraftChange={onDraftChange} />);
        return { onQueryChange, onDraftChange };
    }
    const click = (name: string) => userEvent.click(screen.getByRole("button", { name }));

    it.each([
        ["without defaultQuery", undefined, SORTED, EMPTY],
        ["with defaultQuery", DEFAULT, DEFAULT_SORTED, DEFAULT],
    ])("manual mode, %s: Reset applies the opening query at once", async (_, defaultQuery, changed, opening) => {
        const { onQueryChange, onDraftChange } = renderBar({ applyMode: "manual", defaultQuery });
        await click("By name");
        await click("Apply");
        await click("Reset");
        expect(onQueryChange.mock.calls).toEqual([[changed], [opening]]);
        expect(onDraftChange).toHaveBeenLastCalledWith(opening);
        expect(screen.getByRole("button", { name: "By name" })).toHaveAttribute("aria-pressed", "false");
        expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    });

    it.each([
        ["without defaultQuery", undefined, SORTED, EMPTY],
        ["with defaultQuery", DEFAULT, DEFAULT_SORTED, DEFAULT],
    ])("auto mode, %s: Reset sends the opening query once", async (_, defaultQuery, changed, opening) => {
        const { onQueryChange } = renderBar({ defaultQuery });
        await click("By name");
        await click("Reset");
        expect(onQueryChange.mock.calls).toEqual([[opening], [changed], [opening]]);
    });

    it("Reset shows a removed default filter again", async () => {
        const { onQueryChange } = renderBar({ applyMode: "manual", defaultQuery: DEFAULT });
        await userEvent.clear(screen.getByLabelText("Value for “Name”"));
        await click("Apply");
        await click("Reset");
        expect(screen.getByLabelText("Value for “Name”")).toHaveValue("ann");
        expect(onQueryChange.mock.calls).toEqual([[EMPTY], [DEFAULT]]);
    });

    it("applies a sort when there are no filter fields", async () => {
        const { onQueryChange } = renderBar({ applyMode: "manual", filterFields: undefined, showActions: undefined });
        await click("By name");
        await click("Apply");
        expect(onQueryChange.mock.calls).toEqual([[SORTED]]);
    });

    it("shows no actions when there is nothing to choose", () => {
        renderBar({ applyMode: "manual", sortOptions: undefined, filterFields: undefined });
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});
