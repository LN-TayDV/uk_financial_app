/**
 * Catalog demo — スクロールバー確認用サンプルデータ（Grid / Tree / ListBox）
 */

export const DEMO_GRID_VISIBLE_ROWS = 5;

/** 一覧・グリッド用の行数（表示行数より多め） */
export const DEMO_SCROLL_ROW_COUNT = 24;

/** Demo tooltip — hover để xem toàn bộ nội dung */
export const DEMO_LONG_TEXT_NAME =
    'Sản phẩm A — tên dài để demo tooltip khi hover';
export const DEMO_LONG_TEXT_DEPT =
    'Phòng Tổng vụ — tên bộ phận dài bị cắt theo cột, hover để xem đầy đủ';
export const DEMO_LONG_TEXT_EDGE =
    'Cột cuối — demo tooltip bám mép phải lưới và xuống dòng';
export const DEMO_LONG_TEXT_ORG =
    'Trụ sở chính — tên tổ chức dài để demo tooltip khi hover';
export const DEMO_LONG_TEXT_REMARKS =
    'Ghi chú dài — FixedTable cắt bớt, hover để xem toàn bộ nội dung';

const DEMO_PERSON_NAMES = [
    'John Smith',
    'Jane Doe',
    'Bob Lee',
    'Misaki Tanaka',
    'Alex Johnson',
    'Sarah Chen',
    'David Miller',
    'Emily Brown',
    'Kenji Yamada',
    'Maria Garcia',
    'Tom Wilson',
    'Lisa Park',
];

const DEPT_LABELS = [
    'Sales',
    'General Affairs',
    'Development',
    'HR',
    'Finance',
    'Planning',
    'Support',
    'Logistics',
];

export type DemoCodeNameRow = {
    code: string;
    name: string;
    description?: string;
    memo?: string;
    remarks?: string;
};

/** 行 001 / 002 に長文を付与 — Code + Name 2 列 tooltip デモ */
export function enrichRowsForTooltipDemo<T extends DemoCodeNameRow>(rows: T[]): T[] {
    return rows.map((row) => {
        if (row.code === '001') {
            return {
                ...row,
                name: DEMO_LONG_TEXT_NAME,
            };
        }
        if (row.code === '002') {
            return {
                ...row,
                name: DEMO_LONG_TEXT_DEPT,
            };
        }
        return row;
    });
}

/** code + name 行を生成（GridList / ListBox 等） */
export function buildDemoCodeNameRows(
    count: number = DEMO_SCROLL_ROW_COUNT,
    withDescription = false,
    tooltipDemo = false,
): DemoCodeNameRow[] {
    const rows = Array.from({length: count}, (_, i) => {
        const code = String(i + 1).padStart(3, '0');
        const baseName = DEMO_PERSON_NAMES[i % DEMO_PERSON_NAMES.length];
        const suffix = i >= DEMO_PERSON_NAMES.length ? ` (${Math.floor(i / DEMO_PERSON_NAMES.length) + 1})` : '';
        const row: DemoCodeNameRow = {
            code,
            name: `${baseName}${suffix}`,
        };
        if (withDescription) {
            row.description = `${DEPT_LABELS[i % DEPT_LABELS.length]} dept`;
        }
        return row;
    });
    return tooltipDemo ? enrichRowsForTooltipDemo(rows) : rows;
}

export type DemoTreeNode = {
    code: string;
    name: string;
    children: DemoTreeNode[];
    selected?: boolean;
};

/** 組織ツリー — tooltip デモ用に ORG1 / ORG1-2 を長文化 */
export function applyTreeTooltipDemo(nodes: DemoTreeNode[]): DemoTreeNode[] {
    return nodes.map((root) => ({
        ...root,
        name: root.code === 'ORG1' ? DEMO_LONG_TEXT_ORG : root.name,
        children: root.children.map((child) =>
            child.code === 'ORG1-2'
                ? {...child, name: DEMO_LONG_TEXT_DEPT}
                : child,
        ),
    }));
}

/** 組織ツリー — 展開時に縦スクロールが出る件数 */
export function buildDemoOrgTree(headOfficeTeams = 18, branchUnits = 10, tooltipDemo = false): DemoTreeNode[] {
    const headChildren: DemoTreeNode[] = Array.from({length: headOfficeTeams}, (_, i) => ({
        code: `ORG1-${String(i + 1).padStart(2, '0')}`,
        name: `Team ${String(i + 1).padStart(2, '0')}`,
        children: [],
    }));
    const branchChildren: DemoTreeNode[] = Array.from({length: branchUnits}, (_, i) => ({
        code: `ORG2-${String(i + 1).padStart(2, '0')}`,
        name: `Unit ${String(i + 1).padStart(2, '0')}`,
        children: [],
    }));
    const tree: DemoTreeNode[] = [
        {code: 'ORG1', name: 'Head office', children: headChildren},
        {code: 'ORG2', name: 'Branch office', children: branchChildren},
    ];
    return tooltipDemo ? applyTreeTooltipDemo(tree) : tree;
}

