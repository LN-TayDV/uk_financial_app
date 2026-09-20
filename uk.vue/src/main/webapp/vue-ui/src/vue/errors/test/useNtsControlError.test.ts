import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';
import {markRaw, ref} from 'vue';

import {installNtsUkResourceMock} from '../../../test/test-harness';
import {getErrors, setErrors, useErrors} from '../useErrors';
import {useNtsControlError} from '../useNtsControlError';

function installControlHarness(): void {
    const g: any = globalThis;
    if (!g.document?.createElement) {
        const {Window} = require('happy-dom');
        const win: any = new Window();
        g.window = win;
        g.document = win.document;
        g.HTMLElement = win.HTMLElement;
    }
    document.body.innerHTML = '';
}

function createInput(): any {
    const wrap = document.createElement('div');
    wrap.className = 'ntsControl';
    const input = document.createElement('input');
    wrap.appendChild(input);
    document.body.appendChild(wrap);
    return input;
}

describe('useNtsControlError', () => {
    beforeEach(() => {
        installControlHarness();
        installNtsUkResourceMock();
        setErrors(useErrors());
    });

    it('setError â€EthÃªm lá»—i + class error trÃªn wrapper', () => {
        const el = markRaw(createInput());
        const inputRef = ref(el);
        const api = useNtsControlError(inputRef);

        api.setError('plain', 'E1');
        assert.equal(api.hasError(), true);
        assert.equal(api.getErrors().length, 1);
        assert.ok(el.parentElement?.classList.contains('error'));
    });

    it('setError trÃ¹ng â€EkhÃ´ng nhÃ¢n Ä‘Ã´i', () => {
        const el = markRaw(createInput());
        const api = useNtsControlError(ref(el));
        api.setError('dup', 'D1');
        api.setError('dup', 'D1');
        assert.equal(getErrors().errors.value.length, 1);
    });

    it('clearErrors â€Egá»¡ lá»—i vÃ  class error', () => {
        const el = markRaw(createInput());
        const api = useNtsControlError(ref(el));
        api.setError('x', 'X');
        api.clearErrors();
        assert.equal(api.hasError(), false);
        assert.ok(!el.parentElement?.classList.contains('error'));
    });

    it('clearByCode â€Echá»Egá»¡ code chá»EÄ‘á»‹nh', () => {
        const el = markRaw(createInput());
        const api = useNtsControlError(ref(el));
        api.setError('a', 'A');
        api.setError('b', 'B');
        api.clearByCode('A');
        assert.equal(api.getErrors().length, 1);
        assert.equal(api.getErrors()[0]?.errorCode, 'B');
    });
});
