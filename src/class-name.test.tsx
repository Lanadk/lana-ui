import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Gauge } from "lucide-react";
import * as lib from "@/index";

// Highlights at once: the real one downloads the grammar, after the end of the test.
jest.mock("react-syntax-highlighter", () => {
    const actual = jest.requireActual("react-syntax-highlighter");
    return { ...actual, PrismAsyncLight: actual.PrismLight };
});

const noop = () => {};
const className = "mt-4 mine";
const sections = [{ id: "a", label: "A", icon: Gauge }];

type Component = { [K in keyof typeof lib]: K extends `${string}Lib` ? K : never }[keyof typeof lib];
/** An invisible spacer has no box of its own; the bubble of a tooltip only exists once open, and is tested below. */
type Special = "AnchorSpacerLib" | "TooltipLib";

// A new component missing here is a type error.
const ELEMENTS: Record<Exclude<Component, Special>, React.ReactElement> = {
    AvatarLib: <lib.AvatarLib className={className} name="Ada Lovelace" />,
    BackLinkLib: <lib.BackLinkLib className={className} href="#" label="Back" />,
    BadgeLib: <lib.BadgeLib className={className} text="New" />,
    BareButtonLib: <lib.BareButtonLib className={className}>Open</lib.BareButtonLib>,
    ButtonLib: <lib.ButtonLib className={className} text="Save" />,
    CheckboxLib: <lib.CheckboxLib className={className} isChecked onToggle={noop} label="Yes" />,
    DifficultyGaugeLib: <lib.DifficultyGaugeLib className={className} level={1} />,
    InputControlLib: <lib.InputControlLib className={className} aria-label="Name" />,
    ScrollHintLib: <lib.ScrollHintLib className={className} target="a" label="More" />,
    SelectControlLib: <lib.SelectControlLib className={className} aria-label="Choice" />,
    SpanLib: <lib.SpanLib className={className}>Text</lib.SpanLib>,
    SpinnerLib: <lib.SpinnerLib className={className} />,
    ToggleSwitchLib: <lib.ToggleSwitchLib className={className} isActive onToggle={noop} label="On" />,
    AccordionLib: <lib.AccordionLib className={className} items={[]} />,
    BentoGridLib: <lib.BentoGridLib className={className}>x</lib.BentoGridLib>,
    BentoTileLib: <lib.BentoTileLib className={className}>x</lib.BentoTileLib>,
    CalloutLib: <lib.CalloutLib className={className}>x</lib.CalloutLib>,
    KpiBarCardLib: <lib.KpiBarCardLib className={className} items={[]} />,
    KpiCardLib: <lib.KpiCardLib className={className} kpiValue={1} kpiLabel="Orders" />,
    SummaryListCardLib: <lib.SummaryListCardLib className={className} items={[]} />,
    ComingSoonLib: <lib.ComingSoonLib className={className}>x</lib.ComingSoonLib>,
    DatedListLib: <lib.DatedListLib className={className} items={[]} />,
    DeviceFrameLib: <lib.DeviceFrameLib className={className}>x</lib.DeviceFrameLib>,
    ErrorStateLib: <lib.ErrorStateLib className={className} />,
    FilterGroupLib: <lib.FilterGroupLib className={className} label="Region">x</lib.FilterGroupLib>,
    FormFieldLib: <lib.FormFieldLib className={className} label="Name">{(id) => <input id={id} />}</lib.FormFieldLib>,
    FormulaLib: <lib.FormulaLib className={className} result="r" numerator="n" legend={[]} />,
    HeadingInfoLib: <lib.HeadingInfoLib className={className} title="Title" info="Info" infoLabel="About" />,
    InfoTipLib: <lib.InfoTipLib className={className}>x</lib.InfoTipLib>,
    InputLib: <lib.InputLib className={className} label="Name" value="" onChange={noop} />,
    JourneyLib: <lib.JourneyLib className={className} steps={[]} ariaLabel="Order" />,
    LinkCardLib: <lib.LinkCardLib className={className} href="#" title="Title" />,
    MatchNavigatorLib: <lib.MatchNavigatorLib className={className} targetRef={{ current: null }} query="a" />,
    MobileDisclosureLib: <lib.MobileDisclosureLib className={className}>x</lib.MobileDisclosureLib>,
    PersonLib: <lib.PersonLib className={className} name="Ada Lovelace" />,
    PersonListLib: <lib.PersonListLib className={className} people={[]} ariaLabel="People" />,
    ProportionBarLib: <lib.ProportionBarLib className={className} segments={[{ id: "a", label: "A", value: 1, color: "red" }]} ariaLabel="Split" />,
    QuoteLib: <lib.QuoteLib className={className} author="Ada Lovelace">x</lib.QuoteLib>,
    RadioCardsLib: <lib.RadioCardsLib className={className} legend="Plan" options={[]} value={null} onSelect={noop} />,
    RangeStepperLib: <lib.RangeStepperLib className={className} label="Rate" value={1} max={2} valueLabel="Value" onChange={noop} />,
    SelectLib: <lib.SelectLib className={className} label="Choice" options={[]} value="" onChange={noop} />,
    SkeletonCardsLib: <lib.SkeletonCardsLib className={className} />,
    StatusBannerLib: <lib.StatusBannerLib className={className} label="Status" text="Text" />,
    StepListLib: <lib.StepListLib className={className} steps={[]} active={0} onSelect={noop} />,
    StepperLib: <lib.StepperLib className={className} index={0} total={2} onChange={noop} />,
    TabsLib: <lib.TabsLib className={className} tabs={[]} activeId="" onChange={noop} ariaLabel="Tabs" idPrefix="t" />,
    TargetTotalLib: <lib.TargetTotalLib className={className} total={1} hint="Hint" dirty={false} applyLabel="Apply" onApply={noop} onCancel={noop} />,
    ThemeSwitcherLib: <lib.ThemeSwitcherLib className={className} />,
    ThresholdBarsLib: <lib.ThresholdBarsLib className={className} bars={[]} />,
    TileGridLib: <lib.TileGridLib className={className} items={[]} />,
    ActivityTracksLib: <lib.ActivityTracksLib className={className} tracks={[]} start="2026-01-01" end="2026-02-01" ariaLabel="Activity" />,
    ActivityCalendarLib: <lib.ActivityCalendarLib className={className} data={[{ date: "2026-01-01", count: 1, level: 1 }]} />,
    AnchorMenuLib: <lib.AnchorMenuLib className={className} sections={sections} />,
    AnchorNavLib: <lib.AnchorNavLib className={className} sections={sections} />,
    AnchorSectionBlockLib: <lib.AnchorSectionBlockLib className={className} id="a" title="A" icon={Gauge}>x</lib.AnchorSectionBlockLib>,
    CodeViewerLib: <lib.CodeViewerLib className={className} code="a" language="json" fileName="a.json" />,
    ConversationLib: <lib.ConversationLib className={className} messages={[{ id: "a", author: "Ada", text: "Hello" }]} />,
    ExpandableCardLib: <lib.ExpandableCardLib className={className} title="Title" itemsLabel="Items" loadItems={async () => []} />,
    FilterBarLib: <lib.FilterBarLib className={className} onQueryChange={noop} />,
    FilterPanelLib: <lib.FilterPanelLib className={className} activeCount={0}>x</lib.FilterPanelLib>,
    HeroPanelLib: <lib.HeroPanelLib className={className} title="Title" />,
    InstallPromptLib: <lib.InstallPromptLib className={className} icon="i" title="Title" description="Text" onDismiss={noop} />,
    NotificationLib: <lib.NotificationLib className={className} notification={{ id: 1, message: "Saved", variant: "info", duration: 0 }} onDismiss={noop} />,
    OrgChartLib: <lib.OrgChartLib className={className} root={{ id: "a", title: "A" }} />,
    PageHeaderCollapsibleSubtitleLib: <lib.PageHeaderCollapsibleSubtitleLib className={className}>x</lib.PageHeaderCollapsibleSubtitleLib>,
    PageHeaderLib: <lib.PageHeaderLib className={className} title="Title" />,
    PageStateLib: <lib.PageStateLib className={className} title="Title" />,
    ScrollProgressLib: <lib.ScrollProgressLib className={className} sections={sections} />,
    TabBarLib: <lib.TabBarLib className={className} sections={sections} />,
    TabPanelLib: <lib.TabPanelLib className={className} id="a">x</lib.TabPanelLib>,
    TableExportActionsLib: <lib.TableExportActionsLib className={className} onExportAction={noop} />,
    TablePaginationLib: <lib.TablePaginationLib className={className} page={1} pageCount={2} onPrevAction={noop} onNextAction={noop} />,
    TableLib: <lib.TableLib className={className} rows={[]} columns={[]} getRowKeyAction={() => ""} />,
    TimelineLib: <lib.TimelineLib className={className} start="2026-01-01" end="2026-12-31" lanes={[]} />,
    AnchorLayoutLib: <lib.AnchorLayoutLib className={className} title="Title" sections={[]}>x</lib.AnchorLayoutLib>,
    BaseLayoutLib: <lib.BaseLayoutLib className={className}>x</lib.BaseLayoutLib>,
    PageContentLib: <lib.PageContentLib className={className}>x</lib.PageContentLib>,
    TabLayoutLib: <lib.TabLayoutLib className={className} title="Title" sections={sections}>x</lib.TabLayoutLib>,
};
/** Their first element is not their box: a button, a wrapper of the text. */
const NOT_FIRST = ["FilterPanelLib", "PageHeaderCollapsibleSubtitleLib"];

describe("className", () => {
    it.each(Object.entries(ELEMENTS))("%s puts it on its root", (name, element) => {
        const { container } = render(<lib.TabSectionProvider ids={["a"]}>{element}</lib.TabSectionProvider>);
        const marked = [...container.querySelectorAll(".mine")];
        expect(marked).toHaveLength(1);
        expect(marked[0]).toHaveClass("mt-4");
        if (!NOT_FIRST.includes(name)) expect(marked[0]).toBe(container.firstElementChild);
    });

    it("TooltipLib puts it on its bubble", async () => {
        render(<lib.TooltipLib className={className} content="Help" delay={0}><button>Open</button></lib.TooltipLib>);
        await userEvent.hover(screen.getByRole("button"));
        expect(await screen.findByRole("tooltip")).toHaveClass("tooltip-lib", "mine");
    });

    it("cn: the last class wins, and the library's sizes are not colors", () => {
        expect(lib.cn("p-5 text-caption text-main", "p-2")).toBe("text-caption text-main p-2");
        expect(lib.cn("text-caption", "text-kpi")).toBe("text-kpi");
    });
});
