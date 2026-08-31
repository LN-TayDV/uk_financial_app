/// <reference path="../../reference.ts"/>

module nts.uk.ui.koExtentions {

    export module listboxHiring {
        const { randomId } = nts.uk.util;

        const ROW_HEIGHT: number = 30;
        const GRID_HEADER_HEIGHT: number = 30;
        const SCROLL_WIDTH = 17;

        function hiringNumberedIconUrl(iconNo: string): string {
            return nts.uk.request.location.siteRoot
                .mergeRelativePath(nts.uk.request.WEB_APP_NAME["comjs"] + "/")
                .mergeRelativePath("lib/nittsu/ui/style/stylesheets/images/icons/numbered/")
                .mergeRelativePath(iconNo + ".svg")
                .serialize();
        }

        function resolveIconCellImageUrl(val: any): string | null {
            if (val === null || val === undefined || val === "") {
                return null;
            }
            if (typeof val === "string") {
                const s = val.trim();
                if (s === "") {
                    return null;
                }
                if (s.indexOf("://") >= 0 || s.indexOf("/") === 0) {
                    return s;
                }
                return hiringNumberedIconUrl(s);
            }
            return hiringNumberedIconUrl(String(val));
        }

        function formatIconColumnValue(val: any): string {
            const iconPath = resolveIconCellImageUrl(val);
            if (iconPath === null) {
                return "";
            }
            return `<span class="nts-listbox-hiring-icon-cell"><i class="img-icon" style="display:inline-block;background-image:url(${iconPath});background-size:contain;width:13px;height:13px;vertical-align:middle;"></i></span>`;
        }

        function columnKey(c: any): string {
            return c["key"] === undefined ? c["prop"] : c["key"];
        }

        function filterIconColumnWhenHidden(columns: any[] | undefined | null, isShowColumnIcon: boolean): any[] | undefined | null {
            if (_.isNil(columns) || isShowColumnIcon) {
                return columns;
            }
            return _.filter(columns, c => columnKey(c) !== "icon");
        }

        function refreshListboxHiringGridScrollContainerClass($wrap: JQuery): void {
            const $scrollContainer = $wrap.find('[id$="_grid_scrollContainer"]');
            if (!$scrollContainer.length) {
                return;
            }
            const hostEl = $scrollContainer.get(0) as HTMLElement;
            let overflow = hostEl.scrollHeight > hostEl.clientHeight + 1;
            if (!overflow) {
                const innerSelectors = [
                    '[id$="_displayContainer"].ui-iggrid-scrolldiv',
                    '[id$="_scrollContainer"]',
                    '.ui-iggrid-scrolldiv',
                    'table.ntsListboxHiring.ui-iggrid-table',
                ].join(', ');
                $scrollContainer.find(innerSelectors).each(function (this: HTMLElement) {
                    if (this.scrollHeight > this.clientHeight + 1) {
                        overflow = true;
                        return false;
                    }
                });
            }
            $scrollContainer.toggleClass('list-box-hiring_grid_scrollContainer', overflow);
        }

