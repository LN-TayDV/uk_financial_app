import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {beginModalErrors, endModalErrors, isModalErrorsActive, parentErrorsOccurs,} from '../modal-error-scope';
import * as errorsApi from '../error-service';

function installControlHarness(): void {
    const g = globalThis as {
        document?: { createElement?: unknown; body: { innerHTML: string } };
        window?: unknown;
        HTMLElement?: unknown;
        Node?: unknown;
    };
    if (!g.document?.createElement) {
        const {Window} = require('happy-dom');
        const win = new Window();
        g.window = win;
        g.document = win.document;
        g.HTMLElement = win.HTMLElement;
        g.Node = win.Node;
    }
    document.body.innerHTML = '';
}

describe('modal-error-scope', () => {
    it('begin/end â€” áº©n lá»—i cha, khÃ´i phá»¥c sau khi Ä‘Ã³ng modal', () => {
        installControlHarness();
        errorsApi.clearAll();
        const control = {parentElement: document.body} as HTMLElement;
        errorsApi.add({
            message: 'Lá»—i mÃ n cha',
            errorCode: 'P001',
            $control: control,
        });
        assert.equal(errorsApi.hasError(), true);

        beginModalErrors();
        assert.equal(isModalErrorsActive(), true);
        assert.equal(errorsApi.hasError(), false);
        assert.equal(parentErrorsOccurs.value, true);

        errorsApi.add({
            message: 'Lá»—i modal',
            errorCode: 'M001',
            $control: control,
        });
        assert.equal(errorsApi.hasError(), true);

        endModalErrors();
        assert.equal(isModalErrorsActive(), false);
        assert.equal(parentErrorsOccurs.value, false);
        assert.equal(errorsApi.errorsViewModel().errors.value[0]?.errorCode, 'P001');

        errorsApi.clearAll();
    });

    it('modal lá»“ng nhau â€” stack begin/end', () => {
        installControlHarness();
        errorsApi.clearAll();
        const control = {parentElement: document.body} as HTMLElement;
        errorsApi.add({
            message: 'Lá»—i gá»‘c',
            errorCode: 'R001',
            $control: control,
        });

        beginModalErrors();
        errorsApi.add({
            message: 'Lá»—i modal A',
            errorCode: 'A001',
            $control: control,
        });

        beginModalErrors();
        assert.equal(errorsApi.hasError(), false);

        errorsApi.add({
            message: 'Lá»—i modal B',
            errorCode: 'B001',
            $control: control,
        });
        assert.equal(errorsApi.errorsViewModel().errors.value[0]?.errorCode, 'B001');

        endModalErrors();
        assert.equal(isModalErrorsActive(), true);
        assert.equal(errorsApi.errorsViewModel().errors.value[0]?.errorCode, 'A001');

        endModalErrors();
        assert.equal(isModalErrorsActive(), false);
        assert.equal(errorsApi.errorsViewModel().errors.value[0]?.errorCode, 'R001');

        errorsApi.clearAll();
    });
});
