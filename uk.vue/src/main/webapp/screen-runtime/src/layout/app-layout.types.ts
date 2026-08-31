/** Breadcrumb item for AppToolbarLayout */
export type AppBreadcrumbItem = {
    label: string;
    href?: string;
};

/** Status badge tone for AppApprovalLayout */
export type AppApprovalStatusTone = 'pending' | 'approved' | 'rejected' | 'info';

/** Metric card tone for AppMetricCard */
export type AppMetricTone = 'neutral' | 'up' | 'down' | 'warn';
