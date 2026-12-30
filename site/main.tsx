import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "next-themes";
import { NotificationProvider } from "@/organisms/notification/notification-lib";
import { App } from "./app";
import "./site.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ThemeProvider attribute="class" themes={["light", "dark", "accessible"]} defaultTheme="light" enableSystem={false}>
            <NotificationProvider>
                <App />
            </NotificationProvider>
        </ThemeProvider>
    </StrictMode>,
);
