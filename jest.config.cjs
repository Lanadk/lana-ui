/** @type {import('jest').Config} */
module.exports = {
    testEnvironment: "jsdom",
    setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
    transform: {
        "^.+\\.[jt]sx?$": ["ts-jest", {
            tsconfig: {
                jsx: "react-jsx",
                allowJs: true,
                module: "commonjs",
                moduleResolution: "node10",
                esModuleInterop: true,
                isolatedModules: true,
            },
        }],
    },
    // Published as ES modules only.
    transformIgnorePatterns: ["/node_modules/(?!(react-activity-calendar|refractor|hastscript|hast-util-parse-selector|property-information|space-separated-tokens|comma-separated-tokens|parse-entities|character-entities|character-entities-legacy|character-reference-invalid|decode-named-character-reference|is-decimal|is-hexadecimal|is-alphanumerical|is-alphabetical)/)"],
    moduleNameMapper: {
        "^react-syntax-highlighter/dist/esm/(.*)$": "react-syntax-highlighter/dist/cjs/$1",
        "^@/(.*)$": "<rootDir>/src/$1",
        "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    },
    collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/**/*.test.{ts,tsx}", "!src/**/*.d.ts"],
    // lcov.info is read by SonarQube Cloud.
    coverageReporters: ["lcovonly", "text-summary"],
    testPathIgnorePatterns: ["/node_modules/", "/dist/", "/storybook-static/"],
};