        @handler({
            bindingName: 'ntsListboxHiring'
        })
        export class ListboxHiringBindingHandler implements KnockoutBindingHandler {
            /**
             * Init.
             */
            init(element: any, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void {
                // Get data.
                const data = valueAccessor();

                // Get options
                const options: Array<any> = ko.unwrap(data.options);
                // Get options value
                const optionValue = ko.unwrap(data.primaryKey === undefined ? data.optionsValue : data.primaryKey);
                const optionText = ko.unwrap(data.primaryText === undefined ? data.optionsText : data.primaryText);
                const selectedValue = ko.unwrap(data.value);
                const isMultiSelect = ko.unwrap(data.multiple);
                const enable: boolean = ko.unwrap(data.enable);
                const isShowColumnIcon = ko.unwrap(data.isShowColumnIcon) === true;
                const columnsRaw: Array<any> = data.columns === undefined ? undefined : ko.unwrap(data.columns);
                const columns: Array<any> = filterIconColumnWhenHidden(columnsRaw, isShowColumnIcon) as any;
                const $element = $(element);
                const elementId = $element.addClass("listbox-wrapper listbox-hiring-wrapper").attr("id");

                if (_.isNil($element.attr("tabindex"))) {
                    $element.attr("tabindex", "0");
                }

                $element.data("tabindex", $element.attr("tabindex"));

                const gridId = _.isNil(elementId) ? randomId() : `${elementId}_grid`;

                $element.append("<table id='" + gridId + "' class='ntsListboxHiring ntsControl'/>");

                var container = $element.find("#" + gridId);

                container.data("options", options.slice());
                container.data("init", true);
                container.data("enable", enable);
                container.data("isShowColumnIcon", isShowColumnIcon);

                // Create changing event.
                var changeEvent = new CustomEvent("selectionChange", {
                    detail: {},
                });

                container.data("selectionChange", changeEvent);

                var features = [];
                features.push({ name: 'Selection', multipleSelection: isMultiSelect });

                var maxWidthCharacter = 15;
                var gridFeatures = ko.unwrap(data.features);
                var width = 0;
                let iggridColumns = [];

                if (_.isNil(columns)) {
                    iggridColumns.push({ "key": optionValue, "width": 10 * maxWidthCharacter + 20, "headerText": '', "columnCssClass": 'nts-column', 'hidden': true });
                    iggridColumns.push({ "key": optionText, "width": 10 * maxWidthCharacter + 20, "headerText": '', "columnCssClass": 'nts-column' });
                    width += 10 * maxWidthCharacter + 20;
                    container.data("fullValue", true);
                } else {
                    let isHaveKey = false;

                    iggridColumns = _.map(columns, (c, index, columns) => {
                        c["key"] = c["key"] === undefined ? c["prop"] : c["key"];
                        let columnWidth = c["length"] * maxWidthCharacter + 20;
                        if (index === columns.length - 1) {
                            columnWidth += SCROLL_WIDTH;
                        }
                        if (c["key"] === "icon") {
                            columnWidth = 30;
                            c["columnCssClass"] = "nts-column nts-listbox-hiring-col-icon";
                        } else {
                            c["columnCssClass"] = "nts-column";
                        }
                        c["width"] = columnWidth;
                        c["headerText"] = '';
                        width += columnWidth;
                        if (c["key"] === "icon") {
                            c["formatter"] = function (val: any) {
                                return formatIconColumnValue(val);
                            };
                        }
                        if (optionValue === c["key"]) {
                            isHaveKey = true;
                        }
                        return c;
                    });
                    if (!isHaveKey) {
                        iggridColumns.push({ "key": optionValue, "width": 10 * maxWidthCharacter + 20, "headerText": '', "columnCssClass": 'nts-column', 'hidden': true });
                    }
                }

                container.igGrid({
                    width: width + "px",
                    height: (data.rows * ROW_HEIGHT) + "px",
                    primaryKey: optionValue,
                    columns: iggridColumns,
                    virtualization: true,
                    virtualizationMode: 'continuous',
                    features: features,
                    tabIndex: -1,
                    showHeader: false
                });

                container.ntsGridList('setupSelecting');

                container.bind('iggridselectionrowselectionchanging', (evt: Event, uiX: any) => {
                    if (container.data("enable") === false) {
                        return false;
                    }
                    let itemSelected = uiX.row.id;
                    let dataSource = container.igGrid('option', "dataSource");
                    if (container.data("fullValue")) {
                        itemSelected = _.find(dataSource, function (d) {
                            return d[optionValue].toString() === itemSelected.toString();
                        });
                    }

                    var changingEvent = new CustomEvent("selectionChanging", {
                        detail: itemSelected,
                        bubbles: true,
                        cancelable: false,
                    });

                    container.data("chaninged", true);

                    document.getElementById(elementId).dispatchEvent(changingEvent);
                });

                container.bind('selectionchanged', () => {
                    //                console.log(ui);
                    let itemSelected;
                    if (container.igGridSelection('option', 'multipleSelection')) {
                        let selected: Array<any> = container.ntsGridList('getSelected');
                        if (!nts.uk.util.isNullOrEmpty(selected)) {
                            itemSelected = _.map(selected, s => s.id);
                        } else {
                            itemSelected = [];
                        }
                    } else {
                        let selected = container.ntsGridList('getSelected');
                        if (!nts.uk.util.isNullOrEmpty(selected)) {
                            itemSelected = selected.id;
                        } else {
                            itemSelected = ('');
                        }
                    }
                    container.data("selected", itemSelected);
                    let isMultiOld = container.igGridSelection('option', 'multipleSelection');

                    if (container.data("fullValue")) {
                        let dataSource = container.igGrid('option', "dataSource");
                        if (isMultiOld) {
                            itemSelected = _.filter(dataSource, function (d) {
                                itemSelected.indexOf(d[optionValue].toString()) >= 0;
                            });
                        } else {
                            itemSelected = _.find(dataSource, function (d) {
                                return d[optionValue].toString() === itemSelected.toString();
                            });
                        }
                    }

                    if (container.data("chaninged") !== true) {

                        var changingEvent = new CustomEvent("selectionChanging", {
                            detail: itemSelected,
                            bubbles: true,
                            cancelable: false,
                        });

                        document.getElementById(container.attr('id')).dispatchEvent(changingEvent);
                    }

                    container.data("chaninged", false);
                    container.data("ui-changed", true);
                    if (!_.isEqual(itemSelected, data.value())) {
                        data.value(itemSelected);
                    }

                });

                container.setupSearchScroll("igGrid", true);
                container.ntsGridList("setupScrollWhenBinding");
                container.data("multiple", isMultiSelect);

                const scrollStaNs = ".lbHiringScrSta";
                const refreshScrollContainerClass = () => refreshListboxHiringGridScrollContainerClass($element);
                container.on(
                    `iggridrowsrendered${scrollStaNs} iggridvirtualrecordsrender${scrollStaNs} iggriddatabound${scrollStaNs}`,
                    refreshScrollContainerClass);
                const winResizeNs = `resize${scrollStaNs}_${gridId}`;
                $(window).on(winResizeNs, _.debounce(refreshScrollContainerClass, 200));

                let gridScrollResizeObserver: ResizeObserver | undefined;
                if (typeof ResizeObserver !== "undefined") {
                    gridScrollResizeObserver = new ResizeObserver(() => refreshScrollContainerClass());
                    _.defer(() => {
                        const boxEl = $element.find('[id$="_grid_scrollContainer"]')[0];
                        if (boxEl && gridScrollResizeObserver) {
                            gridScrollResizeObserver.observe(boxEl);
                        }
                    });
                }

                _.defer(refreshScrollContainerClass);
                _.defer(() => _.defer(refreshScrollContainerClass));

                const validateNs = ".lbHiringValidateNs";
                $element.on(`validate${validateNs}`, () => {
                    let $container = $(`#${$element.attr('id')}_grid`);

                    if ($element.data('nts_validate')) {
                        if (ko.toJS(data.required) && _.isEmpty(ko.toJS(data.value)) && $container.data("enable")) {
                            $element
                                .addClass('error')
                                .ntsError("set", nts.uk.resource.getMessage("MsgB_2", [ko.toJS(data.name)]), "MsgB_2");
                        } else {
                            $element.removeClass('error')
                                .ntsError("clear");
                        }
                    } else {
                        $element.data('nts_validate', true);
                    }
                });

                let valueSub: KnockoutSubscription | undefined;
                const valueObs = valueAccessor().value;
                if (ko.isObservable(valueObs)) {
                    valueSub = valueObs.subscribe(() => {
                        if ($element.closest("body").length) {
                            $element.trigger(`validate${validateNs}`);
                        }
                    });
                }

                ko.utils.domNodeDisposal.addDisposeCallback(element, () => {
                    if (valueSub) {
                        valueSub.dispose();
                        valueSub = undefined;
                    }
                    $element.off(validateNs);
                    container.off(scrollStaNs);
                    $(window).off(winResizeNs);
                    if (gridScrollResizeObserver) {
                        gridScrollResizeObserver.disconnect();
                        gridScrollResizeObserver = undefined;
                    }
                    $element.find('[id$="_grid_scrollContainer"]').removeClass('list-box-hiring_grid_scrollContainer');
                    try {
                        if (container.length && container.data("igGrid")) {
                            if (typeof (<any>container).ntsGridList === "function") {
                                try {
                                    container.ntsGridList("unsetupSelecting");
                                } catch (_e) { /* ignore */ }
                            }
                            if (typeof (<any>container).igGrid === "function") {
                                container.igGrid("destroy");
                            }
                        }
                    } catch (_e) { /* ignore double-destroy / plugin state */ }
                    $element.empty();
                });
            }

            /**
             * Update
             */
            update(element: any, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void {
                if (!element) {
                    return;
                }
                let data: any;
                try {
                    data = valueAccessor();
                } catch {
                    return;
                }
                if (data == null) {
                    return;
                }
                // Get options.
                var sources = (data.dataSource !== undefined ? data.dataSource() : data.options());

                // Get options value.
                var optionValue = ko.unwrap(data.primaryKey === undefined ? data.optionsValue : data.primaryKey);
                var optionText = ko.unwrap(data.primaryText === undefined ? data.optionsText : data.primaryText);
                var selectedValue = ko.unwrap(data.value);
                var isMultiSelect = ko.unwrap(data.multiple);
                var enable: boolean = ko.unwrap(data.enable);
                var rows = data.rows;
                // Container.
                var container = $(element).find(".ntsListboxHiring");
                if (!container.length) {
                    return;
                }
                // During tab switching KO can call update before igGrid is fully initialized.
                if (!container.closest("body").length || !container.data("igGrid")) {
                    return;
                }
                if (typeof (<any>container).igGrid !== "function"
                    || typeof (<any>container).igGridSelection !== "function"
                    || typeof (<any>container).ntsGridList !== "function") {
                    return;
                }
                const isShowColumnIconUpdate = container.data("isShowColumnIcon") === true;
                var currentSource = container.igGrid('option', 'dataSource');
                if (container.data("enable") !== enable) {
                    if (!enable) {
                        container.ntsGridList('unsetupSelecting');
                        container.addClass("disabled");
                        $(element).attr("tabindex", "-1");
                    } else {
                        container.ntsGridList('setupSelecting');
                        container.removeClass("disabled");
                        $(element).attr("tabindex", $(element).data("tabindex"));
                    }
                }

                container.data("enable", enable);

                if (!((String(container.attr("filtered")) === "true") || container.data("ui-changed") === true)) {
                    let currentSources = sources.slice();
                    const colsForDate = filterIconColumnWhenHidden(ko.unwrap(data.columns), isShowColumnIconUpdate) as any[] | undefined;
                    var observableColumns = _.filter(colsForDate || [], function (c) {
                        c["key"] = c["key"] === undefined ? c["prop"] : c["key"];
                        return c["isDateColumn"] !== undefined && c["isDateColumn"] !== null && c["isDateColumn"] === true;
                    });
                    _.forEach(currentSources, function (s) {
                        _.forEach(observableColumns, function (c) {
                            let key = c["key"] === undefined ? c["prop"] : c["key"];
                            s[key] = moment(s[key]).format(c["format"]);
                        });
                    });
                    if (!_.isEqual(currentSources, container.igGrid('option', 'dataSource'))) {
                        container.igGrid('option', 'dataSource', currentSources);
                        container.igGrid("dataBind");
                    }
                } else if (String(container.attr("filtered")) === "true") {
                    let filteredSource = [];
                    _.forEach(currentSource, function (item) {
                        let itemX = _.find(sources, function (s) {
                            return s[optionValue] === item[optionValue];
                        });
                        if (!nts.uk.util.isNullOrUndefined(itemX)) {
                            filteredSource.push(itemX);
                        }
                    });
                    if (!_.isEqual(filteredSource, currentSource)) {
                        container.igGrid('option', 'dataSource', _.cloneDeep(filteredSource));
                        container.igGrid("dataBind");
                    }
                }

                let isMultiOld = container.igGridSelection('option', 'multipleSelection');
                if (isMultiOld !== isMultiSelect) {

                    container.igGridSelection('option', 'multipleSelection', isMultiSelect);
                    if (isMultiOld && !nts.uk.util.isNullOrUndefined(data.value()) && data.value().length > 0) {
                        data.value(data.value()[0]);
                    } else if (!isMultiOld && !nts.uk.util.isNullOrUndefined(data.value())) {
                        data.value([data.value()]);
                    }
                    let dataValue = data.value();
                    if (container.data("fullValue")) {
                        if (isMultiOld) {
                            dataValue = _.map(dataValue, optionValue);
                        } else {
                            dataValue = dataValue[optionValue];
                        }
                    }
                    container.ntsGridList('setSelected', dataValue);
                } else {
                    let dataValue = data.value();
                    if (container.data("fullValue")) {
                        if (isMultiOld) {
                            dataValue = _.map(dataValue, optionValue);
                        } else {
                            dataValue = dataValue[optionValue];
                        }
                    }
                    var currentSelectedItems = container.ntsGridList('getSelected');
                    if (isMultiOld) {
                        if (currentSelectedItems) {
                            currentSelectedItems = _.map(currentSelectedItems, s => s["id"]);
                        } else {
                            currentSelectedItems = [];
                        }

                        if (dataValue) {
                            dataValue = _.map(dataValue, s => s.toString());
                        }
                    } else {
                        if (currentSelectedItems) {
                            currentSelectedItems = currentSelectedItems.id;
                        } else {
                            currentSelectedItems = ('');
                        }
                        if (dataValue) {
                            dataValue = dataValue.toString();
                        }
                    }

                    var isEqual = _.isEqual(currentSelectedItems, dataValue);
                    if (!isEqual) {
                        _.defer(() => {
                            if (container.length && container.closest("body").length) {
                                container.trigger("selectChange");
                            }
                        });
                        container.ntsGridList('setSelected', dataValue);
                    }
                }
                container.data("ui-changed", false);
                container.closest('.ui-iggrid').addClass('nts-gridlist').height(data.height);

                refreshListboxHiringGridScrollContainerClass($(element));

                // add validate event
                // $(element).trigger('validate');
            }
        }
    }
}
