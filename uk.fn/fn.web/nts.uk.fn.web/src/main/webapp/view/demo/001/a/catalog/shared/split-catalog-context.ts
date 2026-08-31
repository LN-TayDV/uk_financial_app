/**
 * 分割画面（demo/001/b〜o）向け — ComponentCatalogShell 用の最小コンテキスト
 */
import {ref} from 'vue';
import {findCatalogNavItemById} from './catalog-nav-config';
import {provideCatalogContext} from './use-catalog-context';

/** ナビ item id から catalog コンテキストを provide（setupView で 1 回） */
export function provideSplitCatalogContext(navItemId: string): void {
    const item = findCatalogNavItemById(navItemId) ?? null;
    provideCatalogContext({
        activeNavItem: ref(item),
        activePageId: ref(item?.pageId ?? ''),
    });
}
