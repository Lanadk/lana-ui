declare module "virtual:component-api" {
    const api: Record<string, import("./component-api").ComponentApi>;
    export default api;
}
