/**
 * Shared catalog page state (provide/inject)
 * Uses any where demo types are unknown
 */
import {
    computed,
    inject,
    type InjectionKey,
    nextTick,
    onMounted,
    onUnmounted,
    provide,
    reactive,
    ref,
    watch,
} from 'vue';
import {
    CELL_COLOR,
    createTGridOptions,
    errors as errorsApi,
    FEATURE,
    formatDate,
    getErrors,
    getMessage,
    hidePopup,
    initPopup,
    openPopup,
    parseMoment,
    showPopup,
    SVG_ICONS,
    togglePopup,
    vueComponents,
} from 'nts.uk.vue.web';
import {demoNumberedIconIds, sortSvgIconNames} from './feedback-icons';

export function createDemoCatalogState() {
    const componentNames = Object.keys(vueComponents).sort();
    const errorVm = getErrors();


    let destroyDemoPopup: (() => void) | undefined;
    let closeModalPopup: (() => void) | undefined;
    /* --- sample data --- */
    const comboOptions = [
        {code: 'A01', name: 'Tokyo'},
        {code: 'A02', name: 'Osaka'},
        {code: 'A03', name: 'Nagoya'},
    ];
    const checkOptions = [
        {value: 1, name: 'Mon'},
        {value: 2, name: 'Tue'},
        {value: 4, name: 'Wed'},
    ];
    const radioTabs = [
        {id: 't1', title: 'Tab 1'},
        {id: 't2', title: 'Tab 2'},
        {id: 't3', title: 'Tab 3'},
    ];
    const listRows = [
        {code: '001', name: 'John Smith'},
        {code: '002', name: 'Jane Doe'},
        {code: '003', name: 'Bob Lee'},
    ];
    const fixedTableSelectedIndex = ref(-1);
    const swapAll = [
        {code: 'E01', name: 'Dept A'},
        {code: 'E02', name: 'Dept B'},
        {code: 'E03', name: 'Dept C'},
        {code: 'E04', name: 'Dept D'},
    ];
    const treeData = [
        {
            code: 'ORG1',
            name: 'Head office',
            children: [
                {code: 'ORG1-1', name: 'Sales', children: []},
                {code: 'ORG1-2', name: 'General Affairs', children: []},
            ],
        },
        {code: 'ORG2', name: 'Branch office', children: []},
    ];
    const fnItems = [
        {
            text: 'register', icon: '', action: () => {
            }
        },
        {
            text: 'Edit', icon: '', action: () => {
            }
        },
        {
            text: 'Delete', icon: '', action: () => {
            }
        },
    ];
    const legendItems = [
        {color: '#4a90d9', label: 'Confirmed'},
        {color: '#e8a838', label: 'Unconfirmed'},
        {color: '#ccc', label: 'targetoutside'},
    ];
    const tableCells = [
        {id: 'c1', label: '1Mon', row: 0, col: 0},
        {id: 'c2', label: '2Mon', row: 0, col: 1},
        {id: 'c3', label: '3Mon', row: 0, col: 2},
        {id: 'c4', label: '4Mon', row: 1, col: 0},
    ];

    /* --- v-models --- */
    const textVal = ref('Sample text');
    const numVal = ref(100);
    const comboVal = ref('A01');
    const dateVal = ref('2026/06/04');
    const dateJumpVal = ref('2026/06/04');
    const dateWeekVal = ref('2026/06/04');
    const dateWeekFullVal = ref('2026/06/04');
    const yearMonthVal = ref('2026/06');
    const yearVal = ref('2026');
    const fiscalYearVal = ref('2026');
    const dateRange = ref({startDate: '2026/06/01', endDate: '2026/06/30'});
    const dateRangeJump = ref({startDate: '2026/06/01', endDate: '2026/06/30'});
    const dateRangeMax = ref({startDate: '2026/01/01', endDate: '2026/12/31'});
    const timeVal = ref('09:30');
    const multilineVal = ref('Multiline\nText');
    const timeWithDay = ref(1500);
    const dateTimePair = ref('2026/06/04 14:00:00');
    const dateTimeRange = ref({
        start: '2026/06/01 09:00:00',
        end: '2026/06/30 18:00:00',
    });
    const colorVal = ref('#4a90d9');
    const monthDays = ref(315);
    const checkSingle = ref(true);
    const checkMulti = ref<any>([1]);
    const radioVal = ref('r1');
    const radioGroupVal = ref('g1');
    const radioGroupOpts = [
        {id: 'g1', title: 'Group A'},
        {id: 'g2', title: 'Group B'},
        {id: 'g3', title: 'Group C'},
    ];
    const radioGroup = ref('t1');
    const switchVal = ref<any>('on');
    const linkBtnVal = ref(true);
    const linkIconVal = ref<any>(undefined);
    const scheduleVal = ref(false);
    const listSel = ref('001');
    const listSelMulti = ref<any>([]);
    const sidebarActive = ref(0);
    const sidebarTabs = reactive([
        {id: 'sb-tab-1', label: 'Basic'},
        {id: 'sb-tab-2', label: 'Details'},
    ]);
    const sidebarDemoRef = ref<any>(null);
    const listboxDemoRef = ref<any>(null);
    const userGuideRef = ref<any>(null);
    const multiUploadRef = ref<any>(null);
    const multiUploadLog = ref('');
    const fileUploadRef = ref<any>(null);
    const fileUploadLog = ref('');
    const passthroughGridRef = ref<any>(null);
    const passthroughGridSel = ref('');
    const passthroughGridOptions = reactive<any>({
        primaryKey: 'code',
        gridId: 'demo-passthrough-grid',
        dataSource: [...listRows],
        columns: [
            {key: 'code', headerText: 'Code', width: 90},
            {key: 'name', headerText: 'Name', width: 160},
        ],
        features: [{name: 'Selection', multipleSelection: false}],
    });
    const searchBoxHighlightRef = ref<any>(null);
    const searchBoxFilterRef = ref<any>(null);
    const searchPipelineLog = ref('');
    const treeGridCheckboxData = ref([
        {
            code: 'ORG1',
            name: 'Head office',
            selected: true,
            children: [
                {code: 'ORG1-1', name: 'Sales', selected: false, children: [] as any[]},
                {code: 'ORG1-2', name: 'General Affairs', selected: true, children: [] as any[]},
            ],
        },
        {code: 'ORG2', name: 'Branch office', selected: false, children: [] as any[]},
    ]);
    const treeGridCheckboxSel = ref('ORG1');
    const treeGridCheckboxCols: any[] = [
        {key: 'name', header: 'Organization name'},
        {key: 'selected', header: 'Select', formatType: 'checkbox', parentCompute: true},
    ];
    const pdfPreviewFiles = ref<any>([]);
    const pdfPreviewKey = ref(0);

    function onPdfPreviewFileChange(e: any) {
        const input = e.target as any;
        pdfPreviewFiles.value = input.files ? Array.from(input.files) : [];
        pdfPreviewKey.value += 1;
    }

    const jqueryExtLog = ref('');
    /** swaplist demo: right list object array */
    const swapSel = ref<any>([{code: 'E01', name: 'Dept A'}]);
    const treeSel = ref('ORG1-1');
    const treeGridSel = ref('ORG1');
    const charset = ref(1);
    const fileName = ref('');
    const imageUrl = ref('');
    const accordionEnable = ref(true);
    /** demo — each nts-accordion has independent active (shared state syncs) */
    const accordionActiveBasic = ref<any>(false);
    const accordionActiveWithActions = ref<any>(false);
    const accordionGroup = ref(0);
    const wizardStep = ref(0);
    /** wizard demo: content uses .contents inner CSS selectors */
    const wizardSteps = [
        {content: '.wizard-step-1', label: 'Basic'},
        {content: '.wizard-step-2', label: 'Details'},
        {content: '.wizard-step-3', label: 'Confirm'},
    ];
    const wizardRef = ref<any>(null);
    const tabRounded = ref('rt1');
    const dialogOpen = ref(false);
    const errorDialogOpen = ref(false);
    const tableBtn = ref('c4');
    const fnSelectLog = ref('');
    const sortItems = ref(['Item A', 'Item B', 'Item C', 'Item D']);
    const floatingOn = ref(true);
    const showCError = ref(false);
    const feedbackErrorAnchorRef = ref<HTMLElement | null>(null);
    const popupPanelRef = ref<any>(null);
    const popupTriggerRef = ref<any>(null);
    const popupLog = ref('—');
    const demoSvgIconNames = sortSvgIconNames(Object.keys(SVG_ICONS));
    const demoNumberedIcons = demoNumberedIconIds;

    const feedbackSampleErrors = [
        {errorCode: 'MsgB_1', messageParams: ['Employee code'] as const},
        {errorCode: 'MsgB_21', messageParams: ['Period'] as const},
    ];

    const feedbackErrorList = computed(() => errorVm.errors.value);
    const feedbackErrorCount = computed(() => feedbackErrorList.value.length);

    const sampleErrorCodes = new Set(feedbackSampleErrors.map((e) => e.errorCode));

    /** remove sample rows only — avoid clearError() (flickers whole DOM) */
    const removeSampleErrors = () => {
        errorVm.errors.value = errorVm.errors.value.filter(
            (e) => !sampleErrorCodes.has(e.errorCode ?? ''),
        );
    };

    const addSampleErrors = () => {
        const anchor = feedbackErrorAnchorRef.value;
        if (!anchor) return;
        const hasAll = feedbackSampleErrors.every((e) =>
            errorVm.errors.value.some((x) => x.errorCode === e.errorCode),
        );
        if (hasAll) return;
        removeSampleErrors();
        feedbackSampleErrors.forEach((e) => {
            const message = getMessage(e.errorCode, [...e.messageParams]);
            errorVm.addError({
                message,
                messageText: message,
                errorCode: e.errorCode,
                messageParams: [...e.messageParams],
                $control: anchor,
            });
        });
    };

    const removeFeedbackDemoErrors = () => {
        const anchor = feedbackErrorAnchorRef.value;
        if (anchor) {
            errorVm.errors.value = errorVm.errors.value.filter((e) => e.$control !== anchor);
        } else {
            removeSampleErrors();
        }
    };

    const addFeedbackDemoError = () => {
        const anchor = feedbackErrorAnchorRef.value;
        if (!anchor) return;
        const n = errorVm.errors.value.filter((e) => String(e.errorCode ?? '').startsWith('DEMO_ADD')).length + 1;
        errorVm.addError({
            message: `Additional error ${n}`,
            messageText: `Additional error ${n}`,
            errorCode: `DEMO_ADD_${n}`,
            $control: anchor,
        });
    };

    const clearFeedbackDemoErrors = () => {
        showCError.value = false;
        removeFeedbackDemoErrors();
    };

    /** サイドメニュー / fin-layout モーダル切替 — 前ページの validation 残りを除去 */
    const resetErrorsForNavChange = () => {
        showCError.value = false;
        errorVm.hide();
        errorVm.forGrid.value = false;
        errorsApi.clearAllGridErrors();
        errorsApi.clearAll();
    };

    const openFeedbackErrorDialog = () => {
        if (feedbackErrorCount.value === 0 && showCError.value) {
            addSampleErrors();
        }
        if (feedbackErrorCount.value === 0) return;
        errorVm.open();
    };
    const notifMessage = ref('Master screen notification (sample)');
    const notifDemoKey = 'demo-ui-notification';
    const notifRef = ref<any>(null);

    const resetNotifDemo = () => {
        try {
            sessionStorage.removeItem(notifDemoKey);
        } catch {
            /* ignore */
        }
        notifRef.value?.toggle();
    };

    const runPopupShow = async () => {
        if (popupPanelRef.value) {
            await showPopup(popupPanelRef.value);
            popupLog.value = 'showPopup()';
        }
    };
    const runPopupHide = async () => {
        if (popupPanelRef.value) {
            await hidePopup(popupPanelRef.value);
            popupLog.value = 'hidePopup()';
        }
    };
    const runPopupToggle = async () => {
        if (popupPanelRef.value) {
            await togglePopup(popupPanelRef.value);
            popupLog.value = 'togglePopup()';
        }
    };
    const runOpenAnchoredPopup = () => {
        closeModalPopup?.();
        const content = document.createElement('p');
        content.textContent = 'openPopup() — near trigger (ntsPopup equivalent)';
        const anchor = popupTriggerRef.value as HTMLElement | null;
        if (!anchor) return;
        closeModalPopup = openPopup(content, {
            title: 'anchored popup',
            width: 280,
            modal: false,
            anchor,
            position: {my: 'left top', at: 'left bottom', collision: 'flipfit'},
            onClose: () => {
                popupLog.value = 'openPopup anchored onClose';
                closeModalPopup = undefined;
            },
        });
        popupLog.value = 'openPopup(anchor)';
    };

    const runOpenModalPopup = () => {
        closeModalPopup?.();
        const content = document.createElement('p');
        content.textContent = 'openPopup(modal) — screen center (modal only)';
        closeModalPopup = openPopup(content, {
            title: 'Modal popup',
            width: 320,
            modal: true,
            onClose: () => {
                popupLog.value = 'openPopup modal onClose';
                closeModalPopup = undefined;
            },
        });
        popupLog.value = 'openPopup(modal)';
    };

    const runListSelectAll = () => {
        listboxDemoRef.value?.selectAll();
        jqueryExtLog.value = 'NtsListBox.selectAll()';
    };

    const runListDeselectAll = () => {
        listboxDemoRef.value?.deselectAll();
        jqueryExtLog.value = 'NtsListBox.deselectAll()';
    };

    const runSidebarDisable = () => {
        sidebarDemoRef.value?.disable(1);
        jqueryExtLog.value = 'sidebar.disable(1)';
    };

    const runSidebarEnable = () => {
        sidebarDemoRef.value?.enable(1);
        jqueryExtLog.value = 'sidebar.enable(1)';
    };

    const runSidebarGoTab2 = () => {
        sidebarDemoRef.value?.active(1);
        jqueryExtLog.value = 'sidebar.active(1)';
    };

    const runMultiUpload = async () => {
        try {
            const ids: any = await multiUploadRef.value?.uploadFiles();
            multiUploadLog.value = `uploadFiles → ${JSON.stringify(ids ?? [])}`;
        } catch (e: any) {
            multiUploadLog.value = `uploadFiles failed: ${String(e)}`;
        }
    };

    const runMultiUploadClear = () => {
        multiUploadRef.value?.clear();
        multiUploadLog.value = 'clear()';
    };

    const runMultiPreview = () => {
        multiUploadRef.value?.previewFiles();
        multiUploadLog.value = 'previewFiles()';
    };

    const runMultiLoadUploaded = () => {
        void multiUploadRef.value
            ?.loadUploadedFiles(['demo-file-id-1'])
            .then(() => {
                multiUploadLog.value = 'loadUploadedFiles([demo-file-id-1]) → meta API (offline shows ID only)';
            })
            .catch((e: any) => {
                multiUploadLog.value = `loadUploadedFiles failed: ${String(e)}`;
            });
    };

    const runSingleFileUpload = async () => {
        try {
            const data = await fileUploadRef.value?.upload({stereoType: 'samplefile'});
            fileUploadLog.value = `upload() → ${JSON.stringify(data ?? null)}`;
        } catch (e: any) {
            fileUploadLog.value = `upload() failed: ${String(e)}`;
        }
    };

    const runPassthroughSelect = () => {
        const api: any = passthroughGridRef.value;
        api?.igGridSelection?.('selectRowById', '002');
        jqueryExtLog.value = 'igGridSelection("selectRowById", "002")';
    };

    const onPassthroughSelectionChange = (value: any) => {
        const id = Array.isArray(value) ? value[0] : value;
        passthroughGridSel.value = id == null ? '' : String(id);
    };

    const runPassthroughDataSource = () => {
        const api: any = passthroughGridRef.value;
        const reversed = [...listRows].reverse();
        api?.igGrid?.('option', 'dataSource', reversed);
        api?.dataBind?.();
        jqueryExtLog.value = 'igGrid("option", "dataSource", reversed)';
    };

    const runSearchSetDataSource = () => {
        searchBoxHighlightRef.value?.setDataSource([
            ...listRows,
            {code: '009', name: 'Demo extra'},
        ]);
        searchPipelineLog.value = 'setDataSource → includes 009 (highlight search target)';
    };

    const runSearchSetEnable = (enable: any) => {
        searchBoxHighlightRef.value?.setEnable(enable);
        searchBoxFilterRef.value?.setEnable(enable);
        searchPipelineLog.value = `setEnable(${enable})`;
    };

    const runJqueryNtsError = () => {
        const jq: any = (window as any).$;
        const input: any = errorEditorRef.value?.getInputElement();
        if (!jq?.fn?.ntsError || !input) {
            jqueryExtLog.value = '$.fn.ntsError → jQuery not loaded or no input (needs registerNtsUkGlobals)';
            return;
        }
        jq(input).ntsError('set', 'jQuery shim demo', 'DEMO_JQ');
        errorVm.open();
        jqueryExtLog.value = '$(input).ntsError("set", "jQuery shim demo", "DEMO_JQ")';
    };

    const runJqueryNtsErrorClear = () => {
        const jq: any = (window as any).$;
        const input: any = errorEditorRef.value?.getInputElement();
        if (!jq?.fn?.ntsError || !input) return;
        jq(input).ntsError('clearByCode', 'DEMO_JQ');
        jqueryExtLog.value = '$(input).ntsError("clearByCode", "DEMO_JQ")';
    };

    /* --- TS API demo (editor-ko-ext + time.ts + errors.ts) --- */
    const tsDateVal = ref('2026/06/04');
    const parseDemo = computed(() => {
        const r = parseMoment(tsDateVal.value, 'date');
        return {
            ok: r.success,
            text: r.success ? r.format() : r.getEmsg('date'),
        };
    });
    const tsStringVal = ref('ABC');
    const tsDeptVal = ref('D01');
    const stringEditorRef = ref<any>(null);
    const deptEditorRef = ref<any>(null);
    const validateLog = ref('');
    const runStringValidate = () => {
        stringEditorRef.value?.validate();
        const ok = !stringEditorRef.value?.hasError();
        validateLog.value = ok ? `OK → ${tsStringVal.value}` : 'NG → StringValidator (editor border #ff6666)';
    };
    const runDeptValidate = () => {
        deptEditorRef.value?.validate();
        const ok = !deptEditorRef.value?.hasError();
        validateLog.value = ok ? `OK → ${tsDeptVal.value}` : 'NG → DepartmentCodeValidator';
    };
    const errorFieldVal = ref('');
    const errorEditorRef = ref<any>(null);
    const addDemoFieldError = () => {
        const input: any = errorEditorRef.value?.getInputElement() ?? null;
        if (!input) return;
        errorsApi.add({
            errorCode: 'DEMO',
            message: 'Field error (errors API)',
            $control: input as any,
        });
        errorVm.open();
    };
    const clearDemoErrors = () => {
        errorsApi.clearAll();
        errorVm.hide();
    };

    const tgridRef = ref<any>(null);
    /** errors.addCell 用 — grid ルート DOM */
    const tgridGridHostRef = ref<HTMLElement | null>(null);
    /** setState / lock demo target row (id=2) */
    const tgridStateDemoRowId = 2;
    const tgridLog = ref('');

    const pushTgridErrorsToGlobal = () => {
        const api: any = tgridRef.value;
        const host = tgridGridHostRef.value;
        if (!api || !host) return;
        errorsApi.clearAllGridErrors();
        errorVm.forGrid.value = true;
        const errs: any[] = api.errors?.(true) ?? [];
        for (const e of errs) {
            errorsApi.addCell({
                grid: host,
                rowId: e.id,
                columnKey: e.columnKey,
                message: e.message,
                code: e.messageId ?? '',
            });
        }
    };

    const tgridRows: any[] = [
        {
            id: 1,
            code: 'C001',
            name: 'Product A — tên dài để demo tooltip khi hover',
            qty: 10,
            flag: true,
            mode: 'D',
            memo: 'Memo A — di chuột để xem toàn bộ nội dung bị cắt theo cột',
            edgeNote: 'Cột cuối — demo tooltip bám mép phải lưới và xuống dòng',
            status: 'A',
            workDate: '20250601',
            workTime: '09:30'
        },
        {
            id: 2,
            code: 'C002',
            name: 'Product B',
            qty: 25,
            flag: false,
            mode: 'M',
            memo: 'Memo B',
            edgeNote: '—',
            status: 'B',
            workDate: '20250602',
            workTime: 'ddd',
        },
        {
            id: 3,
            code: 'C003',
            name: 'Product C',
            qty: 8,
            flag: true,
            mode: 'D',
            memo: 'Memo C',
            edgeNote: '—',
            status: 'A',
            workDate: '20250515',
            workTime: '09:30'
        },
        {
            id: 4,
            code: 'C004',
            name: 'Product D',
            qty: 42,
            flag: false,
            mode: 'Y',
            memo: 'Memo D',
            edgeNote: '—',
            status: 'B',
            workDate: '20250515',
            workTime: '18:45'
        },
        {
            id: 5,
            code: 'C005',
            name: 'Product E AAAAAAAAAAAAAAAAA',
            qty: 15,
            flag: true,
            mode: 'M',
            memo: 'Memo E',
            edgeNote: '—',
            status: 'A',
            workDate: '20250401',
            workTime: '08:00'
        },
    ];
    const tgridOptions = reactive<any>(
        createTGridOptions({
            primaryKey: 'id',
            gridId: 'demo-tgrid',
            width: 1152,
            height: 300,
            columns: [
                {key: 'code', headerText: 'Code', width: 80, ntsControl: 'CodeLink'},
                {
                    key: 'name',
                    headerText: 'Name',
                    width: 96,
                    ntsControl: 'NameEditor',
                    constraint: {required: true},
                },
                {
                    key: 'qty',
                    headerText: 'Qty',
                    width: 60,
                    ntsControl: 'QtyEditor',
                    dataType: 'number',
                    constraint: {primitiveValue: 'HalfInt'},
                },
                {
                    key: 'workDate',
                    headerText: 'Date',
                    width: 100,
                    dataType: 'date',
                    ntsControl: 'DateEditor',
                    constraint: {primitiveValue: 'Date'},
                },
                {
                    key: 'workTime',
                    headerText: 'Time',
                    width: 70,
                    dataType: 'time',
                    ntsControl: 'TimeEditor',
                    constraint: {primitiveValue: 'StandardTimeWithDay'},
                },
                {key: 'mode', headerText: 'Mode', width: 160, ntsControl: 'ModeSwitch'},
                {key: 'status', headerText: 'state', width: 100, ntsControl: 'StatusEditor'},
                {key: 'memo', headerText: 'Memo', width: 72, ntsControl: 'MemoLabel'},
                {key: 'flag', headerText: 'Flag', width: 48, ntsControl: 'Flag', checkbox: true},
                {key: 'action', headerText: 'Action', width: 58, ntsControl: 'DetailBtn'},
                {key: 'del', headerText: 'Delete', width: 64, ntsControl: 'RowDelete'},
                {key: 'edgeNote', headerText: 'Edge', width: 72, ntsControl: 'EdgeLabel'},
            ],
            dataSource: [...tgridRows],
            /** 検証対象列 — 未指定時は全列 */
            errorColumns: ['name', 'qty', 'workDate', 'workTime'],
            notice: (dirty: any, id: any, key: any) => {
                if (dirty) tgridLog.value = `notice: id=${String(id)} key=${key}`;
            },
            errorOccurred: () => {
                pushTgridErrorsToGlobal();
            },
            errorResolved: () => {
                errorsApi.clearAllGridErrors();
                errorVm.forGrid.value = false;
            },
            features: [
                {name: FEATURE.PAGING, pageSize: 3, currentPageIndex: 0},
                {name: FEATURE.COLUMN_FIX, columnSettings: [{columnKey: 'code', isFixed: true}]},
                {name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'qty', summaryCalculator: 'Number'}]},
                {name: FEATURE.SORTING, columnSettings: []},
                {name: FEATURE.COPY},
                {name: FEATURE.RESIZING},
                {name: FEATURE.WIDTH_SAVE},
                {name: FEATURE.INFOBULLE},
                {
                    name: FEATURE.FILTERING,
                    columnSettings: [
                        {columnKey: 'name', allowFiltering: true},
                        {columnKey: 'qty', allowFiltering: true, dataType: 'number'},
                        {columnKey: 'workDate', allowFiltering: true, dataType: 'date'},
                        {columnKey: 'workTime', allowFiltering: true, dataType: 'time'},
                    ],
                },
            ],
            ntsControls: [
                {
                    name: 'CodeLink', controlType: 'LinkLabel', click: (rowId: any) => {
                        tgridLog.value = `LinkLabel click id=${String(rowId)}`;
                    }
                },
                {name: 'NameEditor', controlType: 'TextBox'},
                {name: 'QtyEditor', controlType: 'TextBox'},
                {name: 'DateEditor', controlType: 'DatePicker', format: 'yyyy/mm/dd'},
                {name: 'TimeEditor', controlType: 'TextBox'},
                {
                    name: 'ModeSwitch',
                    controlType: 'SwitchButtons',
                    options: [
                        {code: 'D', name: 'Day'},
                        {code: 'M', name: 'Month'},
                        {code: 'Y', name: 'Year'},
                    ],
                    optionsText: 'name',
                    optionsValue: 'code',
                    /** Limit visible buttons per rowId (distinction) */
                    distinction: {
                        '1': ['D', 'M'],
                        '3': ['D'],
                    },
                },
                {
                    name: 'StatusEditor',
                    controlType: 'ComboBox',
                    list: [
                        {code: 'A', name: 'Active'},
                        {code: 'B', name: 'Inactive'},
                    ],
                },
                {name: 'MemoLabel', controlType: 'Label'},
                {name: 'Flag', controlType: 'CheckBox'},
                {
                    name: 'DetailBtn', controlType: 'Button', text: 'Go', click: (row: any) => {
                        tgridLog.value = `Button: ${String(row.code)}`;
                    }
                },
                {name: 'RowDelete', controlType: 'DeleteButton', text: '×'},
                {name: 'EdgeLabel', controlType: 'Label'},
            ],
        }),
    );

    const runTgridValidate = () => {
        const errs: any = tgridRef.value?.validate(true) ?? [];
        pushTgridErrorsToGlobal();
        if (errs.length) errorVm.open();
        tgridLog.value =
            errs.length === 0
                ? 'validate: OK'
                : `validate: ${errs.length} error(s) — error cells highlighted · c-error button`;
    };
    const runTgridViewErrors = () => {
        tgridRef.value?.viewErrors();
        pushTgridErrorsToGlobal();
        if ((tgridRef.value?.errors?.(true) ?? []).length) errorVm.open();
        tgridLog.value = 'viewErrors() — scroll to first error row';
    };
    const runTgridClearErrors = () => {
        tgridRef.value?.clearErrors();
        errorsApi.clearAllGridErrors();
        errorVm.forGrid.value = false;
        errorVm.hide();
        tgridLog.value = 'clearErrors()';
    };
    const runTgridSeedInvalidQty = () => {
        tgridRef.value?.updateCell(3, 'qty', 'abc');
        runTgridValidate();
    };
    const runTgridCheckAll = () => {
        tgridRef.value?.checkAll('flag');
        tgridLog.value = 'checkAll(flag) ? check all rows';
    };
    const runTgridUncheckAll = () => {
        tgridRef.value?.uncheckAll('flag');
        tgridLog.value = 'uncheckAll(flag) — all rows cleared';
    };
    const runTgridSetDisable = () => {
        tgridRef.value?.setState(tgridStateDemoRowId, 'qty', [CELL_COLOR.Disable]);
        tgridLog.value = `setState(${tgridStateDemoRowId}, qty, mgrid-disable)`;
    };
    const runTgridSetLock = () => {
        tgridRef.value?.setState(tgridStateDemoRowId, 'name', [CELL_COLOR.Lock]);
        tgridLog.value = `setState(${tgridStateDemoRowId}, name, mgrid-lock)`;
    };
    const runTgridClearState = () => {
        tgridRef.value?.clearState([tgridStateDemoRowId]);
        tgridLog.value = `clearState([${tgridStateDemoRowId}])`;
    };
    const runTgridDisableCell = () => {
        tgridRef.value?.disableNtsControlAt(tgridStateDemoRowId, 'status');
        tgridLog.value = `disableNtsControlAt(${tgridStateDemoRowId}, status)`;
    };
    const runTgridEnableCell = () => {
        tgridRef.value?.enableNtsControlAt(tgridStateDemoRowId, 'status');
        tgridLog.value = `enableNtsControlAt(${tgridStateDemoRowId}, status)`;
    };

    /** v-uk-click demo — alert in template not in _ctx, defined in script */
    const onVClickDemo = () => {
        window.alert('v-uk-click');
    };

    /** date · time · mutable demo state */
    const extDateVal = ref(new Date(2026, 5, 5));
    const extTimeMinutes = ref(540);
    const extMutableEnable = ref(true);
    const extLetItem = ref({label: 'nts-let scope'});

    const closeOpenPopups = (): void => {
        closeModalPopup?.();
        closeModalPopup = undefined;
    };

    return {
        componentNames,
        errorVm,
        formatDate,
        comboOptions,
        checkOptions,
        radioTabs,
        listRows,
        fixedTableSelectedIndex,
        swapAll,
        treeData,
        fnItems,
        legendItems,
        tableCells,
        textVal,
        numVal,
        comboVal,
        dateVal,
        dateJumpVal,
        dateWeekVal,
        dateWeekFullVal,
        yearMonthVal,
        yearVal,
        fiscalYearVal,
        dateRange,
        dateRangeJump,
        dateRangeMax,
        timeVal,
        multilineVal,
        timeWithDay,
        dateTimePair,
        dateTimeRange,
        colorVal,
        monthDays,
        checkSingle,
        checkMulti,
        radioVal,
        radioGroupVal,
        radioGroupOpts,
        radioGroup,
        switchVal,
        linkBtnVal,
        linkIconVal,
        scheduleVal,
        listSel,
        listSelMulti,
        sidebarActive,
        sidebarTabs,
        sidebarDemoRef,
        listboxDemoRef,
        userGuideRef,
        multiUploadRef,
        multiUploadLog,
        fileUploadRef,
        fileUploadLog,
        passthroughGridRef,
        passthroughGridSel,
        passthroughGridOptions,
        searchBoxHighlightRef,
        searchBoxFilterRef,
        searchPipelineLog,
        treeGridCheckboxData,
        treeGridCheckboxSel,
        treeGridCheckboxCols,
        pdfPreviewFiles,
        pdfPreviewKey,
        onPdfPreviewFileChange,
        jqueryExtLog,
        swapSel,
        treeSel,
        treeGridSel,
        charset,
        fileName,
        imageUrl,
        accordionEnable,
        accordionActiveBasic,
        accordionActiveWithActions,
        accordionGroup,
        wizardStep,
        wizardSteps,
        wizardRef,
        tabRounded,
        dialogOpen,
        errorDialogOpen,
        tableBtn,
        fnSelectLog,
        sortItems,
        floatingOn,
        showCError,
        feedbackErrorAnchorRef,
        popupPanelRef,
        popupTriggerRef,
        popupLog,
        demoSvgIconNames,
        demoNumberedIcons,
        feedbackSampleErrors,
        feedbackErrorList,
        feedbackErrorCount,
        removeSampleErrors,
        addSampleErrors,
        removeFeedbackDemoErrors,
        addFeedbackDemoError,
        clearFeedbackDemoErrors,
        resetErrorsForNavChange,
        openFeedbackErrorDialog,
        notifMessage,
        notifRef,
        resetNotifDemo,
        runPopupShow,
        runPopupHide,
        runPopupToggle,
        runOpenAnchoredPopup,
        runOpenModalPopup,
        runListSelectAll,
        runListDeselectAll,
        runSidebarDisable,
        runSidebarEnable,
        runSidebarGoTab2,
        runMultiUpload,
        runMultiUploadClear,
        runMultiPreview,
        runMultiLoadUploaded,
        runSingleFileUpload,
        runPassthroughSelect,
        onPassthroughSelectionChange,
        runPassthroughDataSource,
        runSearchSetDataSource,
        runSearchSetEnable,
        runJqueryNtsError,
        runJqueryNtsErrorClear,
        tsDateVal,
        parseDemo,
        tsStringVal,
        tsDeptVal,
        stringEditorRef,
        deptEditorRef,
        validateLog,
        runStringValidate,
        runDeptValidate,
        errorFieldVal,
        errorEditorRef,
        addDemoFieldError,
        clearDemoErrors,
        tgridRef,
        tgridGridHostRef,
        tgridStateDemoRowId,
        tgridLog,
        tgridRows,
        tgridOptions,
        runTgridValidate,
        runTgridViewErrors,
        runTgridClearErrors,
        runTgridSeedInvalidQty,
        runTgridCheckAll,
        runTgridUncheckAll,
        runTgridSetDisable,
        runTgridSetLock,
        runTgridClearState,
        runTgridDisableCell,
        runTgridEnableCell,
        onVClickDemo,
        extDateVal,
        extTimeMinutes,
        extMutableEnable,
        extLetItem,
        closeOpenPopups,
    };
}

