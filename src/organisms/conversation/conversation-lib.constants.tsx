import React from "react";
import { ConversationLib } from "@/organisms/conversation/conversation-lib";

const messages = [
    { id: "1", author: "Alice Martin", tag: "Support", tagColor: "var(--lana-chart-1)", text: "Has order 128 shipped?" },
    { id: "2", author: "Alice Martin", text: "The customer expects an answer today." },
    { id: "3", author: "Bruno Petit", text: "Yes, it left the warehouse this morning.", outgoing: true },
];

export const getConversationSections = () => [
    {
        title: "Received on the left, sent on the right",
        description: "`outgoing` puts a message on the right. Messages in a row by the same author are grouped.",
        code: `<ConversationLib caption="March 12" messages={messages} />`,
        component: <ConversationLib caption="March 12" messages={messages} />,
    },
];
