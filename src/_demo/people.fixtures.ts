import type {
    FilterBarQuery,
    FilterField,
    SortOption,
} from "@/_core/filtering/filter-bar.types";
import { applyFilterBarQueryClient } from "@/molecules/filter-bar/filter-bar-lib.client-query";

/** Fictional people for the library demos: no real data, no network call. */
export type DemoPerson = {
    id: string;
    firstName: string;
    lastName: string;
    title: "Mr" | "Ms";
    city: string;
    profession: string;
    birthDate: string;
    score: number;
};

const FIRST_NAMES = [
    ["Alice", "Ms"], ["Mehdi", "Mr"], ["Claire", "Ms"], ["Sofiane", "Mr"],
    ["Lina", "Ms"], ["Thomas", "Mr"], ["Nina", "Ms"], ["Hugo", "Mr"],
] as const;
const LAST_NAMES = ["Durand", "Martin", "Bernard", "Petit", "Robert", "Richard", "Moreau", "Fournier"];
const CITIES = ["Lyon", "Nantes", "Lille", "Rennes", "Brest", "Nice"];
export const DEMO_PROFESSIONS = ["Lawyer", "Doctor", "Engineer", "Teacher", "Journalist", "Accountant"];

const pad2 = (n: number) => String(n).padStart(2, "0");

export function makeDemoPeople(count: number): DemoPerson[] {
    return Array.from({ length: count }, (_, i) => {
        const [firstName, title] = FIRST_NAMES[i % FIRST_NAMES.length] ?? ["", "Mr"];
        return {
            id: String(1000 + i),
            firstName,
            lastName: LAST_NAMES[(i * 3) % LAST_NAMES.length] ?? "",
            title,
            city: CITIES[(i * 5) % CITIES.length] ?? "",
            profession: DEMO_PROFESSIONS[(i * 7) % DEMO_PROFESSIONS.length] ?? "",
            birthDate: `${1970 + (i % 30)}-${pad2(1 + (i % 12))}-${pad2(1 + (i % 28))}`,
            score: (i * 37) % 100,
        };
    });
}

export const DEMO_PEOPLE_FILTER_FIELDS: FilterField[] = [
    { field: "lastName", label: "Last name", type: "string" },
    { field: "firstName", label: "First name", type: "string" },
    { field: "title", label: "Title", type: "enum", enumValues: ["Mr", "Ms"] },
    { field: "city", label: "City", type: "string" },
    {
        field: "profession",
        label: "Profession",
        type: "select",
        selectOptions: DEMO_PROFESSIONS.map((p) => ({ value: p, label: p })),
    },
    { field: "birthDate", label: "Date of birth", type: "date" },
    { field: "score", label: "Score", type: "number" },
];

export const DEMO_PEOPLE_SORT_OPTIONS: SortOption[] = [
    { id: "lastName-asc", label: "Last name A → Z", field: "lastName", direction: "asc" },
    { id: "lastName-desc", label: "Last name Z → A", field: "lastName", direction: "desc" },
    { id: "firstName-asc", label: "First name A → Z", field: "firstName", direction: "asc" },
    { id: "firstName-desc", label: "First name Z → A", field: "firstName", direction: "desc" },
    { id: "birth-asc", label: "Birth ↑", field: "birthDate", direction: "asc" },
    { id: "birth-desc", label: "Birth ↓", field: "birthDate", direction: "desc" },
];

export type DemoPage<T> = { items: T[]; pageCount: number; total: number };

const ALL_DEMO_PEOPLE = makeDemoPeople(240);

/**
 * Simulates a server-side paginated search (latency included) over the fictional
 * people, to show FilterBarLib wired to an API.
 */
export async function searchDemoPeople(
    query: FilterBarQuery,
    page: number,
    pageSize: number,
    latencyMs = 250,
): Promise<DemoPage<DemoPerson>> {
    await new Promise((resolve) => setTimeout(resolve, latencyMs));
    const filtered = applyFilterBarQueryClient(ALL_DEMO_PEOPLE, query);
    const start = (page - 1) * pageSize;
    return {
        items: filtered.slice(start, start + pageSize),
        pageCount: Math.max(1, Math.ceil(filtered.length / pageSize)),
        total: filtered.length,
    };
}