export type DemoCatalogState = ReturnType<typeof createDemoCatalogState>;

const DEMO_CATALOG_STATE_KEY: InjectionKey<DemoCatalogState> = Symbol('demoCatalogState');

/** 既存 state を現在の setup インスタンスに再 provide（Bean singleton + Vue 再マウント） */
export function reprovideDemoCatalogState(state: DemoCatalogState): void {
    provide(DEMO_CATALOG_STATE_KEY, state);
}

/** call once from root VM — register lifecycle here */
export function provideDemoCatalogState(): DemoCatalogState {
    const state = createDemoCatalogState();
    provide(DEMO_CATALOG_STATE_KEY, state);

    let destroyDemoPopup: (() => void) | undefined;

    watch(state.showCError, (on) => {
        if (on) state.addSampleErrors();
        else state.removeSampleErrors();
    });

    watch(
        () => state.errorVm.showDialog.value,
        (open: boolean) => {
            if (state.errorDialogOpen.value !== open) {
                state.errorDialogOpen.value = open;
            }
        },
    );
    watch(state.errorDialogOpen, (open: boolean) => {
        if (state.errorVm.showDialog.value === open) return;
        if (open) state.errorVm.open();
        else state.errorVm.hide();
    });

    onMounted(async () => {
        const panel = state.popupPanelRef.value;
        if (panel) {
            destroyDemoPopup = await initPopup(panel, {
                trigger: state.popupTriggerRef.value ?? undefined,
                dismissible: true,
                position: {
                    my: 'left top',
                    at: 'left bottom',
                    of: state.popupTriggerRef.value ?? undefined,
                    collision: 'flipfit',
                },
            });
        }
        await nextTick();
        const gridApi: any = state.passthroughGridRef.value;
        gridApi?.igGridSelection?.('selectRowById', '001');
    });

    onUnmounted(() => {
        destroyDemoPopup?.();
        state.closeOpenPopups();
    });

    return state;
}

export function useDemoCatalogState(): DemoCatalogState {
    const state = inject(DEMO_CATALOG_STATE_KEY);
    if (!state) {
        throw new Error('useDemoCatalogState: provideDemoCatalogState() was not called');
    }
    return state;
}
