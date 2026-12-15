import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { HeadingInfoLib } from "@/molecules/heading-info/heading-info-lib";

const CODE_ICON = `<HeadingInfoLib
  title="Your scale"
  icon={SlidersHorizontal}
  infoLabel="Why choose your own scale?"
  info="Imposing a single scale would be a value judgment presented as a neutral measure."
/>
`;

const CODE_SIMPLE = `<HeadingInfoLib
  title="Meeting attendance"
  infoLabel="How is it measured?"
  info="Meetings where the person is marked present, among those they are invited to."
/>
`;

export const getHeadingInfoSections = () => [
    {
        title: "With icon",
        code: CODE_ICON,
        component: (
            <HeadingInfoLib
                title="Your scale"
                icon={SlidersHorizontal}
                infoLabel="Why choose your own scale?"
                info="Imposing a single scale would be a value judgment presented as a neutral measure."
            />
        ),
    },
    {
        title: "Without icon",
        code: CODE_SIMPLE,
        component: (
            <HeadingInfoLib
                title="Meeting attendance"
                infoLabel="How is it measured?"
                info="Meetings where the person is marked present, among those they are invited to."
            />
        ),
    },
];
