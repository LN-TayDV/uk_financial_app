/**
 * Catalog — TGrid code snippets（demo catalog-state.ts と同期）
 */

/** 1. テンプレート — nts-t-grid + ref */
export const TGRID_TEMPLATE_USAGE = `<script setup lang="ts">
import { reactive, ref } from 'vue';
import { createTGridOptions, FEATURE } from 'nts.uk.vue.web';

const tgridRef = ref(null);
const tgridOptions = reactive(createTGridOptions({
  /* columns · dataSource · features · ntsControls — 下記スニペット参照 */
}));

// ref API 例
function onValidate() {
  const errs = tgridRef.value?.validate(true) ?? [];
  console.log(errs.length === 0 ? 'OK' : errs);
}
</script>

<template>
  <nts-t-grid ref="tgridRef" :options="tgridOptions" />
</template>`;

/** 2. columns + dataSource + features */
export const TGRID_OPTIONS_USAGE = `import { reactive } from 'vue';
import { createTGridOptions, FEATURE } from 'nts.uk.vue.web';

const tgridOptions = reactive(createTGridOptions({
  primaryKey: 'id',
  gridId: 'demo-tgrid',        // localStorage（列幅・filter 状態）のキー
  width: 1080,
  height: 300,
  columns: [
    { key: 'code', headerText: 'Code', width: 80, ntsControl: 'CodeLink' },
    { key: 'name', headerText: 'Name', width: 120, ntsControl: 'NameEditor' },
    { key: 'qty', headerText: 'Qty', width: 60, ntsControl: 'QtyEditor' },
    { key: 'workDate', headerText: 'Date', width: 100, dataType: 'date', ntsControl: 'DateEditor' },
    { key: 'workTime', headerText: 'Time', width: 70, dataType: 'time', ntsControl: 'TimeEditor' },
    { key: 'mode', headerText: 'Mode', width: 160, ntsControl: 'ModeSwitch' },
    { key: 'status', headerText: 'state', width: 100, ntsControl: 'StatusEditor' },
    { key: 'memo', headerText: 'Memo', width: 80, ntsControl: 'MemoLabel' },
    { key: 'flag', headerText: 'Flag', width: 48, ntsControl: 'Flag', checkbox: true },
    { key: 'action', headerText: 'Action', width: 58, ntsControl: 'DetailBtn' },
    { key: 'del', headerText: 'Delete', width: 64, ntsControl: 'RowDelete' },
    { key: 'edgeNote', headerText: 'Edge', width: 72, ntsControl: 'EdgeLabel' },
  ],
  dataSource: [
    { id: 1, code: 'C001', name: 'Product A', qty: 10, flag: true, mode: 'D', status: 'A',
      memo: 'Memo A', workDate: '20250601', workTime: '09:30' },
    /* ... */
  ],
  notice: (dirty, id, key) => {
    if (dirty) console.log('cell changed', id, key);
  },
  features: [
    { name: FEATURE.PAGING, pageSize: 3, currentPageIndex: 0 },
    { name: FEATURE.COLUMN_FIX, columnSettings: [{ columnKey: 'code', isFixed: true }] },
    { name: FEATURE.SUMMARIES, columnSettings: [{ columnKey: 'qty', summaryCalculator: 'Number' }] },
    { name: FEATURE.SORTING, columnSettings: [] },
    { name: FEATURE.COPY },
    { name: FEATURE.RESIZING },
    { name: FEATURE.WIDTH_SAVE },
    {
      name: FEATURE.FILTERING,
      /* columnSettings 指定時 — リストに無い列は filter 不可（下記 FILTERING 参照） */
      columnSettings: [
        { columnKey: 'name', allowFiltering: true },
        { columnKey: 'qty', allowFiltering: true, dataType: 'number' },
        { columnKey: 'workDate', allowFiltering: true, dataType: 'date' },
        { columnKey: 'workTime', allowFiltering: true, dataType: 'time' },
      ],
    },
  ],
  ntsControls: [ /* 下記 NTS_CONTROLS 参照 */ ],
}));`;

