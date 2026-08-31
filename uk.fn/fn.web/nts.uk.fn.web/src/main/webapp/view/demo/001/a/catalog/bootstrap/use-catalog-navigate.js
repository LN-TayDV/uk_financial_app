"use strict";
Object.defineProperty(exports, "__esModule", {value: true});
exports.useCatalogNavigate = exports.provideCatalogNavigate = void 0;
/**
 * Catalog ページ内クロスリンク遷移（misc → jquery-ext など）
 */
const vue_1 = require("vue");
const CATALOG_NAVIGATE_KEY = Symbol('catalogNavigate');

function provideCatalogNavigate(fn) {
    (0, vue_1.provide)(CATALOG_NAVIGATE_KEY, fn);
}

exports.provideCatalogNavigate = provideCatalogNavigate;

function useCatalogNavigate() {
    const fn = (0, vue_1.inject)(CATALOG_NAVIGATE_KEY);
    if (!fn) {
        return () => {
            /* noop — root 未 provide 時 */
        };
    }
    return fn;
}

exports.useCatalogNavigate = useCatalogNavigate;
