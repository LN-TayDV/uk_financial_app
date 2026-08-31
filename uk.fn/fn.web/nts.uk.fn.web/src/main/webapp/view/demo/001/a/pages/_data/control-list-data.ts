/**
 * Control List — Ánh xạ tài liệu thiết kế (JPN) → component Vue UK
 * Cập nhật khi thêm component hoặc đổi prop public.
 */
import {flattenCatalogNavItems} from '@view/demo/001/a/catalog/shared/catalog-nav-config';

/** Ghi chú chung — PrimitiveValue / constraint trên màn @Bean */
const CONSTRAINT_REMARK =
    'defineConstraints trong *.vm.ts + @Bean → load BE. Template: constraint="SimpleName" (không vm.cst).';

/** Ghi chú ngày/giờ — hiển thị vi-VN */
const DATE_REMARK =
    'Hiển thị dd/MM/yyyy, tháng/năm MM/yyyy; model API YYYY/MM/DD.';

export interface ControlPropertyRow {
    nameInDesign: string;
    valueInDesign: string;
    api: string;
}

export interface ControlRow {
    nameInDesign: string;
    nameInCode: string;
    docPath: string;
    properties: ControlPropertyRow[];
    remarks: string;
    catalogNavId?: string;
}

type DocEntry = { name: string; path: string };
type PropDef = { value?: string; api: string };
type ControlDef = { doc: DocEntry; props: Record<string, PropDef | PropDef[]>; remarks?: string };

const docs = {
    accordion: {name: "ntsAccordion", path: "component/accordion/accordion.xhtml"},
    formlabel: {name: "ntsFormLabel", path: "component/label/form-label.xhtml"},
    linkbutton: {name: "ntsLinkButton", path: "component/linkbutton/linkbutton.xhtml"},
    checkbox: {name: "ntsCheckBox", path: "component/checkbox/checkbox.xhtml"},
    radio: {name: "ntsRadioBoxGroup", path: "component/radioboxgroup/radioboxgroup.xhtml"},
    combobox: {name: "ntsComboBox", path: "component/combobox/combobox.xhtml"},
    switchbutton: {name: "ntsSwitchButton", path: "component/switch/switch.xhtml"},
    listbox: {name: "ntsListBox", path: "component/listbox/listbox.xhtml"},
    gridlist: {name: "ntsGridList", path: "component/gridlist/gridlist.xhtml"},
    treegrid: {name: "ntsTreeGridView", path: "component/treegrid/treegrid.xhtml"},
    tree: {name: "ntsTreeDragAndDrop", path: "component/treedraganddrop/tree.xhtml"},
    searchbox: {name: "ntsSearchBox", path: "component/searchbox/searchbox.xhtml"},
    wizard: {name: "ntsWizard", path: "component/wizard/wizard.xhtml"},
    datepicker: {name: "ntsDatePicker", path: "component/datepicker/datepicker.xhtml"},
    tabpanel: {name: "ntsTabPanel", path: "component/tabpanel/tabpanel.xhtml"},
    helpbutton: {name: "ntsHelpButton", path: "component/helpbutton/help-button.xhtml"},
    texteditor: {name: "ntsTextEditor", path: "component/editor/text-editor.xhtml"},
    multieditor: {name: "ntsMultilineEditor", path: "component/editor/multiline-editor.xhtml"},
    numbereditor: {name: "ntsNumberEditor", path: "component/editor/number-editor.xhtml"},
    timedayeditor: {name: "ntsTimeWithDayEditor", path: "component/editor/timewithday-editor.xhtml"},
    timeeditor: {name: "ntsTimeEditor", path: "component/editor/time-editor.xhtml"},
    functionpanel: {name: "ntsFunctionPanel", path: "component/functionpanel/functionpanel.xhtml"},
    colorpicker: {name: "ntsColorPicker", path: "component/colorpicker/colorpicker.xhtml"},
    monthdaypicker: {name: "ntsMonthDays", path: "component/monthdays/monthdays.xhtml"},
    daterange: {name: "ntsDateRangePicker", path: "component/daterange/daterange.xhtml"},
    legendbutton: {name: "ntsLegendButton", path: "component/legendbutton/legendbutton.xhtml"},
    sidebar: {name: "Sidebar", path: "functionwrap/sidebar/sidebar.xhtml"},
    button: {name: "Button", path: "component/commoncss/button.xhtml"},
    label: {name: "Label", path: "commoncss/label.xhtml"},
    caret: {name: "Caret", path: "commoncss/caret.xhtml"},
    fileupload: {name: "ntsFileUpload", path: "utilities/fileupload/index.xhtml"},
    swaplist: {name: "ntsSwapList", path: "component/swaplist/swaplist.xhtml"},
    userguide: {name: "UserGuide", path: "functionwrap/userguide/user-guide.xhtml"},
    popup: {name: "ntsPopup", path: "functionwrap/popup/popup.xhtml"},
    panel: {name: "Panel", path: "component/panel/panel.xhtml"},
    none: {name: "-", path: "-"}
};

