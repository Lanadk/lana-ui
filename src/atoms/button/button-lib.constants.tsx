"use client"

import { ButtonLib } from "@/atoms/button/button-lib";
import { FaUser } from "react-icons/fa";
import { Plus } from "lucide-react";

export const BUTTON_CODE_VARIANTS = `<div className="flex gap-4">
  <ButtonLib text="Primary" variant="primary" />
  <ButtonLib text="Secondary" variant="secondary" />
  <ButtonLib text="Tertiary" variant="tertiary" />
</div>`;
export const BUTTON_CODE_SIZES = `<div className="flex gap-4 items-center">
  <ButtonLib text="Small" size="small" />
  <ButtonLib text="Medium" size="medium" />
  <ButtonLib text="Large" size="large" />
</div>`;
export const BUTTON_CODE_LUCIDE_ICON = `import { Plus } from "lucide-react";

<ButtonLib text="Add" icon={Plus} />`;
export const BUTTON_CODE_REACT_ICON = `import { FaUser } from "react-icons/fa";

<ButtonLib text="Profile" icon={FaUser} />`;
export const BUTTON_CODE_ICON_ONLY = `<ButtonLib icon={Plus} ariaLabel="Add" size="small" />
<ButtonLib icon={FaUser} ariaLabel="Profile" size="medium" />
<ButtonLib icon={Plus} ariaLabel="Add" size="large" />`;
export const BUTTON_CODE_ON_CLICK = `const [message, setMessage] = useState('');

<ButtonLib
  text="Click Me"
  variant="primary"
  onClick={() => setMessage('Button clicked!')}
/>
{message && <p>{message}</p>}`;

export const getButtonSections = (message: string, setMessage: (msg: string) => void) => [
    {
        title: "Variants",
        description: "One `primary` button per area, for the main action. `secondary` for the alternative, `tertiary` for the rest.",
        code: BUTTON_CODE_VARIANTS,
        component: (
            <div className="flex gap-4 flex-wrap">
                <ButtonLib text="Primary" variant="primary" />
                <ButtonLib text="Secondary" variant="secondary" />
                <ButtonLib text="Tertiary" variant="tertiary" />
            </div>
        )
    },
    {
        title: "Sizes",
        description: "`medium` by default. `small` fits toolbars and tables, `large` a call to action.",
        code: BUTTON_CODE_SIZES,
        component: (
            <div className="flex gap-4 items-center flex-wrap">
                <ButtonLib text="Small" size="small" />
                <ButtonLib text="Medium" size="medium" />
                <ButtonLib text="Large" size="large" />
            </div>
        )
    },
    {
        title: "With a Lucide icon",
        description: "Pass the icon component itself, not an element: `icon={Plus}`, not `icon={<Plus />}`.",
        code: BUTTON_CODE_LUCIDE_ICON,
        component: <ButtonLib text="Add" icon={Plus} />
    },
    {
        title: "With an icon from react-icons",
        description: "Icons of `react-icons` work the same way.",
        code: BUTTON_CODE_REACT_ICON,
        component: <ButtonLib text="Profile" icon={FaUser} />
    },
    {
        title: "Icon only",
        description: "Without `text`, `ariaLabel` is required: it is the only name the button has for a screen reader.",
        code: BUTTON_CODE_ICON_ONLY,
        component: (
            <div className="flex gap-4 items-center flex-wrap">
                <ButtonLib icon={Plus} ariaLabel="Add" size="small" />
                <ButtonLib icon={FaUser} ariaLabel="Profile" size="medium" />
                <ButtonLib icon={Plus} ariaLabel="Add" size="large" />
            </div>
        )
    },
    {
        title: "React to a click",
        description: "Every native `<button>` attribute is accepted: `onClick`, `type`, `disabled`…",
        code: BUTTON_CODE_ON_CLICK,
        component: (
            <div className="space-y-2">
                <ButtonLib
                    text="Click Me"
                    variant="primary"
                    onClick={() => setMessage('Button clicked!')}
                />
                {message && (
                    <p className="text-sm">{message}</p>
                )}
            </div>
        )
    }
];