import React from "react";
import { PersonLib, PersonListLib } from "@/molecules/person/person-lib";

const people = [
    { id: "1", name: "Alice Martin", tag: "Design", tagColor: "var(--lana-chart-1)" },
    { id: "2", name: "Bruno Petit", tag: "Support", tagColor: "var(--lana-chart-2)" },
    { id: "3", name: "Chloe Roux" },
];

export const getPersonSections = () => [
    {
        title: "One person",
        description: "`tag` is the affiliation, `tagColor` the color of its dot. Without `avatarSrc`, the initials are shown.",
        code: `<PersonLib name="Alice Martin" tag="Design" tagColor="var(--lana-chart-1)" />`,
        component: <PersonLib name="Alice Martin" tag="Design" tagColor="var(--lana-chart-1)" />,
    },
    {
        title: "Several people",
        description: "`PersonListLib` wraps people when space is short. `more` announces those that are not shown, “+4” for instance.",
        code: `<PersonListLib ariaLabel="Team" people={people} />`,
        component: <PersonListLib ariaLabel="Team" people={people} />,
    },
];