const controlsMap = {
    "Text box (string)": {
        doc: docs.texteditor, props: {
            "PrimitiveValue": {api: 'constraint="DepartmentCode"'},
            "Field name": {api: "name"},
            "Placeholder": {api: "placeholder (prop trực tiếp nếu có)"}
        }, remarks: CONSTRAINT_REMARK
    },
    "Text box (integer)": {
        doc: docs.numbereditor, props: {
            "PrimitiveValue": {api: 'constraint="RetirementAge"'},
            "Field name": {api: "name"},
            "Comma format": {value: "Yes", api: "grouplength (mặc định VN: 3)"},
            "unit": {api: "symbolChar / currencyformat"},
            "Placeholder": {api: "—"}
        }, remarks: `${CONSTRAINT_REMARK} Số: dấu . nghìn, , thập phân.`
    },
    "Text box (decimal)": {
        doc: docs.numbereditor, props: {
            "PrimitiveValue": {api: 'constraint="BonusAmount"'},
            "Field name": {api: "name"},
            "Comma format": {value: "Yes", api: "grouplength + decimallength"},
            "unit": {api: "symbolChar / currencyformat"},
            "Placeholder": {api: "—"}
        }, remarks: CONSTRAINT_REMARK
    },
    "Text box (duration)": {
        doc: docs.timeeditor, props: {
            "PrimitiveValue": {api: 'input-format="time"'},
            "Field name": {api: "name"},
            "Placeholder": {api: "—"}
        }, remarks: "Giờ HH:mm — model chuỗi."
    },
    "Text box (time)": {
        doc: docs.timeeditor, props: {
            "PrimitiveValue": {api: 'input-format="H:mm:ss"'},
            "Field name": {api: "name"},
            "Placeholder": {api: "—"}
        }
    },
    "Text box (employee code)": {
        doc: docs.texteditor, props: {
            "PrimitiveValue": {api: 'constraint="EmployeeCode"'},
            "Enter mark": {api: "enterkey: (Function)"},
            "Field name": {api: "name"},
            "Placeholder": {api: "—"}
        }, remarks: CONSTRAINT_REMARK
    },
    "Text box (password)": {
        doc: docs.texteditor, props: {
            "PrimitiveValue": {api: 'constraint="…"'},
            "Field name": {api: "name"},
            "Placeholder": {api: "—"}
        }
    },
    "Text box (multiline)": {
        doc: docs.multieditor, props: {
            "PrimitiveValue": {api: 'constraint hoặc { maxLength }'},
            "Field name": {api: "name"},
            "Placeholder": {api: "—"}
        }
    },
    "Text box (date)": {
        doc: docs.datepicker, props: {
            "Precision": [
                {value: "Year/month/day", api: "type: 'date' (default) — hiển thị dd/MM/yyyy"},
                {value: "Year/month", api: "type: 'yearmonth' — hiển thị MM/yyyy"},
                {value: "Year", api: "type: 'year'"},
                {value: "Fiscal year", api: "type: 'fiscalYear'"},
            ],
            "Keyboard input": {api: "pickOnly: false"},
            "Field name": {api: "name"},
            "Weekday display": {api: "type: 'dateWeek' | 'dateWeekFull'"},
            "Date step buttons": {value: "Yes", api: "showJumpButtons: true"}
        }, remarks: DATE_REMARK
    },
    "Text box (search)": {
        doc: docs.texteditor, props: {
            "Enter mark": {api: "enterkey: (Function)"},
            "Field name": {api: "name"},
            "Placeholder": {api: "—"}
        }
    },
    "Time-with-day input": {
        doc: docs.timedayeditor, props: {
            "Day-type display": [
                {value: "Auto", api: "Hiển thị \"N ngày HH:mm\" khi N > 0 (viLocale)"},
                {value: "Hidden", api: "Chỉ HH:mm khi N = 0"},
            ],
            "Field name": {api: "name"},
            "Minutes per day": {api: "minutesPerDay (default 1440)"},
        }, remarks: "Model: tổng phút. Hiển thị theo chuẩn VN."
    },
    "Date range input": {
        doc: docs.daterange, props: {
            "Precision": [
                {value: "Year/month/day", api: "type: 'date' (default)"},
                {value: "Year/month", api: "type: 'yearmonth'"},
            ],
            "Keyboard input": {api: "pickOnly: false"},
            "Field name": {api: "name"},
            "Max range": {api: "maxRange"},
            "Range step buttons": {value: "Yes", api: "showNextPrevious: true"}
        }, remarks: DATE_REMARK
    },
    "Date range start": {
        doc: docs.daterange, props: {
            "Field name": {api: "startName"}
        }
    },
    "Date range end": {
        doc: docs.daterange, props: {
            "Field name": {api: "endName"}
        }
    },
    "Month-days input": {
        doc: docs.monthdaypicker, props: {
            "Field name": {api: "name"}
        }
    },
    "File picker": {
        doc: docs.fileupload, props: {
            "Field name": {api: "name"},
            "Button label": {api: "text"},
            "Style": [
                {value: "Text box", api: "asLink: false (default)"},
                {value: "Link label", api: "asLink: true"},
            ],
            "File type": {api: "stereoType"},
            "Upload": [
                {value: "Optional", api: "immediateUpload: false (default)"},
                {value: "Immediate", api: "immediateUpload: true"},
            ]
        }
    },
    "igGrid": {
        doc: docs.none, props: {
            "-": {api: ""}
        }
    },
    "Table": {
        doc: docs.none, props: {
            "-": {api: ""},
        }
    },
    "Drop-down list": {
        doc: docs.combobox, props: {
            "Max visible items": {api: "visibleItemsCount"},
            "Field name": {api: "name"},
            "Sort": {api: "(bind sorted datasource)"}
        }
    },
    "Grid list": {
        doc: docs.gridlist, props: {
            "Selection mode": [
                {value: "Multi-select", api: "multiple: true"},
                {value: "Single select", api: "multiple: false"},
            ],
            "Field name": {api: "name"},
            "Sort": {api: "(bind sorted datasource)"},
            "Optional column sort": {api: "(not available in common)"},
            "Resizable columns": {api: "columnResize: true"},
            "Paging": {api: "(not available in common)"}
        }
    },
    "Simple list": {
        doc: docs.listbox, props: {
            "Selection mode": [
                {value: "Multi-select", api: "multiple: true"},
                {value: "Single select", api: "multiple: false"},
            ],
            "Field name": {api: "name"},
            "Sort": {api: "(bind sorted datasource)"}
        }
    },
    "Tree list": {
        doc: docs.treegrid, props: {
            "Selection mode": [
                {value: "Multi-select", api: "multiple: true"},
                {value: "Single select", api: "multiple: false"},
            ],
            "Field name": {api: "name"},
            "Sort": {api: "(bind sorted datasource)"}
        }
    },
    "Parent-child list": {
        doc: docs.treegrid, props: {
            "Selection mode": {api: "multiple: true or false"},
            "Field name": {api: "name"}
        }
    },
    "Parent-child list parent node": {
        doc: docs.treegrid, props: {
            "Sort": {api: "(bind sorted datasource)"}
        }
    },
    "Parent-child list child node": {
        doc: docs.treegrid, props: {
            "Sort": {api: "(bind sorted datasource)"},
            "Selectable": {api: "multiple: true or false"}
        }
    },
    "Tree list hierarchy column": {
        doc: docs.treegrid, props: {
            "-": {api: ""}
        }
    },
    "List column item": {
        doc: docs.none, props: {
            "Enum": {api: "(bind datasource)"}
        }
    },
    "Tree": {
        doc: docs.tree, props: {
            "Selection mode": [
                {value: "Multi-select", api: "multiple: true"},
                {value: "Single select", api: "multiple: false"},
            ],
            "Field name": {api: "name"},
            "Max depth": {api: "maxDeepLeaf"},
            "Max siblings": {api: "maxChildInNode"}
        }
    },
    "Color picker": {
        doc: docs.colorpicker, props: {
            "Field name": {api: "name"}
        }
    },
    "Radio button group": {
        doc: docs.radio, props: {
            "Field name": {api: "name"},
            "Enum": {api: "(bind datasource)"}
        }
    },
    "Radio button": {
        doc: docs.radio, props: {
            "Text": {api: "optionText"},
        }
    },
    "CheckBox": {
        doc: docs.checkbox, props: {
            "Text": {api: "text or (text content in tag)"},
            "Style": [
                {value: "Normal", api: "style: normal (default)"},
                {value: "Button", api: "style: button"},
                {value: "Warning panel", api: "style: warnpanel"},
            ]
        }
    },
    "Switch button group": {
        doc: docs.switchbutton, props: {
            "Field name": {api: "name"},
            "Enum": {api: "(bind datasource)"}
        }
    },
    "Switch button": {
        doc: docs.switchbutton, props: {
            "Text": {api: "optionText"},
        }
    },
    "Swap list": {
        doc: docs.swaplist, props: {
            "Field name": {api: "name"},
            "Move limit": {api: "itemsLimit.right"},
            "Sort buttons": {value: "Yes", api: "showSort"},
            "Search form": {value: "Yes", api: "showSearchBox"}
        }
    },
    "Button": {
        doc: docs.button, props: {
            "Text": {api: "(text content in tag)"},
            "Color": [
                {value: "Normal", api: "(default)"},
                {value: "Proceed", api: "class=\"proceed\""},
                {value: "Danger", api: "class=\"danger\""},
            ],
            "Size": [
                {value: "Extra large", api: "class=\"x-large\""},
                {value: "Large", api: "class=\"large\""},
                {value: "Medium", api: "(default)"},
                {value: "Small", api: "class=\"small\""},
            ],
            "Icon": {api: "(not common)"},
            "Caret": {api: "class='caret-xxx'"}
        }
    },
    "Function button": {
        doc: docs.button, props: {
            "Text": {api: "(text content in tag)"},
            "Color": [
                {value: "Normal", api: "(default)"},
                {value: "Proceed", api: "class=\"proceed\""},
                {value: "Danger", api: "class=\"danger\""},
            ],
            "Icon": {api: "(not common)"}
        }
    },
    "Image button": {
        doc: docs.button, props: {
            "Image file": {api: "use button icon"},
            "Shadow": {api: "(not common)"},
        }
    },
    "Tab group": {
        doc: docs.tabpanel, props: {
            "Layout direction": [
                {value: "Horizontal", api: "(default)"},
                {value: "Vertical", api: "direction: 'vertical'"},
            ]
        }
    },
    "Tab": {
        doc: docs.tabpanel, props: {
            "Text": {api: "title"},
        }
    },
    "Sidebar": {
        doc: docs.sidebar, props: {
            "-": {api: ""}
        }
    },
    "Sidebar link label": {
        doc: docs.sidebar, props: {
            "Text": {api: "(text content in tag)"},
        }
    },
    "Link label": {
        doc: docs.linkbutton, props: {
            "Text": {api: "text or (text content in tag)"},
            "Style": {api: "class"},
        }
    },
    "Accordion": {
        doc: docs.accordion, props: {
            "Header text": {api: "(text content in tag)"},
        }
    },
    "Help icon": {
        doc: docs.helpbutton, props: {
            "Image file": {api: "image"},
            "Text": {api: "textId"},
        }
    },
    "Legend button": {
        doc: docs.legendbutton, props: {
            "Content": {api: "template or labelText"},
            "Text": {api: "(default)"},
        }
    },
    "Wizard": {
        doc: docs.wizard, props: {
            "-": {api: ""},
        }
    },
    "Wizard title": {
        doc: docs.wizard, props: {
            "Icon": {api: "data-icon"},
            "Text": {api: "(content in tag with class='content'')"},
        }
    },
    "Wizard step": {
        doc: docs.wizard, props: {
            "Text": {api: "(content in tag li)"},
        }
    },
    "Wizard end step": {
        doc: docs.wizard, props: {
            "Text": {api: "(content in last tag li)"},
        }
    },
    "Master language switch": {
        doc: docs.none, props: {
            "-": {api: ""}
        }
    },
    "Label": {
        doc: docs.label, props: {
            "Text": {api: "(text content in tag)"},
        }
    },
    "Warning label": {
        doc: docs.label, props: {
            "Text": {api: "(text content in tag)"},
        }
    },
    "Form label": {
        doc: docs.formlabel, props: {
            "Text": {api: "text hoặc i18n('MSG_ID')"},
            "Line color": {api: "required: true"},
            "Style": {api: "inline: true"},
            "Constraint display": {api: 'constraint="RetirementAge"'}
        }, remarks: "Bắt buộc: hiển thị (Bắt buộc) đỏ. Constraint: rule từ view-context."
    },
    "Grid header label": {
        doc: docs.none, props: {
            "Text": {api: ""},
            "Constraint display": {api: ""},
        }
    },
    "Read-only text box": {
        doc: docs.none, props: {
            "Field name": {api: ""},
        }
    },
    "Guide message": {
        doc: docs.userguide, props: {
            "Text": {api: "(text content in tag)"},
            "Target field": {api: "data-target"},
        }
    },
    "Caret": {
        doc: docs.caret, props: {
            "Style": {api: "class='caret-xxx'"},
        }
    },
    "Image": {
        doc: docs.none, props: {
            "Image file": {api: ""},
        }
    },
    "Rule line": {
        doc: docs.none, props: {
            "-": {api: ""},
        }
    },
    "Panel": {
        doc: docs.panel, props: {
            "Style": {api: "class"},
            "Scrollbar": {api: "(use css class)"},
        }
    },
    "Popup panel": {
        doc: docs.popup, props: {
            "Trigger": {api: "trigger"},
        }
    },
    "Master list selection panel": {
        doc: docs.panel, props: {
            "Style": {api: ""},
        }
    },
    "Function panel": {
        doc: docs.functionpanel, props: {
            "Button text": {api: "headerText"},
        }
    },
    "List search form": {
        doc: docs.searchbox, props: {
            "Target list": {api: "comId"},
            "Target columns": {api: "fields"},
            "Search mode": {api: "searchMode"}
        }
    },
    "Accepted file type form": {
        doc: docs.none, props: {
            "-": {api: ""},
        }
    },
};

