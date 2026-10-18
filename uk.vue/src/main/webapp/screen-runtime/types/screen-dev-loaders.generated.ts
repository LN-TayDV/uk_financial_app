/**
 * @generated uk-build — dev screen loaders (sync catalog). Không sửa tay.
 * Path SSOT: ROUTING_GRAPH[].path — keys ở đây khớp path, không có path array riêng.
 * SSOT codegen: build/codegen/generate-routing-graph.cjs
 */
// @ts-nocheck — import @view/* chỉ resolve bởi Vite dev (alias)

import type { Component } from 'vue';

export type ScreenDevViewModule = { default: Component };

export type ScreenDevLoaderEntry = {
    readonly screenId: string;
    readonly loadBean: () => Promise<unknown>;
    readonly loadView: () => Promise<ScreenDevViewModule>;
};

/** Dev — literal import(); Record keys = ROUTING_GRAPH[].path */
export const SCREEN_DEV_LOADERS: Readonly<Record<string, ScreenDevLoaderEntry>> = {
};
