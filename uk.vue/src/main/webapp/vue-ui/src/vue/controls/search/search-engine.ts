/**
 * CÃ´ng cá»¥ tÃ¬m kiáº¿m Ã´ search â€” port searchbox-ko-ext SearchBox / SearchPub
 */
import {flatArray} from '../../../util/object';

function cloneDeep<T>(v: T): T {
    return JSON.parse(JSON.stringify(v)) as T;
}

/** Káº¿t quáº£ tÃ¬m â€” danh sÃ¡ch nguá»“n + má»¥c Ä‘Æ°á»£c chá»n sau lá»c */
export class SearchResult {
    options: Record<string, unknown>[] = [];
    selectItems: Record<string, unknown>[] = [];
}

/** Lá»c máº£ng pháº³ng theo trÆ°á»ng tÃ¬m kiáº¿m */
export class SearchBox {
    private source: Record<string, unknown>[];

    constructor(
        source: Record<string, unknown>[],
        private searchField: string[],
        private childField?: string,
        private key?: string,
    ) {
        this.source = source?.length ? cloneDeep(source) : [];
    }

    filter(searchKey: string, ignoreCase = false): Record<string, unknown>[] {
        return this.filterWithSource(searchKey, this.source, ignoreCase);
    }

    /** Vá»‹ trÃ­ má»¥c Ä‘ang chá»n trong dataSource (dÃ¹ng cho tÃ¬m vÃ²ng) */
    computeSelectingIndex(
        dataSource: Record<string, unknown>[],
        selectedItems: unknown,
        key: string,
    ): number {
        if (selectedItems == null) return -1;
        const first = Array.isArray(selectedItems) ? selectedItems[0] : selectedItems;
        const firstId =
            first != null && typeof first === 'object' && 'id' in (first as object)
                ? String((first as { id: unknown }).id)
                : String(first);
        return dataSource.findIndex((item) => String(item[key]) === firstId);
    }

    /** TÃ¬m má»¥c káº¿ tiáº¿p khá»›p tá»« khÃ³a (vÃ²ng quanh vá»‹ trÃ­ hiá»‡n táº¡i) */
    search(searchKey: string, selectedItems: unknown): Record<string, unknown> | null {
        const flatArr = this.childField
            ? flatArray(this.source, this.childField as keyof Record<string, unknown>)
            : [...this.source];
        const fromIndex = this.key ? this.computeSelectingIndex(flatArr, selectedItems, this.key) : -1;
        const nextFiltered = this.filterWithSource(searchKey, flatArr.slice(fromIndex + 1));
        if (nextFiltered.length > 0) return nextFiltered[0];
        const prevFiltered = this.filterWithSource(searchKey, flatArr.slice(0, fromIndex + 1));
        if (prevFiltered.length > 0) return prevFiltered[0];
        return null;
    }

    filterWithSource(
        searchKey: string,
        source: Record<string, unknown>[],
        ignoreCase = false,
    ): Record<string, unknown>[] {
        if (!source.length) return [];
        return source.filter((item) =>
            this.searchField.some((field) => {
                const raw = item[field];
                if (raw == null) return false;
                const val = String(raw);
                if (ignoreCase) {
                    return val.toLowerCase().includes(String(searchKey).toLowerCase());
                }
                return val.includes(String(searchKey));
            }),
        );
    }

    setDataSource(source: Record<string, unknown>[]): void {
        this.source = source?.length ? cloneDeep(source) : [];
    }

    getDataSource(): Record<string, unknown>[] {
        return cloneDeep(this.source);
    }
}

/** Facade search theo mode highlight / filter */
export class SearchPub {
    readonly seachBox: SearchBox;
    readonly mode: string;
    readonly key: string;

    constructor(
        key: string,
        mode: string,
        source: Record<string, unknown>[],
        searchField: string[],
        childField?: string,
    ) {
        this.seachBox = new SearchBox(source, searchField, childField, key);
        this.mode = mode || 'highlight';
        this.key = key;
    }

    search(searchKey: string, selectedItems: unknown, ignoreCase = false): SearchResult {
        const result = new SearchResult();
        if (this.mode === 'highlight') {
            const dataSource = this.seachBox.getDataSource();
            const selectItem = this.seachBox.search(searchKey, selectedItems);
            if (selectItem == null) return result;
            result.options = dataSource;
            result.selectItems = [selectItem];
            return result;
        }
        const filtered = this.seachBox.filter(searchKey, ignoreCase);
        if (!filtered.length) return result;
        const selectItem = filtered.filter((itemFiltered) => {
            const itemVal = itemFiltered[this.key];
            if (itemVal == null) return false;
            const selectedArr = Array.isArray(selectedItems) ? selectedItems : selectedItems ? [selectedItems] : [];
            return selectedArr.some((item) => {
                if (item == null || typeof item !== 'object' || !('id' in (item as object))) return false;
                return String(itemVal) === String((item as { id: unknown }).id);
            });
        });
        result.options = filtered;
        result.selectItems = selectItem;
        return result;
    }

    setDataSource(source: Record<string, unknown>[]): void {
        this.seachBox.setDataSource(source);
    }

    getDataSource(): Record<string, unknown>[] {
        return this.seachBox.getDataSource();
    }
}

export const common_ui_search_search_engine = {
    SearchBox,
    SearchPub,
    SearchResult,
} as const;
