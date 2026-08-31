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
    'apar/001/a': {
        screenId: 'APAR001_A',
        loadBean: () => import('@view/apar/001/a/apar001.a.vm.ts'),
        loadView: () => import('@view/apar/001/a/index.vue'),
    },
    'apar/002/a': {
        screenId: 'APAR002_A',
        loadBean: () => import('@view/apar/002/a/apar002.a.vm.ts'),
        loadView: () => import('@view/apar/002/a/index.vue'),
    },
    'apar/003/a': {
        screenId: 'APAR003_A',
        loadBean: () => import('@view/apar/003/a/apar003.a.vm.ts'),
        loadView: () => import('@view/apar/003/a/index.vue'),
    },
    'apar/101/a': {
        screenId: 'APAR101_A',
        loadBean: () => import('@view/apar/101/a/apar101.a.vm.ts'),
        loadView: () => import('@view/apar/101/a/index.vue'),
    },
    'cbm/000/a': {
        screenId: 'CBM000_A',
        loadBean: () => import('@view/cbm/000/a/cbm000.a.vm.ts'),
        loadView: () => import('@view/cbm/000/a/index.vue'),
    },
    'cbm/001/a': {
        screenId: 'CBM001_A',
        loadBean: () => import('@view/cbm/001/a/cbm001.a.vm.ts'),
        loadView: () => import('@view/cbm/001/a/index.vue'),
    },
    'cbm/101/a': {
        screenId: 'CBM101_A',
        loadBean: () => import('@view/cbm/101/a/cbm101.a.vm.ts'),
        loadView: () => import('@view/cbm/101/a/index.vue'),
    },
    'cf/001/a': {
        screenId: 'CF001_A',
        loadBean: () => import('@view/cf/001/a/cf001.a.vm.ts'),
        loadView: () => import('@view/cf/001/a/index.vue'),
    },
    'cf/002/a': {
        screenId: 'CF002_A',
        loadBean: () => import('@view/cf/002/a/cf002.a.vm.ts'),
        loadView: () => import('@view/cf/002/a/index.vue'),
    },
    'cf/003/a': {
        screenId: 'CF003_A',
        loadBean: () => import('@view/cf/003/a/cf003.a.vm.ts'),
        loadView: () => import('@view/cf/003/a/index.vue'),
    },
    'cf/004/a': {
        screenId: 'CF004_A',
        loadBean: () => import('@view/cf/004/a/cf004.a.vm.ts'),
        loadView: () => import('@view/cf/004/a/index.vue'),
    },
    'cf/101/a': {
        screenId: 'CF101_A',
        loadBean: () => import('@view/cf/101/a/cf101.a.vm.ts'),
        loadView: () => import('@view/cf/101/a/index.vue'),
    },
    'cf/102/a': {
        screenId: 'CF102_A',
        loadBean: () => import('@view/cf/102/a/cf102.a.vm.ts'),
        loadView: () => import('@view/cf/102/a/index.vue'),
    },
    'cf/103/a': {
        screenId: 'CF103_A',
        loadBean: () => import('@view/cf/103/a/cf103.a.vm.ts'),
        loadView: () => import('@view/cf/103/a/index.vue'),
    },
    'cfo/001/a': {
        screenId: 'CFO001_A',
        loadBean: () => import('@view/cfo/001/a/cfo001.a.vm.ts'),
        loadView: () => import('@view/cfo/001/a/index.vue'),
    },
    'cfo/002/a': {
        screenId: 'CFO002_A',
        loadBean: () => import('@view/cfo/002/a/cfo002.a.vm.ts'),
        loadView: () => import('@view/cfo/002/a/index.vue'),
    },
    'cfo/003/a': {
        screenId: 'CFO003_A',
        loadBean: () => import('@view/cfo/003/a/cfo003.a.vm.ts'),
        loadView: () => import('@view/cfo/003/a/index.vue'),
    },
    'cfo/004/a': {
        screenId: 'CFO004_A',
        loadBean: () => import('@view/cfo/004/a/cfo004.a.vm.ts'),
        loadView: () => import('@view/cfo/004/a/index.vue'),
    },
    'cfo/005/a': {
        screenId: 'CFO005_A',
        loadBean: () => import('@view/cfo/005/a/cfo005.a.vm.ts'),
        loadView: () => import('@view/cfo/005/a/index.vue'),
    },
    'cfo/006/a': {
        screenId: 'CFO006_A',
        loadBean: () => import('@view/cfo/006/a/cfo006.a.vm.ts'),
        loadView: () => import('@view/cfo/006/a/index.vue'),
    },
    'cfo/007/a': {
        screenId: 'CFO007_A',
        loadBean: () => import('@view/cfo/007/a/cfo007.a.vm.ts'),
        loadView: () => import('@view/cfo/007/a/index.vue'),
    },
    'cfo/008/a': {
        screenId: 'CFO008_A',
        loadBean: () => import('@view/cfo/008/a/cfo008.a.vm.ts'),
        loadView: () => import('@view/cfo/008/a/index.vue'),
    },
    'cfo/009/a': {
        screenId: 'CFO009_A',
        loadBean: () => import('@view/cfo/009/a/cfo009.a.vm.ts'),
        loadView: () => import('@view/cfo/009/a/index.vue'),
    },
    'cfo/010/a': {
        screenId: 'CFO010_A',
        loadBean: () => import('@view/cfo/010/a/cfo010.a.vm.ts'),
        loadView: () => import('@view/cfo/010/a/index.vue'),
    },
    'cfo/011/a': {
        screenId: 'CFO011_A',
        loadBean: () => import('@view/cfo/011/a/cfo011.a.vm.ts'),
        loadView: () => import('@view/cfo/011/a/index.vue'),
    },
    'cfo/101/a': {
        screenId: 'CFO101_A',
        loadBean: () => import('@view/cfo/101/a/cfo101.a.vm.ts'),
        loadView: () => import('@view/cfo/101/a/index.vue'),
    },
    'cfo/102/a': {
        screenId: 'CFO102_A',
        loadBean: () => import('@view/cfo/102/a/cfo102.a.vm.ts'),
        loadView: () => import('@view/cfo/102/a/index.vue'),
    },
    'cfo/103/a': {
        screenId: 'CFO103_A',
        loadBean: () => import('@view/cfo/103/a/cfo103.a.vm.ts'),
        loadView: () => import('@view/cfo/103/a/index.vue'),
    },
    'cfo/104/a': {
        screenId: 'CFO104_A',
        loadBean: () => import('@view/cfo/104/a/cfo104.a.vm.ts'),
        loadView: () => import('@view/cfo/104/a/index.vue'),
    },
    'data/001/a': {
        screenId: 'DATA001_A',
        loadBean: () => import('@view/data/001/a/data001.a.vm.ts'),
        loadView: () => import('@view/data/001/a/index.vue'),
    },
    'data/002/a': {
        screenId: 'DATA002_A',
        loadBean: () => import('@view/data/002/a/data002.a.vm.ts'),
        loadView: () => import('@view/data/002/a/index.vue'),
    },
    'data/002/b': {
        screenId: 'DATA002_B',
        loadBean: () => import('@view/data/002/b/data002.b.vm.ts'),
        loadView: () => import('@view/data/002/b/index.vue'),
    },
    'data/003/a': {
        screenId: 'DATA003_A',
        loadBean: () => import('@view/data/003/a/data003.a.vm.ts'),
        loadView: () => import('@view/data/003/a/index.vue'),
    },
    'data/003/b': {
        screenId: 'DATA003_B',
        loadBean: () => import('@view/data/003/b/data003.b.vm.ts'),
        loadView: () => import('@view/data/003/b/index.vue'),
    },
    'data/004/a': {
        screenId: 'DATA004_A',
        loadBean: () => import('@view/data/004/a/data004.a.vm.ts'),
        loadView: () => import('@view/data/004/a/index.vue'),
    },
    'data/004/b': {
        screenId: 'DATA004_B',
        loadBean: () => import('@view/data/004/b/data004.b.vm.ts'),
        loadView: () => import('@view/data/004/b/index.vue'),
    },
    'data/005/a': {
        screenId: 'DATA005_A',
        loadBean: () => import('@view/data/005/a/data005.a.vm.ts'),
        loadView: () => import('@view/data/005/a/index.vue'),
    },
    'data/006/a': {
        screenId: 'DATA006_A',
        loadBean: () => import('@view/data/006/a/data006.a.vm.ts'),
        loadView: () => import('@view/data/006/a/index.vue'),
    },
    'data/006/b': {
        screenId: 'DATA006_B',
        loadBean: () => import('@view/data/006/b/data006.b.vm.ts'),
        loadView: () => import('@view/data/006/b/index.vue'),
    },
    'data/101/a': {
        screenId: 'DATA101_A',
        loadBean: () => import('@view/data/101/a/data101.a.vm.ts'),
        loadView: () => import('@view/data/101/a/index.vue'),
    },
    'data/102/a': {
        screenId: 'DATA102_A',
        loadBean: () => import('@view/data/102/a/data102.a.vm.ts'),
        loadView: () => import('@view/data/102/a/index.vue'),
    },
    'data/103/a': {
        screenId: 'DATA103_A',
        loadBean: () => import('@view/data/103/a/data103.a.vm.ts'),
        loadView: () => import('@view/data/103/a/index.vue'),
    },
    'demo/001/a': {
        screenId: 'DEMO001_A',
        loadBean: () => import('@view/demo/001/a/demo001.a.vm.ts'),
        loadView: () => import('@view/demo/001/a/index.vue'),
    },
    'demo/001/b': {
        screenId: 'DEMO001_B',
        loadBean: () => import('@view/demo/001/b/demo001.b.vm.ts'),
        loadView: () => import('@view/demo/001/b/index.vue'),
    },
    'demo/001/c': {
        screenId: 'DEMO001_C',
        loadBean: () => import('@view/demo/001/c/demo001.c.vm.ts'),
        loadView: () => import('@view/demo/001/c/index.vue'),
    },
    'demo/001/d': {
        screenId: 'DEMO001_D',
        loadBean: () => import('@view/demo/001/d/demo001.d.vm.ts'),
        loadView: () => import('@view/demo/001/d/index.vue'),
    },
    'demo/001/e': {
        screenId: 'DEMO001_E',
        loadBean: () => import('@view/demo/001/e/demo001.e.vm.ts'),
        loadView: () => import('@view/demo/001/e/index.vue'),
    },
    'demo/001/f': {
        screenId: 'DEMO001_F',
        loadBean: () => import('@view/demo/001/f/demo001.f.vm.ts'),
        loadView: () => import('@view/demo/001/f/index.vue'),
    },
    'demo/001/g': {
        screenId: 'DEMO001_G',
        loadBean: () => import('@view/demo/001/g/demo001.g.vm.ts'),
        loadView: () => import('@view/demo/001/g/index.vue'),
    },
    'demo/001/h': {
        screenId: 'DEMO001_H',
        loadBean: () => import('@view/demo/001/h/demo001.h.vm.ts'),
        loadView: () => import('@view/demo/001/h/index.vue'),
    },
    'demo/001/i': {
        screenId: 'DEMO001_I',
        loadBean: () => import('@view/demo/001/i/demo001.i.vm.ts'),
        loadView: () => import('@view/demo/001/i/index.vue'),
    },
    'demo/001/j': {
        screenId: 'DEMO001_J',
        loadBean: () => import('@view/demo/001/j/demo001.j.vm.ts'),
        loadView: () => import('@view/demo/001/j/index.vue'),
    },
    'demo/001/k': {
        screenId: 'DEMO001_K',
        loadBean: () => import('@view/demo/001/k/demo001.k.vm.ts'),
        loadView: () => import('@view/demo/001/k/index.vue'),
    },
    'demo/001/l': {
        screenId: 'DEMO001_L',
        loadBean: () => import('@view/demo/001/l/demo001.l.vm.ts'),
        loadView: () => import('@view/demo/001/l/index.vue'),
    },
    'demo/001/m': {
        screenId: 'DEMO001_M',
        loadBean: () => import('@view/demo/001/m/demo001.m.vm.ts'),
        loadView: () => import('@view/demo/001/m/index.vue'),
    },
    'demo/001/n': {
        screenId: 'DEMO001_N',
        loadBean: () => import('@view/demo/001/n/demo001.n.vm.ts'),
        loadView: () => import('@view/demo/001/n/index.vue'),
    },
    'demo/001/o': {
        screenId: 'DEMO001_O',
        loadBean: () => import('@view/demo/001/o/demo001.o.vm.ts'),
        loadView: () => import('@view/demo/001/o/index.vue'),
    },
    'ffr/001/a': {
        screenId: 'FFR001_A',
        loadBean: () => import('@view/ffr/001/a/ffr001.a.vm.ts'),
        loadView: () => import('@view/ffr/001/a/index.vue'),
    },
    'ffr/001/b': {
        screenId: 'FFR001_B',
        loadBean: () => import('@view/ffr/001/b/ffr001.b.vm.ts'),
        loadView: () => import('@view/ffr/001/b/index.vue'),
    },
    'ffr/003/a': {
        screenId: 'FFR003_A',
        loadBean: () => import('@view/ffr/003/a/ffr003.a.vm.ts'),
        loadView: () => import('@view/ffr/003/a/index.vue'),
    },
    'form/101/a': {
        screenId: 'FORM101_A',
        loadBean: () => import('@view/form/101/a/form101.a.vm.ts'),
        loadView: () => import('@view/form/101/a/index.vue'),
    },
    'fov/001/a': {
        screenId: 'FOV001_A',
        loadBean: () => import('@view/fov/001/a/fov001.a.vm.ts'),
        loadView: () => import('@view/fov/001/a/index.vue'),
    },
    'fov/001/b': {
        screenId: 'FOV001_B',
        loadBean: () => import('@view/fov/001/b/fov001.b.vm.ts'),
        loadView: () => import('@view/fov/001/b/index.vue'),
    },
    'frp/002/a': {
        screenId: 'FRP002_A',
        loadBean: () => import('@view/frp/002/a/frp002.a.vm.ts'),
        loadView: () => import('@view/frp/002/a/index.vue'),
    },
    'frp/002/b': {
        screenId: 'FRP002_B',
        loadBean: () => import('@view/frp/002/b/frp002.b.vm.ts'),
        loadView: () => import('@view/frp/002/b/index.vue'),
    },
    'frp/003/a': {
        screenId: 'FRP003_A',
        loadBean: () => import('@view/frp/003/a/frp003.a.vm.ts'),
        loadView: () => import('@view/frp/003/a/index.vue'),
    },
    'frp/003/b': {
        screenId: 'FRP003_B',
        loadBean: () => import('@view/frp/003/b/frp003.b.vm.ts'),
        loadView: () => import('@view/frp/003/b/index.vue'),
    },
    'frs/001/b': {
        screenId: 'FRS001_B',
        loadBean: () => import('@view/frs/001/b/frs001.b.vm.ts'),
        loadView: () => import('@view/frs/001/b/index.vue'),
    },
    'frs/001/c': {
        screenId: 'FRS001_C',
        loadBean: () => import('@view/frs/001/c/frs001.c.vm.ts'),
        loadView: () => import('@view/frs/001/c/index.vue'),
    },
    'frs/004/b': {
        screenId: 'FRS004_B',
        loadBean: () => import('@view/frs/004/b/frs004.b.vm.ts'),
        loadView: () => import('@view/frs/004/b/index.vue'),
    },
    'fse/002/b': {
        screenId: 'FSE002_B',
        loadBean: () => import('@view/fse/002/b/fse002.b.vm.ts'),
        loadView: () => import('@view/fse/002/b/index.vue'),
    },
    'fst/001/b': {
        screenId: 'FST001_B',
        loadBean: () => import('@view/fst/001/b/fst001.b.vm.ts'),
        loadView: () => import('@view/fst/001/b/index.vue'),
    },
    'fst/002/b': {
        screenId: 'FST002_B',
        loadBean: () => import('@view/fst/002/b/fst002.b.vm.ts'),
        loadView: () => import('@view/fst/002/b/index.vue'),
    },
    'fst/002/c': {
        screenId: 'FST002_C',
        loadBean: () => import('@view/fst/002/c/fst002.c.vm.ts'),
        loadView: () => import('@view/fst/002/c/index.vue'),
    },
    'func/001/a': {
        screenId: 'FUNC001_A',
        loadBean: () => import('@view/func/001/a/func001.a.vm.ts'),
        loadView: () => import('@view/func/001/a/index.vue'),
    },
    'gov/001/a': {
        screenId: 'GOV001_A',
        loadBean: () => import('@view/gov/001/a/gov001.a.vm.ts'),
        loadView: () => import('@view/gov/001/a/index.vue'),
    },
    'hbm/001/a': {
        screenId: 'HBM001_A',
        loadBean: () => import('@view/hbm/001/a/hbm001.a.vm.ts'),
        loadView: () => import('@view/hbm/001/a/index.vue'),
    },
    'home/001/a': {
        screenId: 'HOME001_A',
        loadBean: () => import('@view/home/001/a/home001.a.vm.ts'),
        loadView: () => import('@view/home/001/a/index.vue'),
    },
    'siif/001/a': {
        screenId: 'SIIF001_A',
        loadBean: () => import('@view/siif/001/a/siif001.a.vm.ts'),
        loadView: () => import('@view/siif/001/a/index.vue'),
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