function flattenProps(props: Record<string, PropDef | PropDef[]>): ControlPropertyRow[] {
    const rows: ControlPropertyRow[] = [];
    for (const [name, raw] of Object.entries(props)) {
        const list = Array.isArray(raw) ? raw : [raw];
        list.forEach((p, i) => {
            rows.push({
                nameInDesign: i === 0 ? name : '',
                valueInDesign: p.value ?? '',
                api: p.api ?? '',
            });
        });
    }
    return rows;
}

function resolveCatalogNavId(docPath: string): string | undefined {
    if (!docPath || docPath === '-') return undefined;
    const suffix = docPath.replace(/^sample\//, '');
    const item = flattenCatalogNavItems().find(
        (e) => e.ukPath === `sample/${suffix}` || e.ukPath?.endsWith(suffix),
    );
    return item?.id;
}

export function buildControlList(): ControlRow[] {
    const rows: ControlRow[] = [];
    for (const [nameInDesign, def] of Object.entries(controlsMap)) {
        const d = def as ControlDef;
        rows.push({
            nameInDesign,
            nameInCode: d.doc.name,
            docPath: d.doc.path,
            properties: flattenProps(d.props),
            remarks: d.remarks ?? '',
            catalogNavId: resolveCatalogNavId(d.doc.path),
        });
    }
    return rows;
}
