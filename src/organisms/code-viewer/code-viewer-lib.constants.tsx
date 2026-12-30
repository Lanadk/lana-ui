import React from "react";
import { CodeViewerLib } from "@/organisms/code-viewer/code-viewer-lib";

const CODE = "SELECT team,\n       count(*) AS orders\nFROM deliveries\nGROUP BY team;";

export const getCodeViewerSections = () => [
    {
        title: "File with a highlighted passage",
        description: "`highlight` holds the first and last lines to point out, starting at 1. Pass `code={null}` while the file loads.",
        code: `<CodeViewerLib code={sql} language="sql" fileName="orders.sql" highlight={[2, 3]} />`,
        component: <CodeViewerLib code={CODE} language="sql" fileName="orders.sql" highlight={[2, 3]} />,
    },
    {
        title: "Excerpt only",
        description: "`excerpt` keeps the highlighted lines and hides the rest.",
        code: `<CodeViewerLib code={sql} language="sql" fileName="orders.sql" highlight={[2, 3]} excerpt />`,
        component: <CodeViewerLib code={CODE} language="sql" fileName="orders.sql" highlight={[2, 3]} excerpt />,
    },
];
