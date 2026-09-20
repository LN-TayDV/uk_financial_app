import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {defineComponent, nextTick} from 'vue';

import {clearScreenMainLifecycleRegistry, getScreenMainLifecycle} from '../src/mvvm/lifecycle/screen-lifecycle-registry';
import {getInitCommonCallCount, resetCommonInit} from './mocks/init-common.mock';
import {constraintLoadLog, resetConstraintLoadLog} from './mocks/vue-web.mock';
import {mountScreen, unmountScreen, isScreenMounted} from '../src/mvvm/shell/mount-screen';

function setupDom(): void {
    const g: any = globalThis;
    if (!g.document?.createElement) {
        const {Window} = require('happy-dom');
        const win: any = new Window();
        g.window = win;
        g.document = win.document;
        g.HTMLElement = win.HTMLElement;
        g.Node = win.Node;
        g.SVGElement = win.SVGElement;
        g.CustomEvent = win.CustomEvent;
        g.getComputedStyle = win.getComputedStyle.bind(win);
        g.requestAnimationFrame = (cb: any) => {
            cb(0);
            return 0;
        };
        win.requestAnimationFrame = g.requestAnimationFrame;
    }
    document.body.innerHTML = '<div id="app"></div>';
}

describe('mountScreen â€” lifecycle order', () => {
    beforeEach(() => {
        setupDom();
        resetCommonInit();
        resetConstraintLoadLog();
        clearScreenMainLifecycleRegistry();
        unmountScreen();
    });

    afterEach(() => {
        unmountScreen();
    });

    it('initCommon â†’ init hook â†’ mount sau DOM', async () => {
        const order: string[] = [];
        const Screen = defineComponent({name: 'TestScreen', template: '<div class="screen"/>'});

        await mountScreen(Screen, {
            layout: false,
            screenPath: 'demo/001/a',
            lifecycle: {
                init: async () => {
                    order.push('init');
                },
                mount: () => {
                    order.push('mount');
                },
                destroy: () => {
                    order.push('destroy');
                },
            },
        });

        assert.equal(getInitCommonCallCount(), 1);
        assert.deepEqual(order.slice(0, 1), ['init']);
        assert.ok(getScreenMainLifecycle('demo/001/a'));

        await nextTick();
        await nextTick();
        assert.ok(order.includes('mount'));
    });

    it('mount láº§n 2 â€” persistent shell (cÃ¹ng App instance)', async () => {
        const Screen = defineComponent({name: 'S', template: '<span/>'});
        const lifecycle = {
            init: async () => {},
            mount: () => {},
            destroy: () => {},
        };

        const app1: any = await mountScreen(Screen, {layout: false, lifecycle});
        const app2: any = await mountScreen(Screen, {layout: false, lifecycle});
        assert.equal(app1, app2);
        assert.ok(isScreenMounted());
    });

    it('constraintCodes â€” loadPrimitiveConstraints trÆ°á»›c init', async () => {
        const order: string[] = [];
        const Screen = defineComponent({name: 'CstScreen', template: '<div/>'});
        const fqcn = 'application.domain.primitive.RetirementAge';

        await mountScreen(Screen, {
            layout: false,
            constraintCodes: [fqcn],
            lifecycle: {
                init: async () => {
                    order.push('init');
                },
                mount: () => {},
                destroy: () => {},
            },
        });

        assert.deepEqual(constraintLoadLog, [[fqcn]]);
        assert.deepEqual(order, ['init']);
    });
});
