"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getAvatarSections } from "@/atoms/avatar/avatar-lib.constants";

export default function AvatarDemo() {
    return <DemoPage sections={getAvatarSections()} />;
}
