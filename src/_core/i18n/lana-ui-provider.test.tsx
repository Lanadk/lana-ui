import { AvatarLib } from "@/atoms/avatar/avatar-lib";
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
    LanaUIProvider,
    mergeLabels,
    useLanaLabels,
    useLanaLocale,
} from "@/_core/i18n/lana-ui-provider";
import { LANA_LABELS_EN, LANA_LABELS_FR } from "@/_core/i18n/lana-labels";

function Probe() {
    const labels = useLanaLabels();
    const locale = useLanaLocale();
    return (
        <p>
            {labels.common.loading} | {labels.common.noData} | {labels.chart.showAll} | {locale}
        </p>
    );
}

describe("mergeLabels", () => {
    it("without overrides: the base set as is", () => {
        expect(mergeLabels(LANA_LABELS_FR)).toBe(LANA_LABELS_FR);
    });

    it("partial override of a group: the group's other labels and the other groups stay", () => {
        const merged = mergeLabels(LANA_LABELS_FR, { common: { loading: "Patientez" } });

        expect(merged.common.loading).toBe("Patientez");
        expect(merged.common.noData).toBe(LANA_LABELS_FR.common.noData);
        expect(merged.chart).toEqual(LANA_LABELS_FR.chart);
        expect(LANA_LABELS_FR.common.loading).toBe("Chargement…");
    });

    it("an undefined label inside a group is ignored", () => {
        const merged = mergeLabels(LANA_LABELS_FR, { common: { apply: undefined, loading: "Patientez" } });
        expect(merged.common).toEqual({ ...LANA_LABELS_FR.common, loading: "Patientez" });
    });

    it("the French set translates the themes and the code buttons", () => {
        const { themeSwitcher, codeBlock } = LANA_LABELS_FR;
        expect([themeSwitcher.light, themeSwitcher.dark]).toEqual(["Clair", "Sombre"]);
        expect(codeBlock).toEqual({ show: "▶ Afficher le code", hide: "▼ Masquer le code" });
    });

    it("an undefined group in the overrides is ignored", () => {
        const merged = mergeLabels(LANA_LABELS_FR, { common: undefined });
        expect(merged.common).toEqual(LANA_LABELS_FR.common);
    });
});

describe("label sets", () => {
    it("French has exactly the same keys as English", () => {
        const keysOf = (o: object): string[] =>
            Object.entries(o).flatMap(([k, v]) => (v !== null && typeof v === "object" ? keysOf(v).map((c) => `${k}.${c}`) : [k]));
        expect(keysOf(LANA_LABELS_EN).sort()).toEqual(keysOf(LANA_LABELS_FR).sort());
    });
});

describe("LanaUIProvider", () => {
    it("without a provider: English, en-US", () => {
        render(<Probe />);
        expect(screen.getByText("Loading… | No data | Show all | en-US")).toBeInTheDocument();
    });

    it("provider without options: same defaults", () => {
        render(<LanaUIProvider><Probe /></LanaUIProvider>);
        expect(screen.getByText("Loading… | No data | Show all | en-US")).toBeInTheDocument();
    });

    it("French base set, one override and a locale", () => {
        render(
            <LanaUIProvider base={LANA_LABELS_FR} labels={{ chart: { showAll: "Everything" } }} locale="en-GB">
                <Probe />
            </LanaUIProvider>,
        );
        expect(
            screen.getByText(`${LANA_LABELS_FR.common.loading} | ${LANA_LABELS_FR.common.noData} | Everything | en-GB`),
        ).toBeInTheDocument();
    });
});

describe("imageComponent", () => {
    const Custom = ({ alt }: { alt: string }) => <span data-testid="custom">{alt}</span>;

    it("is used by every avatar, unless the avatar has its own", () => {
        render(
            <LanaUIProvider imageComponent={Custom}>
                <AvatarLib name="Alice Martin" src="/a.jpg" />
                <AvatarLib name="Bruno Petit" src="/b.jpg" imageComponent={() => <i>own</i>} />
            </LanaUIProvider>,
        );
        expect(screen.getAllByTestId("custom").map((e) => e.textContent)).toEqual(["Alice Martin"]);
        expect(screen.getByText("own")).toBeInTheDocument();
    });
});
