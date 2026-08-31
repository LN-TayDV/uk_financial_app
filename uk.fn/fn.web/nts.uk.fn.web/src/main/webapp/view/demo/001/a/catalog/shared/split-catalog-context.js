"use strict";
Object.defineProperty(exports, "__esModule", {value: true});
exports.provideSplitCatalogContext = void 0;
/**
 * 分割画面（demo/001/b〜o）向け — ComponentCatalogShell 用の最小コンテキスト
 */
const vue_1 = require("vue");
const catalog_nav_config_1 = require("./catalog-nav-config");
const use_catalog_context_1 = require("./use-catalog-context");

/** ナビ item id から catalog コンテキストを provide（setupView で 1 回） */
function provideSplitCatalogContext(navItemId) {
    const item = (0, catalog_nav_config_1.findCatalogNavItemById)(navItemId) ?? null;
    (0, use_catalog_context_1.provideCatalogContext)({
        activeNavItem: (0, vue_1.ref)(item),
        activePageId: (0, vue_1.ref)(item?.pageId ?? ''),
    });
}

exports.provideSplitCatalogContext = provideSplitCatalogContext;
