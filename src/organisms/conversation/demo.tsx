"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getConversationSections } from "@/organisms/conversation/conversation-lib.constants";

export default function ConversationDemo() {
    return <DemoPage sections={getConversationSections()} />;
}
