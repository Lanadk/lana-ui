"use client"

import { useState } from "react";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getToggleSwitchSections } from "@/molecules/toggle-switch/toggle-switch-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function ToggleSwitchPage() {
    const [isWifiOn, setIsWifiOn] = useState(false);
    const [isBluetoothOn, setIsBluetoothOn] = useState(true);
    const [isNotificationsOn, setIsNotificationsOn] = useState(false);
    const [isSmall, setIsSmall] = useState(false);
    const [isMedium, setIsMedium] = useState(false);

    const sections = getToggleSwitchSections(
        isSmall,
        setIsSmall,
        isMedium,
        setIsMedium,
        isWifiOn,
        setIsWifiOn,
        isBluetoothOn,
        setIsBluetoothOn,
        isNotificationsOn,
        setIsNotificationsOn
    );

    return (
        <div>
            <PageHeaderLib
                title="Toggle Switch"
                subtitle="Composant toggle switch style iOS pour activer/désactiver des options"
            />

            <PageContentLib>
                {sections.map((section, index) => (
                    <ComponentSectionCodeBlockLib
                        key={index}
                        title={section.title}
                        code={section.code}
                    >
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}