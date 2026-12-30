import React from "react";
import { LinkCardLib } from "@/molecules/link-card/link-card-lib";
import { PersonLib } from "@/molecules/person/person-lib";
import { BadgeLib } from "@/atoms/badge/badge-lib";

export const getLinkCardSections = () => [
    {
        title: "Title and description",
        description: "The whole card is a single link: one target to click, one stop with the keyboard.",
        code: `<LinkCardLib href="#" title="Deliveries" description="128 orders" />`,
        component: <LinkCardLib href="#" title="Deliveries" description="128 orders" />,
    },
    {
        title: "With a person and a footer",
        description: "`media` holds a person or an image, `footer` a status, `action` the invitation on the right.",
        code: `<LinkCardLib href="#" title="Late delivery" subtitle="March 12"
  media={<PersonLib name="Alice Martin" />} footer={<BadgeLib text="Done" />} action="Read" />`,
        component: (
            <LinkCardLib
                href="#"
                title="Late delivery"
                subtitle="March 12"
                media={<PersonLib name="Alice Martin" />}
                footer={<BadgeLib text="Done" variant="primary" />}
                action="Read"
            />
        ),
    },
];
