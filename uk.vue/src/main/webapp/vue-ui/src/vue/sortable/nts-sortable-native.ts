/**
 * Khi ch?a n?p jQuery UI ? splice m?ng + beforeMove/afterMove (theo sortable-ko-ext)
 */
import {isRef, unref} from 'vue';
import type {JQueryLike, NtsSortableBindingValue, NtsSortableMoveArg, NtsSortableUi} from './types';
import {resolveSortableList} from './nts-sortable-engine';

const emptyUi: NtsSortableUi = {
    item: {
        length: 1,
        parent: () =>
            ({
                length: 0,
                children: () =>
                    ({
                        length: 0,
                        find: () => ({
                            each: () => {
                            }
                        }),
                        remove: () => {
                        },
                    }) as any as JQueryLike,
                [0]: document.body,
                remove: () => {
                },
            }) as any as JQueryLike,
        find: () => ({
            each: () => {
            }
        }) as any as JQueryLike,
        children: () => ({
            length: 0, find: () => ({
                each: () => {
                }
            }), remove: () => {
            }, parent: () => emptyUi.item, sortable: () => {
            }, [0]: document.body
        }) as any as JQueryLike,
        remove: () => {
        },
        sortable: () => {
        },
        [0]: document.body,
    },
};

export class NativeNtsSortableController {
    private dragEl: HTMLElement | null = null;
    private sourceIndex = -1;
    private cleanups: Array<() => void> = [];
    private enabled = true;

    constructor(
        private element: HTMLElement,
        private getValue: () => NtsSortableBindingValue,
    ) {
    }

    init(): void {
        this.element.classList.add('ui-sortable');
        this.syncEnabled();
        this.bindItems();
    }

    update(): void {
        this.cleanups.forEach((fn) => fn());
        this.cleanups = [];
        this.syncEnabled();
        this.bindItems();
    }

    dispose(): void {
        this.cleanups.forEach((fn) => fn());
        this.cleanups = [];
        this.element.classList.remove('ui-sortable');
    }

    private syncEnabled(): void {
        const opts = unref(this.getValue as any as import('vue').MaybeRef<NtsSortableBindingValue>);
        const en = opts.isEnabled;
        this.enabled = en === undefined ? true : !!(isRef(en) ? en.value : en);
    }

    private bindItems(): void {
        if (!this.enabled) return;

        const items = Array.from(this.element.children).filter(
            (c) => c.nodeType === 1,
        ) as HTMLElement[];

        items.forEach((item, index) => {
            item.draggable = true;

            const onStart = () => {
                this.dragEl = item;
                this.sourceIndex = index;
                item.classList.add('ui-sortable-helper');
                item.querySelectorAll<HTMLInputElement>('input:focus').forEach((input) => {
                    input.dispatchEvent(new Event('change', {bubbles: true}));
                });
            };

            const onOver = (e: DragEvent) => {
                e.preventDefault();
                if (!this.dragEl || this.dragEl === item) return;
                const rect = item.getBoundingClientRect();
                const after = (e.clientY ?? 0) > rect.top + rect.height / 2;
                if (after) item.after(this.dragEl);
                else item.before(this.dragEl);
            };

            const onEnd = () => {
                item.classList.remove('ui-sortable-helper');
                this.commitMove();
                this.dragEl = null;
                this.sourceIndex = -1;
            };

            item.addEventListener('dragstart', onStart);
            item.addEventListener('dragover', onOver);
            item.addEventListener('dragend', onEnd);

            this.cleanups.push(() => {
                item.removeEventListener('dragstart', onStart);
                item.removeEventListener('dragover', onOver);
                item.removeEventListener('dragend', onEnd);
                item.draggable = false;
                item.classList.remove('ui-sortable-helper');
            });
        });
    }

    private commitMove(): void {
        const opts = unref(this.getValue as any as import('vue').MaybeRef<NtsSortableBindingValue>);
        const list = resolveSortableList(opts);
        const from = this.sourceIndex;
        const el = this.dragEl;
        if (!el || from < 0 || !list.length) return;

        const children = Array.from(this.element.children).filter(
            (c) => c.nodeType === 1,
        ) as HTMLElement[];
        const to = children.indexOf(el);
        if (to < 0 || from === to) return;

        const item = list[from];
        let arg: NtsSortableMoveArg | undefined;

        if (opts.beforeMove || opts.afterMove) {
            arg = {
                item,
                sourceParent: list,
                sourceParentNode: this.element,
                sourceIndex: from,
                targetParent: list,
                targetIndex: to,
                cancelDrop: false,
            };
            opts.beforeMove?.(arg, {}, emptyUi);
        }

        if (arg?.cancelDrop) return;

        if (!opts.strategyMove) {
            list.splice(from, 1);
            list.splice(to, 0, item);
        } else if (from !== to) {
            list.splice(from, 1);
            list.splice(to, 0, item);
        }

        opts.afterMove?.(arg!, {}, emptyUi);
    }
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_sortable_nts_sortable_native = {
    NativeNtsSortableController,
} as const;
