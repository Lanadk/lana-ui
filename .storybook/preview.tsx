import type { Decorator, Preview } from "@storybook/react-vite";
import { ThemeProvider } from "next-themes";
import { NotificationProvider } from "@/molecules/notification/notification-lib";
import "./preview.css";

const withTheme: Decorator = (Story, context) => (
    <ThemeProvider attribute="class" forcedTheme={context.globals.theme ?? "light"}>
        <NotificationProvider>
            <div className="min-h-screen p-6" style={{ background: "var(--lana-background)", color: "var(--lana-foreground)" }}>
                <Story />
            </div>
        </NotificationProvider>
    </ThemeProvider>
);

const preview: Preview = {
    globalTypes: {
        theme: {
            description: "Thème",
            toolbar: {
                title: "Thème",
                icon: "contrast",
                items: [
                    { value: "light", title: "Clair" },
                    { value: "dark", title: "Sombre" },
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: { theme: "light" },
    decorators: [withTheme],
};

export default preview;
