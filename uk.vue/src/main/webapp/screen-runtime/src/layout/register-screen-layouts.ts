import type {App} from 'vue';
import AppApprovalLayout from './AppApprovalLayout.vue';
import AppCompareLayout from './AppCompareLayout.vue';
import AppDashboardLayout from './AppDashboardLayout.vue';
import AppDashboardTile from './AppDashboardTile.vue';
import AppFormLayout from './AppFormLayout.vue';
import AppMetricCard from './AppMetricCard.vue';
import AppMetricStripLayout from './AppMetricStripLayout.vue';
import AppInquiryLayout from './AppInquiryLayout.vue';
import AppMasterDetailLayout from './AppMasterDetailLayout.vue';
import AppPairLayout from './AppPairLayout.vue';
import AppPageLayout from './AppPageLayout.vue';
import AppReportLayout from './AppReportLayout.vue';
import AppSplitLayout from './AppSplitLayout.vue';
import AppTabbedDetailLayout from './AppTabbedDetailLayout.vue';
import AppToolbarLayout from './AppToolbarLayout.vue';
import AppWorkspaceLayout from './AppWorkspaceLayout.vue';
import ScreenLayout from './ScreenLayout.vue';
import UkNotificationWidget from './UkNotificationWidget.vue';
import HeaderNavigationMenu from '../navigation/HeaderNavigationMenu.vue';
import AppShellDialog from '../dialog/AppShellDialog.vue';
import TableChartModal from '../dialog/TableChartModal.vue';

const LAYOUT_COMPONENTS = [
    [ScreenLayout, 'screen-layout'],
    [AppPageLayout, 'app-page-layout'],
    [AppWorkspaceLayout, 'app-workspace-layout'],
    [AppMasterDetailLayout, 'app-master-detail-layout'],
    [AppInquiryLayout, 'app-inquiry-layout'],
    [AppTabbedDetailLayout, 'app-tabbed-detail-layout'],
    [AppReportLayout, 'app-report-layout'],
    [AppApprovalLayout, 'app-approval-layout'],
    [AppCompareLayout, 'app-compare-layout'],
    [AppMetricStripLayout, 'app-metric-strip-layout'],
    [AppMetricCard, 'app-metric-card'],
    [AppSplitLayout, 'app-split-layout'],
    [AppPairLayout, 'app-pair-layout'],
    [AppDashboardLayout, 'app-dashboard-layout'],
    [AppDashboardTile, 'app-dashboard-tile'],
    [AppFormLayout, 'app-form-layout'],
    [AppToolbarLayout, 'app-toolbar-layout'],
    [UkNotificationWidget, 'uk-notification-widget'],
    [HeaderNavigationMenu, 'header-navigation-menu'],
    [AppShellDialog, 'app-shell-dialog'],
    [TableChartModal, 'table-chart-modal'],
] as const;

/** ÄÄƒng kÃ½ layout shell @common/screen lÃªn Vue app (mount-screen gá»i má»™t láº§n) */
export function registerScreenLayoutComponents(app: App): void {
    for (const [component, kebab] of LAYOUT_COMPONENTS) {
        app.component(component.name ?? kebab, component);
        app.component(kebab, component);
    }
}