/** 3. ntsControls — セル内 UI */
export const TGRID_NTS_CONTROLS_USAGE = `// columns[].ntsControl の name と対応させる
ntsControls: [
  {
    name: 'CodeLink',
    controlType: 'LinkLabel',
    click: (rowId) => console.log('link', rowId),
  },
  { name: 'NameEditor', controlType: 'TextBox' },
  { name: 'QtyEditor', controlType: 'TextBox' },
  { name: 'DateEditor', controlType: 'DatePicker', format: 'yyyy/mm/dd' },
  { name: 'TimeEditor', controlType: 'TextBox' },
  {
    name: 'ModeSwitch',
    controlType: 'SwitchButtons',
    options: [
      { code: 'D', name: 'Day' },
      { code: 'M', name: 'Month' },
      { code: 'Y', name: 'Year' },
    ],
    optionsText: 'name',
    optionsValue: 'code',
    /* 行ごとに表示ボタンを制限 */
    distinction: {
      '1': ['D', 'M'],
      '3': ['D'],
    },
  },
  {
    name: 'StatusEditor',
    controlType: 'ComboBox',
    list: [
      { code: 'A', name: 'Active' },
      { code: 'B', name: 'Inactive' },
    ],
  },
  { name: 'MemoLabel', controlType: 'Label' },
  { name: 'Flag', controlType: 'CheckBox' },
  {
    name: 'DetailBtn',
    controlType: 'Button',
    text: 'Go',
    click: (row) => console.log('button', row.code),
  },
  { name: 'RowDelete', controlType: 'DeleteButton', text: '×' },
  { name: 'EdgeLabel', controlType: 'Label' },
]`;

/** 4. ヘッダ filter — ホワイトリスト + control 列の自動除外 */
export const TGRID_FILTERING_USAGE = `// FEATURE.FILTERING — ヘッダクリックで filter / sort ポップアップ
{
  name: FEATURE.FILTERING,
  columnSettings: [
    { columnKey: 'name', allowFiltering: true },
    { columnKey: 'qty', allowFiltering: true, dataType: 'number' },
    { columnKey: 'workDate', allowFiltering: true, dataType: 'date' },
    { columnKey: 'workTime', allowFiltering: true, dataType: 'time' },
  ],
}

// ルール:
// · columnSettings を指定した場合 — リストにある列のみ filter 可能
// · CheckBox / Button / DeleteButton / SwitchButtons 列 — 自動で filter 対象外
// · FILTERING 有効時 — sort もポップアップ経由（非 filter 列のヘッダ click は無視）
// · gridId ごとに filter 状態を localStorage 保存（列設定変更時は古い状態を無視）`;

/** 4b. 省略テキスト — hover で全文ツールチップ（legacy INFOBULLE） */
export const TGRID_TOOLTIP_USAGE = `// FEATURE.INFOBULLE — 列幅で切れたテキストに hover で全文表示
features: [
  { name: FEATURE.INFOBULLE },
]
// demo: row C001 — Name / Memo / Edge 長文（catalog-state.ts）

// 列ごとにカスタム tooltip:
// columns: [{ key: 'code', tooltip: (row) => row.memo ?? '' }]`;
export const TGRID_REF_API_USAGE = `const tgridRef = ref(null);

// 検証
tgridRef.value?.validate(true);
tgridRef.value?.viewErrors();
tgridRef.value?.clearErrors();

// チェックボックス列
tgridRef.value?.checkAll('flag');
tgridRef.value?.uncheckAll('flag');

// セル状態（disable / lock / error 等）
import { CELL_COLOR } from 'nts.uk.vue.web';
tgridRef.value?.setState(rowId, 'qty', [CELL_COLOR.Disable]);
tgridRef.value?.setState(rowId, 'name', [CELL_COLOR.Lock]);
tgridRef.value?.clearState([rowId]);

// 行の ntsControl 無効化
tgridRef.value?.disableNtsControlAt(rowId, 'status');
tgridRef.value?.enableNtsControlAt(rowId, 'status');

// データ
tgridRef.value?.updateCell(rowId, 'name', 'New name');
tgridRef.value?.getDataSource();`;

