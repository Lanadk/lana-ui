import React from "react";
import { CodeViewerLib } from "@/molecules/code-viewer/code-viewer-lib";

const CODE = "SELECT team,\n       count(*) AS orders\nFROM deliveries\nGROUP BY team;";

export const getCodeViewerSections = () => [
    {
        title: "File with a highlighted passage",
        code: `<CodeViewerLib code={sql} language="sql" fileName="orders.sql" highlight={[2, 3]} />`,
        component: <CodeViewerLib code={CODE} language="sql" fileName="orders.sql" highlight={[2, 3]} />,
    },
    {
        title: "Excerpt only",
        code: `<CodeViewerLib code={sql} language="sql" fileName="orders.sql" highlight={[2, 3]} excerpt />`,
        component: <CodeViewerLib code={CODE} language="sql" fileName="orders.sql" highlight={[2, 3]} excerpt />,
    },
];
