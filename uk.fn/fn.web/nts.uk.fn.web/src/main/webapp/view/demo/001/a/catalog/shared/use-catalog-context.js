"use strict";
Object.defineProperty(exports, "__esModule", {value: true});
exports.useCatalogContext = exports.provideCatalogContext = void 0;
/**
 * Catalog SPA context — propagate active menu item to child pages
 */
const vue_1 = require("vue");
const CATALOG_CONTEXT_KEY = Symbol('catalogContext');

function provideCatalogContext(ctx) {
    (0, vue_1.provide)(CATALOG_CONTEXT_KEY, ctx);
}

exports.provideCatalogContext = provideCatalogContext;

function useCatalogContext() {
    const ctx = (0, vue_1.inject)(CATALOG_CONTEXT_KEY);
    if (!ctx) {
        throw new Error('useCatalogContext: provideCatalogContext() was not called');
    }
    return ctx;
}

exports.useCatalogContext = useCatalogContext;
