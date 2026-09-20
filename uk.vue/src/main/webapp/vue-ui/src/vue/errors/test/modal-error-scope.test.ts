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
    it('begin/end — ẩn lỗi cha, khôi phục sau khi đóng modal', () => {
        installControlHarness();
        errorsApi.clearAll();
        const control = {parentElement: document.body} as HTMLElement;
        errorsApi.add({
            message: 'Lỗi màn cha',
            errorCode: 'P001',
            $control: control,
        });
        assert.equal(errorsApi.hasError(), true);

        beginModalErrors();
        assert.equal(isModalErrorsActive(), true);
        assert.equal(errorsApi.hasError(), false);
        assert.equal(parentErrorsOccurs.value, true);

        errorsApi.add({
            message: 'Lỗi modal',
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

    it('modal lồng nhau — stack begin/end', () => {
        installControlHarness();
        errorsApi.clearAll();
        const control = {parentElement: document.body} as HTMLElement;
        errorsApi.add({
            message: 'Lỗi gốc',
            errorCode: 'R001',
            $control: control,
        });

        beginModalErrors();
        errorsApi.add({
            message: 'Lỗi modal A',
            errorCode: 'A001',
            $control: control,
        });

        beginModalErrors();
        assert.equal(errorsApi.hasError(), false);

        errorsApi.add({
            message: 'Lỗi modal B',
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
