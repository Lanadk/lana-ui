"use client"

import { ToggleSwitchLib } from "@/atoms/toggle-switch/toggle-switch-lib";

export const TOGGLE_CODE_SIZES = `const [isSmall, setIsSmall] = useState(false);
const [isMedium, setIsMedium] = useState(false);

<div className="flex gap-6 items-center">
  <ToggleSwitchLib
    isActive={isSmall}
    onToggle={() => setIsSmall(!isSmall)}
    label="Small"
    size="small"
  />
  <ToggleSwitchLib
    isActive={isMedium}
    onToggle={() => setIsMedium(!isMedium)}
    label="Medium"
    size="medium"
  />
</div>`;

export const TOGGLE_CODE_WITHOUT_LABEL = `const [isActive, setIsActive] = useState(false);

<ToggleSwitchLib 
  isActive={isActive}
  onToggle={() => setIsActive(!isActive)}
  ariaLabel="Wi-Fi"
/>`;

export const TOGGLE_CODE_WITH_LABEL = `const [isBluetoothOn, setIsBluetoothOn] = useState(true);

<ToggleSwitchLib 
  isActive={isBluetoothOn}
  onToggle={() => setIsBluetoothOn(!isBluetoothOn)}
  label="Bluetooth"
/>`;

export const TOGGLE_CODE_WITH_TRIGGER = `const [isNotificationsOn, setIsNotificationsOn] = useState(false);

<ToggleSwitchLib 
  isActive={isNotificationsOn}
  onToggle={() => {
    setIsNotificationsOn(!isNotificationsOn);
    alert(isNotificationsOn ? 'Disabled!' : 'Enabled!');
  }}
  label="Notifications"
/>
<p>State: {isNotificationsOn ? 'Enabled ✅' : 'Disabled ❌'}</p>`;

// Returns the sections to display
export const getToggleSwitchSections = (
    isSmall: boolean,
    setIsSmall: (value: boolean) => void,
    isMedium: boolean,
    setIsMedium: (value: boolean) => void,
    isWifiOn: boolean,
    setIsWifiOn: (value: boolean) => void,
    isBluetoothOn: boolean,
    setIsBluetoothOn: (value: boolean) => void,
    isNotificationsOn: boolean,
    setIsNotificationsOn: (value: boolean) => void
) => [
    {
        title: "Sizes",
        description: "`medium` by default, `small` for a dense settings list.",
        code: TOGGLE_CODE_SIZES,
        component: (
            <div className="flex gap-6 items-center">
                <ToggleSwitchLib
                    isActive={isSmall}
                    onToggle={() => setIsSmall(!isSmall)}
                    label="Small"
                    size="small"
                />
                <ToggleSwitchLib
                    isActive={isMedium}
                    onToggle={() => setIsMedium(!isMedium)}
                    label="Medium"
                    size="medium"
                />
            </div>
        )
    },
    {
        title: "Without a label",
        description: "When the text is elsewhere on the page, name the switch with `ariaLabel`.",
        code: TOGGLE_CODE_WITHOUT_LABEL,
        component: (
            <ToggleSwitchLib
                isActive={isWifiOn}
                onToggle={() => setIsWifiOn(!isWifiOn)}
                ariaLabel="Wi-Fi"
            />
        )
    },
    {
        title: "With a label",
        description: "`label` is written on the right and is part of the clickable area.",
        code: TOGGLE_CODE_WITH_LABEL,
        component: (
            <ToggleSwitchLib
                isActive={isBluetoothOn}
                onToggle={() => setIsBluetoothOn(!isBluetoothOn)}
                label="Bluetooth"
            />
        )
    },
    {
        title: "React to the change",
        description: "`onToggle` is called at each change: save the setting there, the user does not expect a confirmation button.",
        code: TOGGLE_CODE_WITH_TRIGGER,
        component: (
            <div className="space-y-2">
                <ToggleSwitchLib
                    isActive={isNotificationsOn}
                    onToggle={() => setIsNotificationsOn(!isNotificationsOn)}
                    label="Notifications"
                />
                <p className="text-sm">{`State: ${isNotificationsOn ? 'Enabled ✅' : 'Disabled ❌'}`}</p>
            </div>
        )
    }
];