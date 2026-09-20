import type {Ref} from 'vue';

/** Tham sá»Esortable-ko-ext beforeMove / afterMove */
export interface NtsSortableMoveArg {
    item: any;
    sourceParent: any[] | null;
    sourceParentNode: HTMLElement | null;
    sourceIndex: number;
    targetParent: any[] | null;
    targetIndex: number;
    cancelDrop: boolean;
}

/** Callback ui update jQuery UI sortable (tá»‘i giáº£n) */
export interface NtsSortableUi {
    item: JQueryLike;
    sender?: JQueryLike;
}

export interface JQueryLike {
    length: number;

    [index: number]: HTMLElement;

    parent(): JQueryLike;

    children(): JQueryLike;

    find(selector: string): JQueryLike;

    remove(): void;

    sortable(action: string): void;
}

export interface NtsSortableJQueryEvent {
    target?: EventTarget | null;
}

/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng data-bind="ntsSortable: { ... }" */
export interface NtsSortableBindingValue {
    data?: MaybeRef<any[]>;
    template?: string;
    options?: Record<string, any>;
    isEnabled?: MaybeRef<boolean>;
    allowDrop?: MaybeRef<boolean> | ((list: any[]) => boolean);
    connectClass?: string;
    beforeMove?: (
        arg: NtsSortableMoveArg,
        event: NtsSortableJQueryEvent,
        ui: NtsSortableUi,
    ) => void;
    afterMove?: (
        arg: NtsSortableMoveArg,
        event: NtsSortableJQueryEvent,
        ui: NtsSortableUi,
    ) => void;
    dragged?: (item: any, event: NtsSortableJQueryEvent, ui: NtsSortableUi) => any;
    strategyMove?: boolean;
    includeDestroyed?: boolean;
    afterAdd?: (...args: any[]) => void;
    afterRender?: (...args: any[]) => void;
    as?: string;
    beforeRemove?: (...args: any[]) => void;
    templateEngine?: any;
    templateOptions?: any;
    nodes?: any;

    [key: string]: any;
}

export type MaybeRef<T> = T | Ref<T>;
