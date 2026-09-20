/**
 * API Ã´ tÃ¬m kiáº¿m â€” port searchbox-jquery-ext (init, nextSearch, clearFilter)
 */
import type {Ref} from 'vue';
import {viLocale} from '@/locale/vi';
import {showLegacyDialogAlert} from '@/vue/dialog/notice-dialog-fallback';
import {SearchPub} from './search-engine';
import {resolveSearchTarget, type SearchTargetMode} from './search-target-registry';

export interface SearchBoxInitOptions {
    comId?: string;
    targetKey?: string;
    fields?: string[];
    items?: Record<string, unknown>[];
    childField?: string;
    searchMode?: 'filter' | 'highlight';
    mode?: SearchTargetMode | 'listbox' | 'filter' | 'search';
    ignoreCase?: boolean;
    target?: import('./search-target-registry').SearchTargetApi;
}

function isFilteredTarget(comId: string | undefined, target: { element: HTMLElement }): boolean {
    const host = comId ? document.getElementById(comId) : null;
    return host?.getAttribute('filtered') === 'true' || target.element.getAttribute('filtered') === 'true';
}

function setFilteredState(
    comId: string | undefined,
    target: { element: HTMLElement; setFiltered?: (filtered: boolean) => void },
    filtered: boolean,
): void {
    target.setFiltered?.(filtered);
    if (comId) {
        document.getElementById(comId)?.setAttribute('filtered', filtered ? 'true' : 'false');
    }
}

function triggerSearchFinishing(
    target: { element: HTMLElement },
    detail: { selected: unknown[]; searchMode?: string; options: Record<string, unknown>[] },
): void {
    target.element.dispatchEvent(new CustomEvent('searchfinishing', {detail}));
}

function triggerSelectionEvents(target: { element: HTMLElement }): void {
    target.element.dispatchEvent(new CustomEvent('selectionchanged'));
    queueMicrotask(() => {
        target.element.dispatchEvent(new CustomEvent('selectChange'));
    });
}

export function createSearchBoxController(
    textRef: Ref<string>,
    enabledRef: Ref<boolean>,
    init: SearchBoxInitOptions,
) {
    let searchPub: SearchPub | null = null;
    let searchKey: string | null = null;

    function rebuildSearchPub(options: SearchBoxInitOptions): void {
        if (!options.targetKey || !options.fields?.length) return;
        searchPub = new SearchPub(
            options.targetKey,
            options.searchMode ?? 'highlight',
            options.items ?? [],
            options.fields,
            options.childField,
        );
    }

    rebuildSearchPub(init);

    function normalizeMode(mode?: string): SearchTargetMode {
        if (mode === 'listbox') return 'igGrid';
        if (mode === 'igTree' || mode === 'igTreeDrag') return mode;
        return 'igGrid';
    }

    function resolveTarget(options: SearchBoxInitOptions) {
        if (options.target) return options.target;
        if (options.comId) return resolveSearchTarget(options.comId);
        return null;
    }

    function mapSelectedIds(result: { selectItems: Record<string, unknown>[] }, primaryKey: string): unknown[] {
        return result.selectItems.map((row) => row[primaryKey]);
    }

    /** KO update â€” merge item má»›i vÃ o nguá»“n khi Ä‘ang lá»c */
    function syncItemsUpdate(options: SearchBoxInitOptions): void {
        if (!options.targetKey || !options.fields?.length) return;
        if (!searchPub) rebuildSearchPub(options);

        const target = resolveTarget(options);
        const arr = options.items ?? [];
        const primaryKey = options.targetKey;

        if (target && isFilteredTarget(options.comId, target)) {
            const checkEvent = new CustomEvent('checknewitem', {cancelable: true});
            const allowed = target.element.dispatchEvent(checkEvent);
            if (allowed) {
                const currentSource = searchPub!.getDataSource();
                const newItems = arr.filter(
                    (item) =>
                        !currentSource.some((ci) => ci[primaryKey] === item[primaryKey]),
                );
                if (newItems.length && target.getDataSource && target.setDataSource) {
                    const gridSources = [...target.getDataSource()];
                    newItems.forEach((item) => gridSources.push(item));
                    target.setDataSource(gridSources);
                }
            }
        }

        searchPub!.setDataSource(arr);
    }

    function runSearch(searchKeyInput: string, options: SearchBoxInitOptions): boolean {
        const target = resolveTarget(options);
        if (!target || !searchPub || !options.targetKey) return true;

        const selectedItems = target.getSelected();
        const result = searchPub.search(searchKeyInput, selectedItems, options.ignoreCase);

        if (!result.options.length) {
            const mes =
                (options.searchMode ?? 'highlight') === 'highlight'
                    ? nts.uk.resource.getMessage('MsgB_25')
                    : ((nts.uk.ui as { toBeResource?: { targetNotFound?: string } })?.toBeResource
                        ?.targetNotFound ?? viLocale.search.targetNotFound);
            showLegacyDialogAlert(mes);
            return false;
        }

        const ids = mapSelectedIds(result, options.targetKey);
        const mode = normalizeMode(options.mode);

        triggerSearchFinishing(target, {
            selected: ids,
            searchMode: options.searchMode,
            options: result.options,
        });

        if (mode === 'igGrid') {
            target.setSelected(ids);
            if (options.searchMode === 'filter') {
                target.setDataSource?.([...result.options]);
                setFilteredState(options.comId, target, true);
            }
            triggerSelectionEvents(target);
        } else if (mode === 'igTree') {
            target.setSelected(ids);
            triggerSelectionEvents(target);
        } else if (mode === 'igTreeDrag') {
            target.setSelected(ids);
            triggerSelectionEvents(target);
        }

        searchKey = searchKeyInput;
        return true;
    }

    function nextSearch(options: SearchBoxInitOptions): boolean {
        const key = textRef.value ?? '';
        if (!key.length) {
            showLegacyDialogAlert(nts.uk.resource.getMessage('MsgB_24'));
            return false;
        }
        return runSearch(key, options);
    }

    function clearFilter(options: SearchBoxInitOptions): void {
        const target = resolveTarget(options);
        if (!target || !searchPub) return;
        textRef.value = '';
        searchKey = null;
        target.setDataSource?.(searchPub.getDataSource());
        setFilteredState(options.comId, target, false);
        triggerSelectionEvents(target);
    }

    function setDataSource(source: Record<string, unknown>[]): void {
        searchPub?.setDataSource(source);
    }

    function setEnable(enable: boolean): void {
        enabledRef.value = enable;
    }

    function ntsSearchBox(action: string, param?: unknown): unknown {
        switch (action) {
            case 'setDataSource':
                setDataSource(param as Record<string, unknown>[]);
                return undefined;
            case 'setEnable':
                setEnable(Boolean(param));
                return undefined;
            default:
                return undefined;
        }
    }

    return {
        nextSearch,
        clearFilter,
        setDataSource,
        setEnable,
        ntsSearchBox,
        getSearchKey: () => searchKey,
        reinit: (options: SearchBoxInitOptions) => syncItemsUpdate(options),
    };
}

export const common_ui_search_searchBoxApi = {
    createSearchBoxController,
} as const;
