"use client"

import { AvatarLib } from "@/atoms/avatar/avatar-lib";

export const AVATAR_CODE_SIZES = `<div className="flex gap-6 items-center">
    <AvatarLib
        src="portrait.svg"
        name="Alice Martin"
        size="small"
    />
    <AvatarLib
        src="portrait.svg"
        name="Bruno Petit"
        size="medium"
    />
    <AvatarLib
        src="portrait.svg"
        name="Chloe Durand"
        size="large"
    />
</div>`;

export const AVATAR_CODE_PICTURE = `<div className="flex gap-8">
  <AvatarLib name="David Leroy" size="picture" />
  <AvatarLib 
    src="https://hostname.domain/photo.jpg"
    name="Emma Moreau" 
    size="picture" 
  />
</div>`;

export const AVATAR_CODE_WITH_IMAGE = `<AvatarLib
  src="https://hostname.domain/photo.jpg"
  name="Jane Example"
  size="medium"
/>`;

export const AVATAR_CODE_WITHOUT_IMAGE = `<div className="flex gap-4">
  <AvatarLib name="Farid Simon" size="medium" />
  <AvatarLib name="Gaelle Laurent" size="medium" />
  <AvatarLib name="Emma Moreau" size="medium" />
</div>`;

export const AVATAR_CODE_BROKEN_IMAGE = `<AvatarLib
  src=""
  name="Hugo Michel"
  size="medium"
/>`;

export const AVATAR_CODE_USE_CASE = `<div className="space-y-3">
  <div className="flex items-center gap-3">
    <AvatarLib name="David Leroy" size="medium" />
    <div>
      <p className="font-semibold">David Leroy</p>
      <p className="text-sm opacity-70">Design • Lyon</p>
    </div>
  </div>
  {/* Repeat for the other people */}
</div>`;

export const getAvatarSections = () => [
    {
        title: "Sizes",
        description: "Three sizes for lists and headers: `small`, `medium` (default) and `large`.",
        code: AVATAR_CODE_SIZES,
        component: (
            <div className="flex gap-6 items-center">
                <AvatarLib
                    src="portrait.svg"
                    name="Alice Martin"
                    size="small"
                />
                <AvatarLib
                    src="portrait.svg"
                    name="Bruno Petit"
                    size="medium"
                />
                <AvatarLib
                    src="portrait.svg"
                    name="Chloe Durand"
                    size="large"
                />
            </div>
        )
    },
    {
        title: "Portrait format",
        description: "`size=\"picture\"` shows a large portrait, for the header of a profile page.",
        code: AVATAR_CODE_PICTURE,
        component: (
            <div className="flex gap-8 items-start">
                <AvatarLib
                    src="portrait.svg"
                    name="David Leroy"
                    size="picture"
                />
            </div>
        )
    },
    {
        title: "With an image",
        description: "`src` gives the photo. `name` stays required: it is the alternative text, and the source of the initials.",
        code: AVATAR_CODE_WITH_IMAGE,
        component: (
            <AvatarLib
                src="portrait.svg"
                name="Jane Example"
                size="medium"
            />
        )
    },
    {
        title: "Without an image",
        description: "Without `src`, the first letters of the first and last words of `name` are shown.",
        code: AVATAR_CODE_WITHOUT_IMAGE,
        component: (
            <div className="flex gap-4">
                <AvatarLib
                    name="Farid Simon"
                    size="medium"
                />
                <AvatarLib
                    name="Gaelle Laurent"
                    size="medium"
                />
                <AvatarLib
                    name="Emma Moreau"
                    size="medium"
                />
            </div>
        )
    },
    {
        title: "Image that fails to load",
        description: "Same result as without an image: the initials replace a photo that is missing or cannot be loaded. Nothing to handle on your side.",
        code: AVATAR_CODE_BROKEN_IMAGE,
        component: (
            <AvatarLib
                name="Hugo Michel"
                size="medium"
            />
        )
    },
    {
        title: "In a list of people",
        description: "Next to a name already written on the page. In that case, pass `alt=\"\"` so that screen readers do not read the name twice.",
        code: AVATAR_CODE_USE_CASE,
        component: (
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <AvatarLib
                        src="portrait.svg"
                        name="David Leroy"
                        size="medium"
                    />
                    <div>
                        <p className="font-semibold">David Leroy</p>
                        <p className="text-sm opacity-70">Design • Lyon</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <AvatarLib
                        src="portrait.svg"
                        name="Ines Garcia"
                        size="medium"
                    />
                    <div>
                        <p className="font-semibold">Ines Garcia</p>
                        <p className="text-sm opacity-70">Product • Lille</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <AvatarLib
                        src="portrait.svg"
                        name="Julien Roux"
                        size="medium"
                    />
                    <div>
                        <p className="font-semibold">Julien Roux</p>
                        <p className="text-sm opacity-70">Marketing • Nice</p>
                    </div>
                </div>
            </div>
        )
    }
];