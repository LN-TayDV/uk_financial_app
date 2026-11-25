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
    'acc/005/a': {
        screenId: 'ACC005_A',
        loadBean: () => import('@view/acc/005/a/acc005.a.vm.ts'),
        loadView: () => import('@view/acc/005/a/index.vue'),
    },
    'anl/001/a': {
        screenId: 'ANL001_A',
        loadBean: () => import('@view/anl/001/a/anl001.a.vm.ts'),
        loadView: () => import('@view/anl/001/a/index.vue'),
    },
    'apa/001/a': {
        screenId: 'APA001_A',
        loadBean: () => import('@view/apa/001/a/apa001.a.vm.ts'),
        loadView: () => import('@view/apa/001/a/index.vue'),
    },
    'auth/001/a': {
        screenId: 'AUTH001_A',
        loadBean: () => import('@view/auth/001/a/auth001.a.vm.ts'),
        loadView: () => import('@view/auth/001/a/index.vue'),
    },
    'cas/102/a': {
        screenId: 'CAS102_A',
        loadBean: () => import('@view/cas/102/a/cas102.a.vm.ts'),
        loadView: () => import('@view/cas/102/a/index.vue'),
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
    'frm/001/a': {
        screenId: 'FRM001_A',
        loadBean: () => import('@view/frm/001/a/frm001.a.vm.ts'),
        loadView: () => import('@view/frm/001/a/index.vue'),
    },
    'frm/002/a': {
        screenId: 'FRM002_A',
        loadBean: () => import('@view/frm/002/a/frm002.a.vm.ts'),
        loadView: () => import('@view/frm/002/a/index.vue'),
    },
    'frm/101/a': {
        screenId: 'FRM101_A',
        loadBean: () => import('@view/frm/101/a/frm101.a.vm.ts'),
        loadView: () => import('@view/frm/101/a/index.vue'),
    },
    'frm/102/a': {
        screenId: 'FRM102_A',
        loadBean: () => import('@view/frm/102/a/frm102.a.vm.ts'),
        loadView: () => import('@view/frm/102/a/index.vue'),
    },
    'gov/001/a': {
        screenId: 'GOV001_A',
        loadBean: () => import('@view/gov/001/a/gov001.a.vm.ts'),
        loadView: () => import('@view/gov/001/a/index.vue'),
    },
    'gov/002/a': {
        screenId: 'GOV002_A',
        loadBean: () => import('@view/gov/002/a/gov002.a.vm.ts'),
        loadView: () => import('@view/gov/002/a/index.vue'),
    },
    'hom/001/a': {
        screenId: 'HOM001_A',
        loadBean: () => import('@view/hom/001/a/hom001.a.vm.ts'),
        loadView: () => import('@view/hom/001/a/index.vue'),
    },
    'ord/001/a': {
        screenId: 'ORD001_A',
        loadBean: () => import('@view/ord/001/a/ord001.a.vm.ts'),
        loadView: () => import('@view/ord/001/a/index.vue'),
    },
    'ord/002/a': {
        screenId: 'ORD002_A',
        loadBean: () => import('@view/ord/002/a/ord002.a.vm.ts'),
        loadView: () => import('@view/ord/002/a/index.vue'),
    },
    'pfl/001/a': {
        screenId: 'PFL001_A',
        loadBean: () => import('@view/pfl/001/a/pfl001.a.vm.ts'),
        loadView: () => import('@view/pfl/001/a/index.vue'),
    },
    'sec/001/a': {
        screenId: 'SEC001_A',
        loadBean: () => import('@view/sec/001/a/sec001.a.vm.ts'),
        loadView: () => import('@view/sec/001/a/index.vue'),
    },
    'sec/002/a': {
        screenId: 'SEC002_A',
        loadBean: () => import('@view/sec/002/a/sec002.a.vm.ts'),
        loadView: () => import('@view/sec/002/a/index.vue'),
    },
    'sec/003/a': {
        screenId: 'SEC003_A',
        loadBean: () => import('@view/sec/003/a/sec003.a.vm.ts'),
        loadView: () => import('@view/sec/003/a/index.vue'),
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
    'tax/001/a': {
        screenId: 'TAX001_A',
        loadBean: () => import('@view/tax/001/a/tax001.a.vm.ts'),
        loadView: () => import('@view/tax/001/a/index.vue'),
    },
    'tax/002/a': {
        screenId: 'TAX002_A',
        loadBean: () => import('@view/tax/002/a/tax002.a.vm.ts'),
        loadView: () => import('@view/tax/002/a/index.vue'),
    },
    'tsx/001/a': {
        screenId: 'TSX001_A',
        loadBean: () => import('@view/tsx/001/a/tsx001.a.vm.ts'),
        loadView: () => import('@view/tsx/001/a/index.vue'),
    },
    'tsx/001/b': {
        screenId: 'TSX001_B',
        loadBean: () => import('@view/tsx/001/b/tsx001.b.vm.ts'),
        loadView: () => import('@view/tsx/001/b/index.vue'),
    },
    'tsx/001/c': {
        screenId: 'TSX001_C',
        loadBean: () => import('@view/tsx/001/c/tsx001.c.vm.ts'),
        loadView: () => import('@view/tsx/001/c/index.vue'),
    },
    'tsx/002/a': {
        screenId: 'TSX002_A',
        loadBean: () => import('@view/tsx/002/a/tsx002.a.vm.ts'),
        loadView: () => import('@view/tsx/002/a/index.vue'),
    },
    'tsx/002/b': {
        screenId: 'TSX002_B',
        loadBean: () => import('@view/tsx/002/b/tsx002.b.vm.ts'),
        loadView: () => import('@view/tsx/002/b/index.vue'),
    },
    'tsx/003/a': {
        screenId: 'TSX003_A',
        loadBean: () => import('@view/tsx/003/a/tsx003.a.vm.ts'),
        loadView: () => import('@view/tsx/003/a/index.vue'),
    },
    'tsx/101/a': {
        screenId: 'TSX101_A',
        loadBean: () => import('@view/tsx/101/a/tsx101.a.vm.ts'),
        loadView: () => import('@view/tsx/101/a/index.vue'),
    },
    'tsx/102/a': {
        screenId: 'TSX102_A',
        loadBean: () => import('@view/tsx/102/a/tsx102.a.vm.ts'),
        loadView: () => import('@view/tsx/102/a/index.vue'),
    },
    'uid/002/a': {
        screenId: 'UID002_A',
        loadBean: () => import('@view/uid/002/a/uid002.a.vm.ts'),
        loadView: () => import('@view/uid/002/a/index.vue'),
    },
};