/** 6. インライン編集 — TextBox / Time / DatePicker */
export const TGRID_EDITING_USAGE = `// columns[].ntsControl → ntsControls[].controlType
{ key: 'name', ntsControl: 'NameEditor' },
{ key: 'qty', ntsControl: 'QtyEditor', dataType: 'number' },
{ key: 'workDate', ntsControl: 'DateEditor', dataType: 'date' },
{ key: 'workTime', ntsControl: 'TimeEditor', dataType: 'time' },

ntsControls: [
  { name: 'NameEditor', controlType: 'TextBox' },
  { name: 'QtyEditor', controlType: 'TextBox' },
  { name: 'DateEditor', controlType: 'DatePicker', format: 'yyyy/mm/dd' },
  { name: 'TimeEditor', controlType: 'TextBox' },
  { name: 'StatusEditor', controlType: 'ComboBox', list: [...] },
  { name: 'ModeSwitch', controlType: 'SwitchButtons', options: [...] },
]

// 編集の開始方法（TextBox / Time）
// · ダブルクリック
// · セル選択 → F2
// · セル選択 → 文字入力（type-to-edit）
// · Enter で確定 · Escape でキャンセル
// DatePicker / ComboBox — セルクリックで即編集`;

/** 7. セル検証 — columns[].constraint のみ（dataType では推論しない） */
export const TGRID_VALIDATION_USAGE = `import { errors as errorsApi, getErrors } from 'nts.uk.vue.web';

const errorVm = getErrors();
const gridHostRef = ref<HTMLElement | null>(null);

// 検証は columns[].constraint のみ — nts-text/number-editor の constraint prop と同じ
// primitiveValue: HalfInt | EmployeeCode | Date | StandardTimeWithDay | …
// required / min / max / decimallength / checkInputAny も column または BE primitive で解決
const tgridOptions = reactive(createTGridOptions({
  columns: [
    { key: 'name', ntsControl: 'NameEditor', constraint: { required: true } },
    { key: 'code', ntsControl: 'CodeEditor',
      constraint: { primitiveValue: 'EmployeeCode' } },
    { key: 'qty', ntsControl: 'QtyEditor', dataType: 'number',
      constraint: { primitiveValue: 'HalfInt' } },
    { key: 'workDate', ntsControl: 'DateEditor', dataType: 'date',
      constraint: { primitiveValue: 'Date' } },
    { key: 'workTime', ntsControl: 'TimeEditor', dataType: 'time',
      constraint: { primitiveValue: 'StandardTimeWithDay' } },
  ],
  errorColumns: ['name', 'code', 'qty', 'workDate', 'workTime'],
  errorOccurred: () => {
    errorsApi.clearAllGridErrors();
    errorVm.forGrid.value = true;
    for (const e of tgridRef.value?.errors?.(true) ?? []) {
      errorsApi.addCell({
        grid: gridHostRef.value,
        rowId: e.id,
        columnKey: e.columnKey,
        message: e.message,
        code: e.messageId ?? '',
      });
    }
  },
  errorResolved: () => {
    errorsApi.clearAllGridErrors();
    errorVm.forGrid.value = false;
  },
}));

// validate on mount + after edit commit (built-in)
// tgridRef.value.validate(true) — all pages when paging
// Error cells: mgrid-error + click error row → focus & blink`;

/** CatalogPageLayout — メイン Usage タブ用（短縮版） */
export const TGRID_CATALOG_VUE_USAGE = `${TGRID_TEMPLATE_USAGE}

// --- options 詳細 ---
${TGRID_OPTIONS_USAGE}`;
