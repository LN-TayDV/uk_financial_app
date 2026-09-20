import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {patchDatepickerOpenOnUserFocusOnly} from '../datepicker-focus-show';

describe('patchDatepickerOpenOnUserFocusOnly', () => {
    let showCount = 0;
    let hideCount = 0;
    let focusHandler: ((e: { originalEvent?: FocusEvent }) => void) | null = null;

    const $input = {
        handlers: {} as Record<string, (e: any) => void>,
        off(event: string) {
            delete this.handlers[event];
            if (event === 'focus.datepicker') focusHandler = null;
        },
        on(event: string, fn: (e: any) => void) {
            this.handlers[event] = fn;
            if (event === 'focus.datepicker') focusHandler = fn;
        },
        datepicker(action: string) {
            if (action === 'show') showCount += 1;
            if (action === 'hide') hideCount += 1;
        },
        data() {
            return {};
        },
    };

    beforeEach(() => {
        showCount = 0;
        hideCount = 0;
        focusHandler = null;
        patchDatepickerOpenOnUserFocusOnly($input as any);
    });

    it('trusted focus â€Eshow picker', () => {
        focusHandler?.({originalEvent: {isTrusted: true} as FocusEvent});
        assert.equal(showCount, 1);
        assert.equal(hideCount, 0);
    });

    it('programmatic focus â€” khÃ´ng show', () => {
        focusHandler?.({originalEvent: {isTrusted: false} as FocusEvent});
        assert.equal(showCount, 0);
        assert.equal(hideCount, 0);
    });

    it('focus khÃ´ng cÃ³ originalEvent (sau pick) â€” khÃ´ng show', () => {
        focusHandler?.({});
        assert.equal(showCount, 0);
        assert.equal(hideCount, 0);
    });
});