/** TreeGrid checkbox デモ用 */
export function buildDemoOrgTreeWithCheckbox(
    headOfficeTeams = 18,
    branchUnits = 10,
    tooltipDemo = false,
): DemoTreeNode[] {
    return buildDemoOrgTree(headOfficeTeams, branchUnits, tooltipDemo).map((root, ri) => ({
        ...root,
        selected: ri === 0,
        children: root.children.map((child, ci) => ({
            ...child,
            selected: ci % 2 === 0,
            children: [],
        })),
    }));
}

export type DemoHiringRow = { code: string; name: string; iconNo: string };

/** Listbox Hiring 用 */
export function buildDemoHiringRows(count: number = DEMO_SCROLL_ROW_COUNT, tooltipDemo = false): DemoHiringRow[] {
    const rows = buildDemoCodeNameRows(count, false, tooltipDemo);
    return rows.map((row, i) => ({
        code: row.code,
        name: row.name,
        iconNo: String((i % 9) + 1),
    }));
}

/** SwapList 用 */
export function buildDemoDeptRows(count: number = DEMO_SCROLL_ROW_COUNT, tooltipDemo = false): {
    code: string;
    name: string
}[] {
    const rows = Array.from({length: count}, (_, i) => ({
        code: `E${String(i + 1).padStart(2, '0')}`,
        name: `Department ${String.fromCharCode(65 + (i % 26))}${i >= 26 ? ` ${Math.floor(i / 26) + 1}` : ''}`,
    }));
    if (!tooltipDemo) return rows;
    return rows.map((row) =>
        row.code === 'E02' ? {...row, name: DEMO_LONG_TEXT_DEPT} : row,
    );
}

/** Code / Name 列幅（catalog — Name = Code × 3、TGrid 除く） */
export const DEMO_CODE_COL_WIDTH = 72;
export const DEMO_NAME_COL_WIDTH = DEMO_CODE_COL_WIDTH * 3;

/** ListBox / GridList — tooltip デモ（Code + Name の 2 列） */
export const DEMO_TOOLTIP_LIST_COLUMNS = [
    {key: 'code', length: 4, width: DEMO_CODE_COL_WIDTH},
    {key: 'name', length: 18, width: DEMO_NAME_COL_WIDTH},
] as const;

export const DEMO_TOOLTIP_GRID_COLUMNS = [
    {key: 'code', headerText: 'Code', width: DEMO_CODE_COL_WIDTH},
    {key: 'name', headerText: 'Name', width: DEMO_NAME_COL_WIDTH},
] as const;

/** GridList width デモ — 列合計 > shell で横スクロール（120+200+250=570） */
export const DEMO_GRIDLIST_OVERFLOW_SHELL_WIDTH = 400;

export const DEMO_GRIDLIST_WIDE_COLUMNS = [
    {key: 'code', headerText: 'Code', width: 120},
    {key: 'name', headerText: 'Name', width: 200},
    {key: 'remarks', headerText: 'Remarks', width: 250},
] as const;

export function buildDemoCodeNameRemarksRows(count = DEMO_SCROLL_ROW_COUNT): DemoCodeNameRow[] {
    return buildDemoCodeNameRows(count).map((row, i) => ({
        ...row,
        remarks: i === 0 ? DEMO_LONG_TEXT_REMARKS : `Remark ${row.code}`,
    }));
}

export const DEMO_GRIDLIST_WIDTH_AUTO_LEAD =
    'Không có <strong>width</strong> — shell theo tổng độ rộng cột (Code 72 + Name 216 + gutter cuộn).';

export const DEMO_GRIDLIST_WIDTH_FILL_LEAD =
    '<strong>width 500</strong> — Code cố định 72px; <strong>Name</strong> giãn phần còn lại của shell.';

export const DEMO_GRIDLIST_WIDTH_SCROLL_LEAD =
    '<strong>width 400</strong> nhưng tổng cột <strong>570px</strong> — thanh cuộn ngang (header đồng bộ với body).';

/** ListBox Hiring — tooltip デモ用幅（名称 1 列） */
export const DEMO_LISTBOX_HIRING_WIDTH = 288;

/** SearchBox + Tree / ListBox — catalog デモ幅（SearchBox は Tree / ListBox に同期） */
export const DEMO_SEARCH_TREE_WIDTH = 500;

export const DEMO_TOOLTIP_LEAD =
    'Dòng <strong>001</strong> / <strong>002</strong> — tên dài: hover ô bị cắt (…) để xem tooltip đầy đủ. Bật/tắt <strong>enableTooltip</strong> trong Tùy chọn.';
