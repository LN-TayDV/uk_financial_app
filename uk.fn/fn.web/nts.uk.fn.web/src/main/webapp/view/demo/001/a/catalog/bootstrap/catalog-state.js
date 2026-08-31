"use strict";
Object.defineProperty(exports, "__esModule", {value: true});
exports.useDemoCatalogState = exports.provideDemoCatalogState = exports.createDemoCatalogState = void 0;
/**
 * Shared catalog page state (provide/inject)
 * Uses any where demo types are unknown
 */
const vue_1 = require("vue");
const nts_uk_vue_web_1 = require("nts.uk.vue.web");
const feedback_icons_1 = require("./feedback-icons");

function createDemoCatalogState() {
    const componentNames = Object.keys(nts_uk_vue_web_1.vueComponents).sort();
    const errorVm = (0, nts_uk_vue_web_1.getErrors)();
    let destroyDemoPopup;
    let closeModalPopup;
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
    const fixedTableSelectedIndex = (0, vue_1.ref)(-1);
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
    const textVal = (0, vue_1.ref)('Sample text');
    const numVal = (0, vue_1.ref)(100);
    const comboVal = (0, vue_1.ref)('A01');
    const dateVal = (0, vue_1.ref)('2026/06/04');
    const dateJumpVal = (0, vue_1.ref)('2026/06/04');
    const dateWeekVal = (0, vue_1.ref)('2026/06/04');
    const dateWeekFullVal = (0, vue_1.ref)('2026/06/04');
    const yearMonthVal = (0, vue_1.ref)('2026/06');
    const yearVal = (0, vue_1.ref)('2026');
    const fiscalYearVal = (0, vue_1.ref)('2026');
    const dateRange = (0, vue_1.ref)({startDate: '2026/06/01', endDate: '2026/06/30'});
    const dateRangeJump = (0, vue_1.ref)({startDate: '2026/06/01', endDate: '2026/06/30'});
    const dateRangeMax = (0, vue_1.ref)({startDate: '2026/01/01', endDate: '2026/12/31'});
    const timeVal = (0, vue_1.ref)('09:30');
    const multilineVal = (0, vue_1.ref)('Multiline\nText');
    const timeWithDay = (0, vue_1.ref)(1500);
    const dateTimePair = (0, vue_1.ref)('2026/06/04 14:00:00');
    const dateTimeRange = (0, vue_1.ref)({
        start: '2026/06/01 09:00:00',
        end: '2026/06/30 18:00:00',
    });
    const colorVal = (0, vue_1.ref)('#4a90d9');
    const monthDays = (0, vue_1.ref)(315);
    const checkSingle = (0, vue_1.ref)(true);
    const checkMulti = (0, vue_1.ref)([1]);
    const radioVal = (0, vue_1.ref)('r1');
    const radioGroupVal = (0, vue_1.ref)('g1');
    const radioGroupOpts = [
        {id: 'g1', title: 'Group A'},
        {id: 'g2', title: 'Group B'},
        {id: 'g3', title: 'Group C'},
    ];
    const radioGroup = (0, vue_1.ref)('t1');
    const switchVal = (0, vue_1.ref)('on');
    const linkBtnVal = (0, vue_1.ref)(true);
    const linkIconVal = (0, vue_1.ref)(undefined);
    const scheduleVal = (0, vue_1.ref)(false);
    const listSel = (0, vue_1.ref)('001');
    const listSelMulti = (0, vue_1.ref)([]);
    const sidebarActive = (0, vue_1.ref)(0);
    const sidebarTabs = (0, vue_1.reactive)([
        {id: 'sb-tab-1', label: 'Basic'},
        {id: 'sb-tab-2', label: 'Details'},
    ]);
    const sidebarDemoRef = (0, vue_1.ref)(null);
    const listboxDemoRef = (0, vue_1.ref)(null);
    const userGuideRef = (0, vue_1.ref)(null);
    const multiUploadRef = (0, vue_1.ref)(null);
    const multiUploadLog = (0, vue_1.ref)('');
    const fileUploadRef = (0, vue_1.ref)(null);
    const fileUploadLog = (0, vue_1.ref)('');
    const passthroughGridRef = (0, vue_1.ref)(null);
    const passthroughGridSel = (0, vue_1.ref)('');
    const passthroughGridOptions = (0, vue_1.reactive)({
        primaryKey: 'code',
        gridId: 'demo-passthrough-grid',
        dataSource: [...listRows],
        columns: [
            {key: 'code', headerText: 'Code', width: 90},
            {key: 'name', headerText: 'Name', width: 160},
        ],
        features: [{name: 'Selection', multipleSelection: false}],
    });
    const searchBoxHighlightRef = (0, vue_1.ref)(null);
    const searchBoxFilterRef = (0, vue_1.ref)(null);
    const searchPipelineLog = (0, vue_1.ref)('');
    const treeGridCheckboxData = (0, vue_1.ref)([
        {
            code: 'ORG1',
            name: 'Head office',
            selected: true,
            children: [
                {code: 'ORG1-1', name: 'Sales', selected: false, children: []},
                {code: 'ORG1-2', name: 'General Affairs', selected: true, children: []},
            ],
        },
        {code: 'ORG2', name: 'Branch office', selected: false, children: []},
    ]);
    const treeGridCheckboxSel = (0, vue_1.ref)('ORG1');
    const treeGridCheckboxCols = [
        {key: 'name', header: 'Organization name'},
        {key: 'selected', header: 'Select', formatType: 'checkbox', parentCompute: true},
    ];
    const pdfPreviewFiles = (0, vue_1.ref)([]);
    const pdfPreviewKey = (0, vue_1.ref)(0);

    function onPdfPreviewFileChange(e) {
        const input = e.target;
        pdfPreviewFiles.value = input.files ? Array.from(input.files) : [];
        pdfPreviewKey.value += 1;
    }

    const jqueryExtLog = (0, vue_1.ref)('');
    /** swaplist demo: right list object array */
    const swapSel = (0, vue_1.ref)([{code: 'E01', name: 'Dept A'}]);
    const treeSel = (0, vue_1.ref)('ORG1-1');
    const treeGridSel = (0, vue_1.ref)('ORG1');
    const charset = (0, vue_1.ref)(1);
    const fileName = (0, vue_1.ref)('');
    const imageUrl = (0, vue_1.ref)('');
    const accordionEnable = (0, vue_1.ref)(true);
    /** demo — each nts-accordion has independent active (shared state syncs) */
    const accordionActiveBasic = (0, vue_1.ref)(false);
    const accordionActiveWithActions = (0, vue_1.ref)(false);
    const accordionGroup = (0, vue_1.ref)(0);
    const wizardStep = (0, vue_1.ref)(0);
    /** wizard demo: content uses .contents inner CSS selectors */
    const wizardSteps = [
        {content: '.wizard-step-1', label: 'Basic'},
        {content: '.wizard-step-2', label: 'Details'},
        {content: '.wizard-step-3', label: 'Confirm'},
    ];
    const wizardRef = (0, vue_1.ref)(null);
    const tabRounded = (0, vue_1.ref)('rt1');
    const dialogOpen = (0, vue_1.ref)(false);
    const errorDialogOpen = (0, vue_1.ref)(false);
    const tableBtn = (0, vue_1.ref)('c4');
    const fnSelectLog = (0, vue_1.ref)('');
    const sortItems = (0, vue_1.ref)(['Item A', 'Item B', 'Item C', 'Item D']);
    const floatingOn = (0, vue_1.ref)(true);
    const showCError = (0, vue_1.ref)(false);
    const feedbackErrorAnchorRef = (0, vue_1.ref)(null);
    const popupPanelRef = (0, vue_1.ref)(null);
    const popupTriggerRef = (0, vue_1.ref)(null);
    const popupLog = (0, vue_1.ref)('—');
    const demoSvgIconNames = (0, feedback_icons_1.sortSvgIconNames)(Object.keys(nts_uk_vue_web_1.SVG_ICONS));
    const demoNumberedIcons = feedback_icons_1.demoNumberedIconIds;
    const feedbackSampleErrors = [
        {errorCode: 'MsgB_1', messageParams: ['Employee code']},
        {errorCode: 'MsgB_21', messageParams: ['Period']},
    ];
    const feedbackErrorList = (0, vue_1.computed)(() => errorVm.errors.value);
    const feedbackErrorCount = (0, vue_1.computed)(() => feedbackErrorList.value.length);
    const sampleErrorCodes = new Set(feedbackSampleErrors.map((e) => e.errorCode));
    /** remove sample rows only — avoid clearError() (flickers whole DOM) */
    const removeSampleErrors = () => {
        errorVm.errors.value = errorVm.errors.value.filter((e) => !sampleErrorCodes.has(e.errorCode ?? ''));
    };
    const addSampleErrors = () => {
        const anchor = feedbackErrorAnchorRef.value;
        if (!anchor)
            return;
        const hasAll = feedbackSampleErrors.every((e) => errorVm.errors.value.some((x) => x.errorCode === e.errorCode));
        if (hasAll)
            return;
        removeSampleErrors();
        feedbackSampleErrors.forEach((e) => {
            const message = (0, nts_uk_vue_web_1.getMessage)(e.errorCode, [...e.messageParams]);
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
        if (!anchor)
            return;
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
    const openFeedbackErrorDialog = () => {
        if (feedbackErrorCount.value === 0 && showCError.value) {
            addSampleErrors();
        }
        if (feedbackErrorCount.value === 0)
            return;
        errorVm.open();
    };
    const notifMessage = (0, vue_1.ref)('Master screen notification (sample)');
    const notifDemoKey = 'demo-ui-notification';
    const notifRef = (0, vue_1.ref)(null);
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
            await (0, nts_uk_vue_web_1.showPopup)(popupPanelRef.value);
            popupLog.value = 'showPopup()';
        }
    };
    const runPopupHide = async () => {
        if (popupPanelRef.value) {
            await (0, nts_uk_vue_web_1.hidePopup)(popupPanelRef.value);
            popupLog.value = 'hidePopup()';
        }
    };
    const runPopupToggle = async () => {
        if (popupPanelRef.value) {
            await (0, nts_uk_vue_web_1.togglePopup)(popupPanelRef.value);
            popupLog.value = 'togglePopup()';
        }
    };
    const runOpenAnchoredPopup = () => {
        closeModalPopup?.();
        const content = document.createElement('p');
        content.textContent = 'openPopup() — near trigger (ntsPopup equivalent)';
        const anchor = popupTriggerRef.value;
        if (!anchor)
            return;
        closeModalPopup = (0, nts_uk_vue_web_1.openPopup)(content, {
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
        closeModalPopup = (0, nts_uk_vue_web_1.openPopup)(content, {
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
            const ids = await multiUploadRef.value?.uploadFiles();
            multiUploadLog.value = `uploadFiles → ${JSON.stringify(ids ?? [])}`;
        } catch (e) {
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
            .catch((e) => {
                multiUploadLog.value = `loadUploadedFiles failed: ${String(e)}`;
            });
    };
    const runSingleFileUpload = async () => {
        try {
            const data = await fileUploadRef.value?.upload({stereoType: 'samplefile'});
            fileUploadLog.value = `upload() → ${JSON.stringify(data ?? null)}`;
        } catch (e) {
            fileUploadLog.value = `upload() failed: ${String(e)}`;
        }
    };
    const runPassthroughSelect = () => {
        const api = passthroughGridRef.value;
        api?.igGridSelection?.('selectRowById', '002');
        jqueryExtLog.value = 'igGridSelection("selectRowById", "002")';
    };
    const onPassthroughSelectionChange = (value) => {
        const id = Array.isArray(value) ? value[0] : value;
        passthroughGridSel.value = id == null ? '' : String(id);
    };
    const runPassthroughDataSource = () => {
        const api = passthroughGridRef.value;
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
    const runSearchSetEnable = (enable) => {
        searchBoxHighlightRef.value?.setEnable(enable);
        searchBoxFilterRef.value?.setEnable(enable);
        searchPipelineLog.value = `setEnable(${enable})`;
    };
    const runJqueryNtsError = () => {
        const jq = window.$;
        const input = errorEditorRef.value?.getInputElement();
        if (!jq?.fn?.ntsError || !input) {
            jqueryExtLog.value = '$.fn.ntsError → jQuery not loaded or no input (needs registerNtsUkGlobals)';
            return;
        }
        jq(input).ntsError('set', 'jQuery shim demo', 'DEMO_JQ');
        errorVm.open();
        jqueryExtLog.value = '$(input).ntsError("set", "jQuery shim demo", "DEMO_JQ")';
    };
    const runJqueryNtsErrorClear = () => {
        const jq = window.$;
        const input = errorEditorRef.value?.getInputElement();
        if (!jq?.fn?.ntsError || !input)
            return;
        jq(input).ntsError('clearByCode', 'DEMO_JQ');
        jqueryExtLog.value = '$(input).ntsError("clearByCode", "DEMO_JQ")';
    };
    /* --- TS API demo (editor-ko-ext + time.ts + errors.ts) --- */
    const tsDateVal = (0, vue_1.ref)('2026/06/04');
    const parseDemo = (0, vue_1.computed)(() => {
        const r = (0, nts_uk_vue_web_1.parseMoment)(tsDateVal.value, 'date');
        return {
            ok: r.success,
            text: r.success ? r.format() : r.getEmsg('date'),
        };
    });
    const tsStringVal = (0, vue_1.ref)('ABC');
    const tsDeptVal = (0, vue_1.ref)('D01');
    const stringEditorRef = (0, vue_1.ref)(null);
    const deptEditorRef = (0, vue_1.ref)(null);
    const validateLog = (0, vue_1.ref)('');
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
    const errorFieldVal = (0, vue_1.ref)('');
    const errorEditorRef = (0, vue_1.ref)(null);
    const addDemoFieldError = () => {
        const input = errorEditorRef.value?.getInputElement() ?? null;
        if (!input)
            return;
        nts_uk_vue_web_1.errors.add({
            errorCode: 'DEMO',
            message: 'Field error (errors API)',
            $control: input,
        });
        errorVm.open();
    };
    const clearDemoErrors = () => {
        nts_uk_vue_web_1.errors.clearAll();
        errorVm.hide();
    };
    const tgridRef = (0, vue_1.ref)(null);
    /** setState / lock demo target row (id=2) */
    const tgridStateDemoRowId = 2;
    const tgridLog = (0, vue_1.ref)('');
    const tgridRows = [
        {
            id: 1,
            code: 'C001',
            name: 'Product A',
            qty: 10,
            flag: true,
            mode: 'D',
            memo: 'Memo A',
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
            status: 'B',
            workDate: '20250602',
            workTime: '14:00'
        },
        {
            id: 3,
            code: 'C003',
            name: 'Product C',
            qty: 8,
            flag: true,
            mode: 'D',
            memo: 'Memo C',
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
            status: 'A',
            workDate: '20250401',
            workTime: '08:00'
        },
    ];
    const tgridOptions = (0, vue_1.reactive)((0, nts_uk_vue_web_1.createTGridOptions)({
        primaryKey: 'id',
        gridId: 'demo-tgrid',
        width: 1080,
        height: 300,
        columns: [
            {key: 'code', headerText: 'Code', width: 80, ntsControl: 'CodeLink'},
            {key: 'name', headerText: 'Name', width: 120, ntsControl: 'NameEditor'},
            {key: 'qty', headerText: 'Qty', width: 60, ntsControl: 'QtyEditor'},
            {key: 'workDate', headerText: 'Date', width: 100, dataType: 'date', ntsControl: 'DateEditor'},
            {key: 'workTime', headerText: 'Time', width: 70, dataType: 'time', ntsControl: 'TimeEditor'},
            {key: 'mode', headerText: 'Mode', width: 160, ntsControl: 'ModeSwitch'},
            {key: 'status', headerText: 'state', width: 100, ntsControl: 'StatusEditor'},
            {key: 'memo', headerText: 'Memo', width: 80, ntsControl: 'MemoLabel'},
            {key: 'flag', headerText: 'Flag', width: 48, ntsControl: 'Flag', checkbox: true},
            {key: 'action', headerText: 'Action', width: 58, ntsControl: 'DetailBtn'},
            {key: 'del', headerText: 'Delete', width: 64, ntsControl: 'RowDelete'},
        ],
        dataSource: [...tgridRows],
        notice: (dirty, id, key) => {
            if (dirty)
                tgridLog.value = `notice: id=${String(id)} key=${key}`;
        },
        features: [
            {name: nts_uk_vue_web_1.FEATURE.PAGING, pageSize: 3, currentPageIndex: 0},
            {name: nts_uk_vue_web_1.FEATURE.COLUMN_FIX, columnSettings: [{columnKey: 'code', isFixed: true}]},
            {
                name: nts_uk_vue_web_1.FEATURE.SUMMARIES,
                columnSettings: [{columnKey: 'qty', summaryCalculator: 'Number'}]
            },
            {name: nts_uk_vue_web_1.FEATURE.SORTING, columnSettings: []},
            {name: nts_uk_vue_web_1.FEATURE.COPY},
            {name: nts_uk_vue_web_1.FEATURE.RESIZING},
            {name: nts_uk_vue_web_1.FEATURE.WIDTH_SAVE},
            {name: nts_uk_vue_web_1.FEATURE.INFOBULLE},
            {
                name: nts_uk_vue_web_1.FEATURE.FILTERING,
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
                name: 'CodeLink', controlType: 'LinkLabel', click: (rowId) => {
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
                name: 'DetailBtn', controlType: 'Button', text: 'Go', click: (row) => {
                    tgridLog.value = `Button: ${String(row.code)}`;
                }
            },
            {name: 'RowDelete', controlType: 'DeleteButton', text: '×'},
        ],
    }));
    const runTgridValidate = () => {
        const errs = tgridRef.value?.validate(true) ?? [];
        tgridLog.value = `validate: ${errs.length === 0 ? 'OK' : errs.length + ' error(s)'}`;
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
        tgridRef.value?.setState(tgridStateDemoRowId, 'qty', [nts_uk_vue_web_1.CELL_COLOR.Disable]);
        tgridLog.value = `setState(${tgridStateDemoRowId}, qty, mgrid-disable)`;
    };
    const runTgridSetLock = () => {
        tgridRef.value?.setState(tgridStateDemoRowId, 'name', [nts_uk_vue_web_1.CELL_COLOR.Lock]);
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
    const extDateVal = (0, vue_1.ref)(new Date(2026, 5, 5));
    const extTimeMinutes = (0, vue_1.ref)(540);
    const extMutableEnable = (0, vue_1.ref)(true);
    const extLetItem = (0, vue_1.ref)({label: 'nts-let scope'});
    const closeOpenPopups = () => {
        closeModalPopup?.();
        closeModalPopup = undefined;
    };
    return {
        componentNames,
        errorVm,
        formatDate: nts_uk_vue_web_1.formatDate,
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
        tgridStateDemoRowId,
        tgridLog,
        tgridRows,
        tgridOptions,
        runTgridValidate,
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

exports.createDemoCatalogState = createDemoCatalogState;
const DEMO_CATALOG_STATE_KEY = Symbol('demoCatalogState');

/** call once from root VM — register lifecycle here */
function provideDemoCatalogState() {
    const state = createDemoCatalogState();
    (0, vue_1.provide)(DEMO_CATALOG_STATE_KEY, state);
    let destroyDemoPopup;
    (0, vue_1.watch)(state.showCError, (on) => {
        if (on)
            state.addSampleErrors();
        else
            state.removeSampleErrors();
    });
    (0, vue_1.watch)(() => state.errorVm.showDialog.value, (open) => {
        if (state.errorDialogOpen.value !== open) {
            state.errorDialogOpen.value = open;
        }
    });
    (0, vue_1.watch)(state.errorDialogOpen, (open) => {
        if (state.errorVm.showDialog.value === open)
            return;
        if (open)
            state.errorVm.open();
        else
            state.errorVm.hide();
    });
    (0, vue_1.onMounted)(async () => {
        const panel = state.popupPanelRef.value;
        if (panel) {
            destroyDemoPopup = await (0, nts_uk_vue_web_1.initPopup)(panel, {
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
        await (0, vue_1.nextTick)();
        const gridApi = state.passthroughGridRef.value;
        gridApi?.igGridSelection?.('selectRowById', '001');
    });
    (0, vue_1.onUnmounted)(() => {
        destroyDemoPopup?.();
        state.closeOpenPopups();
    });
    return state;
}

exports.provideDemoCatalogState = provideDemoCatalogState;

function useDemoCatalogState() {
    const state = (0, vue_1.inject)(DEMO_CATALOG_STATE_KEY);
    if (!state) {
        throw new Error('useDemoCatalogState: provideDemoCatalogState() was not called');
    }
    return state;
}

exports.useDemoCatalogState = useDemoCatalogState;
