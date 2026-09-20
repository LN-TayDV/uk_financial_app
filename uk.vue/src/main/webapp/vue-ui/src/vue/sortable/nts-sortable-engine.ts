/**
 * sortable-ko-ext.ts ? NtsSortableBindingHandler 1:1iVue / jQuery UIj
 */
import {isRef, unref, watch, type WatchStopHandle} from 'vue';
import {NativeNtsSortableController} from './nts-sortable-native';
import type {NtsSortableBindingValue, NtsSortableJQueryEvent, NtsSortableMoveArg, NtsSortableUi,} from './types';

const ITEMKEY = 'ko_sortItem';
const INDEXKEY = 'ko_sourceIndex';
const LISTKEY = 'ko_sortList';
const PARENTKEY = 'ko_parentList';
const DRAGKEY = 'ko_dragItem';

const nodeData = new WeakMap<HTMLElement, Map<string, unknown>>();

function dataSet(el: HTMLElement, key: string, value: any): void {
    let map = nodeData.get(el);
    if (!map) {
        map = new Map();
        nodeData.set(el, map);
    }
    map.set(key, value);
}

function dataGet(el: HTMLElement, key: string): any {
    return nodeData.get(el)?.get(key);
}

function unwrap<T>(v: T | (() => T)): T {
    if (typeof v === 'function') return (v as () => T)();
    return unref(v as object) as T;
}

function arrayIndexOf(parent: HTMLElement, el: HTMLElement): number {
    return Array.from(parent.children).indexOf(el);
}

/** M?c ??nh global ko.bindingHandlers.ntsSortable */
export const ntsSortableDefaults: Partial<NtsSortableBindingValue> = {};

function resolveForeach(value: NtsSortableBindingValue | any[]): any[] | null {
    if (Array.isArray(value)) return value;
    const raw = value.data !== undefined ? value.data : (value as any as any[]);
    if (Array.isArray(raw)) return raw;
    const list = unwrap(raw as any as any[] | (() => any[]));
    return Array.isArray(list) ? list : null;
}

export function resolveSortableList(value: NtsSortableBindingValue | any[]): any[] {
    return resolveForeach(value) ?? [];
}

function updateIndexFromDestroyedItems(index: number, items: any[] | null): number {
    if (!items) return index;
    for (let i = 0; i < index; i++) {
        const row = items[i] as { _destroy?: any } | undefined;
        if (row && unwrap(row._destroy as boolean)) index++;
    }
    return index;
}

function stripTemplateWhitespace(element: HTMLElement): void {
    Array.from(element.childNodes).forEach((node) => {
        if (node.nodeType !== 1) element.removeChild(node);
    });
}

function syncChildMeta(element: HTMLElement, list: any[] | null): void {
    if (!list) return;
    const children = Array.from(element.children).filter((c) => c.nodeType === 1) as HTMLElement[];
    children.forEach((child, i) => {
        if (i < list.length) {
            dataSet(child, ITEMKEY, list[i]);
            dataSet(child, PARENTKEY, list);
        }
    });
}

function hasNestedSortableFix(): boolean {
    const version = $.ui?.version ?? '';
    return (
        !!version &&
        version.indexOf('1.6.') !== -1 &&
        version.indexOf('1.7.') !== -1 &&
        (version.indexOf('1.8.') !== -1 || version === '1.8.24')
    );
}

function toggleConnectClass(el: HTMLElement, className: string | undefined, on: boolean): void {
    if (!className) return;
    el.classList.toggle(className, on);
}

function spliceList(list: any[], from: number, deleteCount: number, ...insert: any[]): void {
    list.splice(from, deleteCount, ...insert);
}

export class NtsSortableController {
    private createTimeout: ReturnType<typeof setTimeout> | null = null;
    private stopEnabledWatch: WatchStopHandle | null = null;
    private stopAllowDropWatch: WatchStopHandle | null = null;
    private initialized = false;

    constructor(
        private element: HTMLElement,
        private getValue: () => NtsSortableBindingValue,
    ) {
    }

