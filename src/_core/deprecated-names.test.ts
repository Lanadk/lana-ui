import { BaseLayout, BaseLayoutLib } from "@/template/base-layout/base-layout-lib";
import { AnchorLayout, AnchorLayoutLib } from "@/template/anchor-layout/anchor-layout-lib";
import { TabLayout, TabLayoutLib } from "@/template/tab-layout/tab-layout-lib";
import { AnchorSpacer, AnchorSpacerLib } from "@/organisms/anchor-section/anchor-spacer-lib";
import { TableExportActions, TableExportActionsLib } from "@/organisms/table/components/table-export-actions-lib";
import { PageHeaderCollapsibleSubtitle, PageHeaderCollapsibleSubtitleLib } from "@/organisms/page-header/page-header-collapsible-subtitle-lib";
import { ChartLoadingFrame, ChartLoadingFrameLib } from "@/organisms/chart/lazy-charts";

describe("deprecated names", () => {
    it("still give the renamed components", () => {
        const names = [
            [BaseLayout, BaseLayoutLib],
            [AnchorLayout, AnchorLayoutLib],
            [TabLayout, TabLayoutLib],
            [AnchorSpacer, AnchorSpacerLib],
            [TableExportActions, TableExportActionsLib],
            [PageHeaderCollapsibleSubtitle, PageHeaderCollapsibleSubtitleLib],
            [ChartLoadingFrame, ChartLoadingFrameLib],
        ];
        for (const [oldName, newName] of names) expect(oldName).toBe(newName);
    });
});
