"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getInstallPromptSections } from "@/organisms/install-prompt/install-prompt-lib.constants";

export default function InstallPromptDemo() {
    return <DemoPage sections={getInstallPromptSections()} />;
}
