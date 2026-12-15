"use client"

import { InputLib } from "@/molecules/input/input-lib";

export const INPUT_CODE_SEARCH = `const [search, setSearch] = useState('');

<InputLib
  placeholder="Search..."
  value={search}
  onChange={setSearch}
/>`;

export const INPUT_CODE_WITH_LABEL = `<InputLib
  label="Name"
  placeholder="Enter a name"
  value={name}
  onChange={setName}
/>`;

export const INPUT_CODE_DISABLED = `<InputLib
  label="Read only"
  value="Read only value"
  onChange={() => {}}
  disabled
/>`;

export const getInputSections = (
    searchValue: string,
    setSearchValue: (value: string) => void,
    nameValue: string,
    setNameValue: (value: string) => void,
    disabledValue: string
) => [
    {
        title: "Search",
        code: INPUT_CODE_SEARCH,
        component: (
            <InputLib
                placeholder="Search..."
                value={searchValue}
                onChange={setSearchValue}
            />
        )
    },
    {
        title: "With a label",
        code: INPUT_CODE_WITH_LABEL,
        component: (
            <InputLib
                label="Name"
                placeholder="Enter a name"
                value={nameValue}
                onChange={setNameValue}
            />
        )
    },
    {
        title: "Disabled",
        code: INPUT_CODE_DISABLED,
        component: (
            <InputLib
                label="Read only"
                value={disabledValue}
                onChange={() => {}}
                disabled
            />
        )
    }
];
