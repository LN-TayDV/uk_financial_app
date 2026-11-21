import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {handleFixedBodyWheel, handleFreeBodyWheel} from '../composables/useTGridVertWheel';
import {createScrollPane, setupMinimalDom} from './dom-minimal';

describe('useTGridVertWheel DOM', () => {
    it('handleFreeBodyWheel  — scrollTop advance', () => {
        setupMinimalDom();
        const free = createScrollPane({scrollTop: 100, scrollHeight: 500, clientHeight: 200});
        let ended = false;
        handleFreeBodyWheel({
            deltaY: 120, preventDefault() {
            }, stopPropagation() {
            }
        } as unknown as WheelEvent, free as unknown as HTMLElement, () => {
            ended = true;
        });
        assert.equal(free.scrollTop, 150);
        assert.equal(ended, true);
    });

    it('handleFixedBodyWheel  — free forward to', () => {
        setupMinimalDom();
        const free = createScrollPane({scrollTop: 0, scrollHeight: 500, clientHeight: 200});
        handleFixedBodyWheel({
            deltaY: -60, preventDefault() {
            }, stopPropagation() {
            }
        } as unknown as WheelEvent, free as unknown as HTMLElement);
        assert.equal(free.scrollTop, 0);
        handleFixedBodyWheel({
            deltaY: 80, preventDefault() {
            }, stopPropagation() {
            }
        } as unknown as WheelEvent, free as unknown as HTMLElement);
        assert.equal(free.scrollTop, 50);
    });

    it(' contents-area delegate scroll to', () => {
        setupMinimalDom();
        // scrollTop  Elegacy bottom detect: scrollHeight - top + gutter ≁EclientHeight
        const scrollTop = 500 - 200 + 17;
        const free = createScrollPane({
            scrollTop,
            scrollHeight: 500,
            clientHeight: 200,
        });
        const contents = document.getElementById('contents-area') as any;
        assert.ok(contents);
        contents.scrollTop = 0;
        handleFreeBodyWheel({
            deltaY: 100, preventDefault() {
            }, stopPropagation() {
            }
        } as unknown as WheelEvent, free as unknown as HTMLElement);
        assert.equal(contents.scrollTop, 50);
        assert.equal(free.scrollTop, scrollTop + 50);
    });
});
