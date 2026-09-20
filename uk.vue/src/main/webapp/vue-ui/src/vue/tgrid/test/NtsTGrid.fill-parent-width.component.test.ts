import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {mount, type VueWrapper} from '@vue/test-utils';
import {nextTick} from 'vue';

import {installNtsUkResourceMock, resetViewContext} from '../../../test/test-harness';
import {createTGridOptions} from '../index';
import NtsTGrid from '../NtsTGrid.vue';
import {readColgroupPixelWidths} from '../tgrid-table-metrics';
import {resetHappyDomBody} from './happy-dom-env';

/** DATA-001 "Báº£ng 10 quÃ½" â€” 4 cá»™t háº¹p trong ná»­a split rá»™ng */
const historyColumns = [
    {key: 'periodId', headerText: 'Ká»³', width: 100},
    {key: 'bctc', headerText: 'BCTC', width: 90},
    {key: 'arAp', headerText: 'AR/AP', width: 90},
    {key: 'pack', headerText: '% pack', width: 110},
];

const historyRows = [
    {periodId: '2024Q1', bctc: 'Äá»§', arAp: 'Äá»§', pack: '100%'},
    {periodId: '2024Q2', bctc: 'Äá»§', arAp: 'Äá»§', pack: '100%'},
    {periodId: '2024Q3', bctc: 'Trá»‘ng', arAp: 'Trá»‘ng', pack: 'Thiáº¿u ká»³'},
];

const PANE_WIDTH = 650;
const BASE_TOTAL = 390;

async function flushDom(): Promise<void> {
    await nextTick();
    await new Promise<void>((r) => setTimeout(r, 0));
    await nextTick();
}

/**
 * happy-dom khÃ´ng layout nÃªn `clientWidth` luÃ´n 0, mÃ  `fillParent` Ä‘o chÃ­nh tháº» cha
 * (test-utils cÃ²n chÃ¨n 1 div trung gian). Stub: khá»‘i láº¥y sá»‘ Ä‘o cá»§a tá»• tiÃªn gáº§n nháº¥t
 * cÃ³ inline size â€” Ä‘Ãºng hÃ nh vi block element trong trÃ¬nh duyá»‡t.
 */
function pxFromStyleChain(el: HTMLElement | null, prop: 'width' | 'height'): number {
    for (let node = el; node; node = node.parentElement) {
        const px = parseFloat(node.style?.[prop] ?? '');
        if (!Number.isNaN(px)) return px;
    }
    return 0;
}

const clientSizeStub = (() => {
    const proto = HTMLElement.prototype;
    const saved = {
        width: Object.getOwnPropertyDescriptor(proto, 'clientWidth'),
        height: Object.getOwnPropertyDescriptor(proto, 'clientHeight'),
    };
    return {
        install() {
            Object.defineProperty(proto, 'clientWidth', {
                configurable: true,
                get(this: HTMLElement) {
                    return pxFromStyleChain(this, 'width');
                },
            });
            Object.defineProperty(proto, 'clientHeight', {
                configurable: true,
                get(this: HTMLElement) {
                    return pxFromStyleChain(this, 'height');
                },
            });
        },
        restore() {
            if (saved.width) Object.defineProperty(proto, 'clientWidth', saved.width);
            if (saved.height) Object.defineProperty(proto, 'clientHeight', saved.height);
        },
    };
})();

function paneHost(): HTMLElement {
    const host = document.createElement('div');
    host.style.width = `${PANE_WIDTH}px`;
    host.style.height = '400px';
    document.body.appendChild(host);
    return host;
}

function freeBodyTable(): HTMLTableElement {
    const table = document.querySelector('.nts-tgrid .mgrid-free:not(.mgrid-header) table');
    assert.ok(table, 'missing free body table');
    return table as HTMLTableElement;
}

describe('NtsTGrid fillParent width (DOM)', () => {
    let wrapper: VueWrapper | null = null;

    beforeEach(() => {
        document.documentElement.classList.add('uk-vue-app');
        resetHappyDomBody();
        installNtsUkResourceMock();
        resetViewContext();
        clientSizeStub.install();
    });

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
        clientSizeStub.restore();
        resetHappyDomBody();
    });

    it('R-table-07 â€” stretch: fill (opt-in) giÃ£n cá»™t cho Ä‘áº§y pane', async () => {
        wrapper = mount(NtsTGrid, {
            attachTo: paneHost(),
            props: {
                options: createTGridOptions({
                    primaryKey: 'periodId',
                    gridId: 'dom-fill-width-test',
                    fillParent: true,
                    stretch: 'fill',
                    minRows: 3,
                    maxRows: 8,
                    columns: historyColumns,
                    dataSource: [...historyRows],
                }),
            },
        });

        await flushDom();
        await flushDom();

        const total = readColgroupPixelWidths(freeBodyTable()).reduce((a, b) => a + b, 0);
        assert.ok(total > BASE_TOTAL, `cá»™t pháº£i ná»Ÿ khá»i ${BASE_TOTAL}px, Ä‘o Ä‘Æ°á»£c ${total}px`);
        assert.ok(PANE_WIDTH - total <= 2, `báº£ng pháº£i láº¥p Ä‘áº§y pane ${PANE_WIDTH}px, Ä‘o Ä‘Æ°á»£c ${total}px`);
    });

    it('máº·c Ä‘á»‹nh (content) â€” cá»™t giá»¯ bá» ngang khai bÃ¡o, khÃ´ng kÃ©o háº¿t pane', async () => {
        wrapper = mount(NtsTGrid, {
            attachTo: paneHost(),
            props: {
                options: createTGridOptions({
                    primaryKey: 'periodId',
                    gridId: 'dom-fill-width-content-test',
                    fillParent: true,
                    minRows: 3,
                    maxRows: 8,
                    columns: historyColumns,
                    dataSource: [...historyRows],
                }),
            },
        });

        await flushDom();
        await flushDom();

        const total = readColgroupPixelWidths(freeBodyTable()).reduce((a, b) => a + b, 0);
        assert.equal(total, BASE_TOTAL);
    });
});
