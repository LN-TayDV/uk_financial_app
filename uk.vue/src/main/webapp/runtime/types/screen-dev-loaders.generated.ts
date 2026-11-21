/**
 * @generated uk-build â€” dev screen loaders (sync catalog). KhÃ´ng sá»­a tay.
 * Path SSOT: ROUTING_GRAPH[].path â€” keys á»Ÿ Ä‘Ã¢y khá»›p path, khÃ´ng cÃ³ path array riÃªng.
 * SSOT codegen: build/codegen/generate-routing-graph.cjs
 */
// @ts-nocheck â€” import @view/* chá»‰ resolve bá»Ÿi Vite dev (alias)

import type { Component } from 'vue';

export type ScreenDevViewModule = { default: Component };

export type ScreenDevLoaderEntry = {
    readonly screenId: string;
    readonly loadBean: () => Promise<unknown>;
    readonly loadView: () => Promise<ScreenDevViewModule>;
};

/** Dev â€” literal import(); Record keys = ROUTING_GRAPH[].path */
export const SCREEN_DEV_LOADERS: Readonly<Record<string, ScreenDevLoaderEntry>> = {
    'acc/001/a': {
        screenId: 'ACC001_A',
        loadBean: () => import('@view/acc/001/a/acc001.a.vm.ts'),
        loadView: () => import('@view/acc/001/a/index.vue'),
    },
    'acc/002/a': {
        screenId: 'ACC002_A',
        loadBean: () => import('@view/acc/002/a/acc002.a.vm.ts'),
        loadView: () => import('@view/acc/002/a/index.vue'),
    },
    'acc/002/b': {
        screenId: 'ACC002_B',
        loadBean: () => import('@view/acc/002/b/acc002.b.vm.ts'),
        loadView: () => import('@view/acc/002/b/index.vue'),
    },
    'acc/002/c': {
        screenId: 'ACC002_C',
        loadBean: () => import('@view/acc/002/c/acc002.c.vm.ts'),
        loadView: () => import('@view/acc/002/c/index.vue'),
    },
    'acc/003/a': {
        screenId: 'ACC003_A',
        loadBean: () => import('@view/acc/003/a/acc003.a.vm.ts'),
        loadView: () => import('@view/acc/003/a/index.vue'),
    },
    'dat/001/a': {
        screenId: 'DAT001_A',
        loadBean: () => import('@view/dat/001/a/dat001.a.vm.ts'),
        loadView: () => import('@view/dat/001/a/index.vue'),
    },
    'dat/002/a': {
        screenId: 'DAT002_A',
        loadBean: () => import('@view/dat/002/a/dat002.a.vm.ts'),
        loadView: () => import('@view/dat/002/a/index.vue'),
    },
    'dat/003/a': {
        screenId: 'DAT003_A',
        loadBean: () => import('@view/dat/003/a/dat003.a.vm.ts'),
        loadView: () => import('@view/dat/003/a/index.vue'),
    },
    'dat/004/a': {
        screenId: 'DAT004_A',
        loadBean: () => import('@view/dat/004/a/dat004.a.vm.ts'),
        loadView: () => import('@view/dat/004/a/index.vue'),
    },
    'dat/005/a': {
        screenId: 'DAT005_A',
        loadBean: () => import('@view/dat/005/a/dat005.a.vm.ts'),
        loadView: () => import('@view/dat/005/a/index.vue'),
    },
    'dat/006/a': {
        screenId: 'DAT006_A',
        loadBean: () => import('@view/dat/006/a/dat006.a.vm.ts'),
        loadView: () => import('@view/dat/006/a/index.vue'),
    },
    'dat/007/a': {
        screenId: 'DAT007_A',
        loadBean: () => import('@view/dat/007/a/dat007.a.vm.ts'),
        loadView: () => import('@view/dat/007/a/index.vue'),
    },
    'dat/101/a': {
        screenId: 'DAT101_A',
        loadBean: () => import('@view/dat/101/a/dat101.a.vm.ts'),
        loadView: () => import('@view/dat/101/a/index.vue'),
    },
    'dat/102/a': {
        screenId: 'DAT102_A',
        loadBean: () => import('@view/dat/102/a/dat102.a.vm.ts'),
        loadView: () => import('@view/dat/102/a/index.vue'),
    },
    'dat/103/a': {
        screenId: 'DAT103_A',
        loadBean: () => import('@view/dat/103/a/dat103.a.vm.ts'),
        loadView: () => import('@view/dat/103/a/index.vue'),
    },
    'dat/104/a': {
        screenId: 'DAT104_A',
        loadBean: () => import('@view/dat/104/a/dat104.a.vm.ts'),
        loadView: () => import('@view/dat/104/a/index.vue'),
    },
    'dat/200/a': {
        screenId: 'DAT200_A',
        loadBean: () => import('@view/dat/200/a/dat200.a.vm.ts'),
        loadView: () => import('@view/dat/200/a/index.vue'),
    },
    'dat/201/a': {
        screenId: 'DAT201_A',
        loadBean: () => import('@view/dat/201/a/dat201.a.vm.ts'),
        loadView: () => import('@view/dat/201/a/index.vue'),
    },
    'dat/202/a': {
        screenId: 'DAT202_A',
        loadBean: () => import('@view/dat/202/a/dat202.a.vm.ts'),
        loadView: () => import('@view/dat/202/a/index.vue'),
    },
    'set/001/a': {
        screenId: 'SET001_A',
        loadBean: () => import('@view/set/001/a/set001.a.vm.ts'),
        loadView: () => import('@view/set/001/a/index.vue'),
    },
    'set/001/b': {
        screenId: 'SET001_B',
        loadBean: () => import('@view/set/001/b/set001.b.vm.ts'),
        loadView: () => import('@view/set/001/b/index.vue'),
    },
    'set/001/c': {
        screenId: 'SET001_C',
        loadBean: () => import('@view/set/001/c/set001.c.vm.ts'),
        loadView: () => import('@view/set/001/c/index.vue'),
    },
    'set/001/d': {
        screenId: 'SET001_D',
        loadBean: () => import('@view/set/001/d/set001.d.vm.ts'),
        loadView: () => import('@view/set/001/d/index.vue'),
    },
    'set/002/a': {
        screenId: 'SET002_A',
        loadBean: () => import('@view/set/002/a/set002.a.vm.ts'),
        loadView: () => import('@view/set/002/a/index.vue'),
    },
    'set/003/a': {
        screenId: 'SET003_A',
        loadBean: () => import('@view/set/003/a/set003.a.vm.ts'),
        loadView: () => import('@view/set/003/a/index.vue'),
    },
    'set/004/a': {
        screenId: 'SET004_A',
        loadBean: () => import('@view/set/004/a/set004.a.vm.ts'),
        loadView: () => import('@view/set/004/a/index.vue'),
    },
    'sys/101/a': {
        screenId: 'SYS101_A',
        loadBean: () => import('@view/sys/101/a/sys101.a.vm.ts'),
        loadView: () => import('@view/sys/101/a/index.vue'),
    },
    'sys/102/a': {
        screenId: 'SYS102_A',
        loadBean: () => import('@view/sys/102/a/sys102.a.vm.ts'),
        loadView: () => import('@view/sys/102/a/index.vue'),
    },
    'sys/103/a': {
        screenId: 'SYS103_A',
        loadBean: () => import('@view/sys/103/a/sys103.a.vm.ts'),
        loadView: () => import('@view/sys/103/a/index.vue'),
    },
    'sys/104/a': {
        screenId: 'SYS104_A',
        loadBean: () => import('@view/sys/104/a/sys104.a.vm.ts'),
        loadView: () => import('@view/sys/104/a/index.vue'),
    },
    'sys/105/a': {
        screenId: 'SYS105_A',
        loadBean: () => import('@view/sys/105/a/sys105.a.vm.ts'),
        loadView: () => import('@view/sys/105/a/index.vue'),
    },
    'sys/106/a': {
        screenId: 'SYS106_A',
        loadBean: () => import('@view/sys/106/a/sys106.a.vm.ts'),
        loadView: () => import('@view/sys/106/a/index.vue'),
    },
};