    init(): void {
        const self = this;
        const $element = $(self.element);

        const valueRaw = unwrap(self.getValue) || {};
        const sortable: Record<string, any> = {};
        Object.assign(sortable, ntsSortableDefaults);

        stripTemplateWhitespace(self.element);

        const value = {...valueRaw};
        if (value.options && sortable.options) {
            Object.assign(sortable.options as Record<string, any>, value.options);
            delete value.options;
        } else {
            sortable.options = sortable.options || {};
            Object.assign(sortable.options as Record<string, any>, {
                start: () => {
                },
                update: () => {
                },
            });
        }
        Object.assign(sortable, value);

        const sortableOptions = sortable.options as Record<string, any>;
        const connectClass = sortable.connectClass as string | undefined;
        const allowDrop = sortable.allowDrop;
        const isEnabled = sortable.isEnabled;

        if (connectClass && (isRef(allowDrop) || typeof allowDrop === 'function')) {
            self.stopAllowDropWatch = watch(
                () => {
                    const listVal = resolveForeach(unwrap(self.getValue));
                    const v = (isRef(allowDrop) ? allowDrop.value : allowDrop) as MaybeAllowDrop;
                    return typeof v === 'function' ? v(listVal ?? []) : !!v;
                },
                (shouldAdd) => toggleConnectClass(self.element, connectClass, !!shouldAdd),
                {immediate: true},
            );
        } else {
            toggleConnectClass(self.element, connectClass, allowDrop !== false);
        }

        const startActual = sortableOptions.start as ((...args: any[]) => void) | undefined;
        const updateActual = sortableOptions.update as ((...args: any[]) => void) | undefined;

        if (!sortableOptions.helper) {
            sortableOptions.helper = (_e: any, ui: {
                is: (s: string) => boolean;
                children: () => { each: (fn: (this: HTMLElement) => void) => void }
            }) => {
                if (ui.is('tr')) {
                    ui.children().each(function (this: HTMLElement) {
                        const $this = $(this);
                        $this.width($this.width());
                    });
                }
                return ui;
            };
        }

        self.createTimeout = setTimeout(() => {
            let dragItem: any;
            const originalReceive = sortableOptions.receive as ((...args: any[]) => void) | undefined;
            const templateIncludeDestroyed = !!(sortable.includeDestroyed ?? valueRaw.includeDestroyed);

            const mergedOptions = {
                ...sortableOptions,
                start(_event: NtsSortableJQueryEvent, ui: NtsSortableUi) {
                    const el = ui.item[0];
                    dataSet(el, INDEXKEY, arrayIndexOf(ui.item.parent()[0], el));
                    el.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
                        if (document.activeElement === input) {
                            input.dispatchEvent(new Event('change', {bubbles: true}));
                        }
                    });
                    startActual?.apply(this, arguments as any as any[]);
                },
                receive(event: NtsSortableJQueryEvent, ui: NtsSortableUi) {
                    originalReceive?.call(this, event, ui);
                    dragItem = dataGet(ui.item[0], DRAGKEY);
                    if (dragItem && (dragItem as { clone?: boolean }).clone) {
                        dragItem = (dragItem as { clone: () => any }).clone();
                    }
                    const draggedFn = sortable.dragged as
                        | ((item: any, event: NtsSortableJQueryEvent, ui: NtsSortableUi) => any)
                        | undefined;
                    if (dragItem && draggedFn) {
                        dragItem = draggedFn.call(this, dragItem, event, ui) || dragItem;
                    }
                },
                update(event: NtsSortableJQueryEvent, ui: NtsSortableUi) {
                    const el = ui.item[0];
                    const parentEl = ui.item.parent()[0];
                    let item = dataGet(el, ITEMKEY) || dragItem;
                    if (!item) {
                        el.remove();
                    }
                    dragItem = null;

                    const nestedFix = hasNestedSortableFix();
                    const isOwnUpdate =
                        self.element === parentEl || (!nestedFix && $.contains(self.element, parentEl));

                    if (item && isOwnUpdate) {
                        let sourceParent = dataGet(el, PARENTKEY) as any[] | null;
                        let sourceIndex = dataGet(el, INDEXKEY) as number;
                        let targetParent = dataGet(el.parentNode as HTMLElement, LISTKEY) as any[] | null;
                        let targetIndex = arrayIndexOf(ui.item.parent()[0], el);

                        if (!templateIncludeDestroyed) {
                            sourceIndex = updateIndexFromDestroyedItems(sourceIndex, sourceParent);
                            targetIndex = updateIndexFromDestroyedItems(targetIndex, targetParent);
                        }

                        let arg: NtsSortableMoveArg | undefined;
                        const beforeMove = sortable.beforeMove as NtsSortableBindingValue['beforeMove'];
                        const afterMove = sortable.afterMove as NtsSortableBindingValue['afterMove'];

                        if (beforeMove || afterMove) {
                            arg = {
                                item,
                                sourceParent,
                                sourceParentNode: ((sourceParent && ui.sender?.[0]) || el.parentNode) as HTMLElement | null,
                                sourceIndex,
                                targetParent,
                                targetIndex,
                                cancelDrop: false,
                            };
                            beforeMove?.call(this, arg, event, ui);
                        }

                        if (sourceParent) {
                            const cancelHost = sourceParent === targetParent ? self.element : ui.sender?.[0] || self.element;
                            $(cancelHost as HTMLElement).sortable('cancel');
                        } else {
                            el.remove();
                        }

                        if (arg?.cancelDrop) return;

                        const strategyMove = sortable.strategyMove === true;

                        if (!sortable.hasOwnProperty('strategyMove') || strategyMove === false) {
                            if (targetIndex >= 0 && targetParent) {
                                if (sourceParent) {
                                    spliceList(sourceParent, sourceIndex, 1);
                                }
                                spliceList(targetParent, targetIndex, 0, item);
                            }
                            dataSet(el, ITEMKEY, null);
                        } else if (targetIndex >= 0 && targetParent) {
                            if (sourceParent) {
                                if (sourceParent !== targetParent) {
                                    spliceList(sourceParent, sourceIndex, 1);
                                    spliceList(targetParent, targetIndex, 0, item);
                                    dataSet(el, ITEMKEY, null);
                                    ui.item.remove();
                                } else {
                                    spliceList(sourceParent, sourceIndex, 1);
                                    spliceList(sourceParent, targetIndex, 0, item);
                                }
                            } else {
                                spliceList(targetParent, targetIndex, 0, item);
                                dataSet(el, ITEMKEY, null);
                                ui.item.remove();
                            }
                        }

                        afterMove?.call(this, arg!, event, ui);
                    }
                    updateActual?.apply(this, arguments as any as any[]);
                },
                connectWith: connectClass ? `.${connectClass}` : false,
            };

            $element.sortable(mergedOptions);

            if (isEnabled !== undefined) {
                self.stopEnabledWatch = watch(
                    () => unwrap(isEnabled as boolean | (() => boolean)),
                    (enabled) => {
                        $element.sortable(enabled ? 'enable' : 'disable');
                    },
                    {immediate: true},
                );
            }

            self.initialized = true;
            self.update();
        }, 0);
    }

    update(): void {
        const value = unwrap(this.getValue);
        const list = resolveForeach(value);
        dataSet(this.element, LISTKEY, list);
        syncChildMeta(this.element, list);
    }

    dispose(): void {
        if (this.createTimeout) clearTimeout(this.createTimeout);
        this.stopEnabledWatch?.();
        this.stopAllowDropWatch?.();

        if (this.initialized) {
            const $el = $(this.element);
            if ($el.data('ui-sortable') || $el.data('sortable')) {
                $el.sortable('destroy');
            }
        }
        const value = unwrap(this.getValue);
        toggleConnectClass(this.element, value.connectClass, false);
    }
}

type MaybeAllowDrop = boolean | ((list: any[]) => boolean);

/** G?n ntsSortable len element (Vue HTML5 DnD thu?n) */
export function attachNtsSortable(
    element: HTMLElement,
    getValue: () => NtsSortableBindingValue,
): { update: () => void; dispose: () => void } {
    const nat = new NativeNtsSortableController(element, getValue);
    nat.init();
    return {
        update: () => nat.update(),
        dispose: () => nat.dispose(),
    };
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_sortable_nts_sortable_engine = {
    NtsSortableController,
    attachNtsSortable,
    ntsSortableDefaults,
    resolveSortableList,
} as const;
