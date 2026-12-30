"use client"

import { SelectLib } from "@/molecules/select/select-lib";

export const SELECT_CODE_BASIC = `const [country, setCountry] = useState('');

const countries = [
  { value: 'fr', label: 'France' },
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
];

<SelectLib
  options={countries}
  value={country}
  onChange={setCountry}
  ariaLabel="Country"
  placeholder="Choose a country"
/>`;

export const SELECT_CODE_WITH_LABEL = `const [city, setCity] = useState('');

const cities = [
  { value: 'paris', label: 'Paris' },
  { value: 'lyon', label: 'Lyon' },
  { value: 'marseille', label: 'Marseille' },
];

<SelectLib
  label="City"
  options={cities}
  value={city}
  onChange={setCity}
  placeholder="Select a city"
/>`;

export const SELECT_CODE_FILTER = `const [category, setCategory] = useState('');

const categories = [
  { value: 'tech', label: 'Technology' },
  { value: 'design', label: 'Design' },
  { value: 'marketing', label: 'Marketing' },
];

<SelectLib
  label="Filter by category"
  options={categories}
  value={category}
  onChange={setCategory}
  placeholder="All categories"
/>`;

export const SELECT_CODE_DISABLED = `<SelectLib
  label="Read only"
  options={countries}
  value="fr"
  onChange={() => {}}
  disabled
/>`;

export const COUNTRIES = [
    { value: 'fr', label: 'France' },
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'de', label: 'Germany' },
    { value: 'es', label: 'Spain' },
];
export const CITIES = [
    { value: 'paris', label: 'Paris' },
    { value: 'lyon', label: 'Lyon' },
    { value: 'marseille', label: 'Marseille' },
    { value: 'toulouse', label: 'Toulouse' },
];
export const CATEGORIES = [
    { value: 'tech', label: 'Technology' },
    { value: 'design', label: 'Design' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'finance', label: 'Finance' },
];

export const getSelectSections = (
    country: string,
    setCountry: (value: string) => void,
    city: string,
    setCity: (value: string) => void,
    category: string,
    setCategory: (value: string) => void
) => [
    {
        title: "Without a label",
        description: "`placeholder` invites the user to choose. In a real page, add `ariaLabel` when no label is visible.",
        code: SELECT_CODE_BASIC,
        component: (
            <div className="w-1/2">
                <SelectLib
                    options={COUNTRIES}
                    value={country}
                    onChange={setCountry}
                    ariaLabel="Country"
                    placeholder="Choose a country"
                />
            </div>
        )
    },
    {
        title: "With a label",
        description: "`label` is tied to the list. `onChange` gives the chosen value directly, not the event.",
        code: SELECT_CODE_WITH_LABEL,
        component: (
            <div className="w-1/2">
                <SelectLib
                    label="City"
                    options={CITIES}
                    value={city}
                    onChange={setCity}
                    placeholder="Select a city"
                />
            </div>
        )
    },
    {
        title: "As a filter",
        description: "For a filter, add an “All” option with an empty value rather than rely on the placeholder: once a value is chosen, the placeholder cannot be selected again.",
        code: SELECT_CODE_FILTER,
        component: (
            <div className="w-1/2">
                <SelectLib
                    label="Filter by category"
                    options={CATEGORIES}
                    value={category}
                    onChange={setCategory}
                    placeholder="All categories"
                />
            </div>
        )
    },
    {
        title: "Disabled",
        description: "The chosen option stays readable.",
        code: SELECT_CODE_DISABLED,
        component: (
            <div className="w-1/2">
                <SelectLib
                    label="Read only"
                    options={COUNTRIES}
                    value="fr"
                    onChange={() => {}}
                    disabled
                />
            </div>
        )
    }
];