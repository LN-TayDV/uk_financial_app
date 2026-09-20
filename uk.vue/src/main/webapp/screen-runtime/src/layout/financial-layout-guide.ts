/** Financial app â€” layout pick guide (plain labels for developers) */
export type FinancialLayoutTier = 'shell' | 'content';

export type FinancialLayoutGuideItem = {
    id: string;
    tag: string;
    tier: FinancialLayoutTier;
    label: string;
    when: string;
    example: string;
    /** Recommended default for new screens */
    primary?: boolean;
    /** UK Design Grammar pattern id (Aâ€“K) when mapped */
    ukPattern?: string;
};

/**
 * UK Pattern â†’ FN layout (SSOT: docs/rebuild/UK_UI_DESIGN_RULES.md)
 * Pick pattern from IA first, then this map â€” never invent layout from components.
 */
export const UK_PATTERN_TO_FN_LAYOUT: Record<string, string> = {
    A: 'app-page-layout + nts-t-grid',
    B: 'app-master-detail-layout',
    C: 'app-master-detail-layout (detail = settings)',
    D: 'app-page-layout + app-form-layout + .uk-app-form-row',
    E: 'app-workspace-layout',
    F: 'app-dashboard-layout (hub Â· .fn-actions--hub)',
    G: 'ScreenDialog + #functions-area-bottom',
    H: 'stepped wizard (rare)',
    I: 'app-page-layout + #actions criteria + report table',
    J: 'app-pair-layout',
    K: 'app-page-layout + matrix (HTML ADR OK)',
};

/** Action bar markup â€” CRUD|Excel left Â· nts-link right */
export const FN_ACTIONS_HALVES_MARKUP =
    '.fn-actions.fn-actions--halves > .fn-actions__main + .fn-actions__support';

/** Top â†’ bottom: pick one shell, then one content layout inside contents */
export const FINANCIAL_LAYOUT_STACK = [
    'ScreenLayout',
    'app-page-layout | app-workspace-layout | content pattern',
] as const;

export const FINANCIAL_LAYOUT_GUIDE: FinancialLayoutGuideItem[] = [
    {
        id: 'screen',
        tag: 'screen-layout',
        tier: 'shell',
        label: 'Screen shell',
        when: 'Every business screen â€” header, function bar, scrollable content',
        example: '@Bean({ path, title }) + mountBean(Class, Index)',
        primary: true,
    },
    {
        id: 'page',
        tag: 'app-page-layout',
        tier: 'content',
        label: 'Standard page',
        when: 'Default â€” title + one form or one grid (inquiry, simple entry)',
        example: 'Account balance inquiry, parameter maintenance',
        primary: true,
    },
    {
        id: 'workspace',
        tag: 'app-workspace-layout',
        tier: 'shell',
        label: 'Menu + work area',
        when: 'Left module menu + main work panel (catalog, settings hub)',
        example: 'Component catalog, multi-section maintenance',
    },
    {
        id: 'list-detail',
        tag: 'app-master-detail-layout',
        tier: 'content',
        label: 'List + detail',
        when: 'Pick a row on the left, show details on the right',
        example: 'Customer list â†’ account details',
        ukPattern: 'B|C',
    },
    {
        id: 'entry',
        tag: 'app-form-layout',
        tier: 'content',
        label: 'Master entry',
        when: 'Registration / edit form with short help text + Save bar',
        example: 'GL account registration, bank branch master',
        ukPattern: 'D',
    },
    {
        id: 'work',
        tag: 'app-toolbar-layout',
        tier: 'content',
        label: 'Work page',
        when: 'Breadcrumb + screen actions + grid or panel below',
        example: 'Payment approval, journal voucher review',
    },
    {
        id: 'inquiry',
        tag: 'app-inquiry-layout',
        tier: 'content',
        label: 'Inquiry',
        when: 'Search criteria on top (collapsible) + results grid below',
        example: 'Transaction history, account search, audit log',
    },
    {
        id: 'tabbed-detail',
        tag: 'app-tabbed-detail-layout',
        tier: 'content',
        label: 'Tabbed detail',
        when: 'One record with multiple sections switched by tabs',
        example: 'Account â†’ overview / transactions / limits',
    },
    {
        id: 'summary',
        tag: 'app-dashboard-layout',
        tier: 'content',
        label: 'Summary board',
        when: 'Home or module landing â€” KPI tiles in a flat grid',
        example: 'Treasury dashboard, branch daily summary',
        ukPattern: 'F',
    },
    {
        id: 'report',
        tag: 'app-report-layout',
        tier: 'content',
        label: 'Report viewer',
        when: 'Print/export toolbar + full-width preview area',
        example: 'Bank statement, GL trial balance, voucher print',
        ukPattern: 'I',
    },
    {
        id: 'approval',
        tag: 'app-approval-layout',
        tier: 'content',
        label: 'Approval',
        when: 'Status badge + voucher meta + actions + document + approval history',
        example: 'Payment approval, journal voucher sign-off',
    },
    {
        id: 'compare',
        tag: 'app-compare-layout',
        tier: 'content',
        label: 'Compare',
        when: 'Side-by-side panes for matching or reconciliation',
        example: 'Bank reconciliation, GL vs sub-ledger',
    },
    {
        id: 'metric-strip',
        tag: 'app-metric-strip-layout',
        tier: 'content',
        label: 'Metric strip',
        when: 'KPI row above grid or panel â€” compact daily summary',
        example: 'Treasury position above payment queue',
    },
    {
        id: 'pair',
        tag: 'app-pair-layout',
        tier: 'content',
        label: 'Tableâ€–Chart pair',
        when: 'A table and its companion chart, or exactly 2 charts, must read as one comparison â€” fixed 50/50, never a resizable/asymmetric split (see app-compare-layout for that). Auto-stacks below 960px.',
        example: 'CAPEX trend table beside its chart, revenue vs budget side-by-side',
        ukPattern: 'J',
    },
];
