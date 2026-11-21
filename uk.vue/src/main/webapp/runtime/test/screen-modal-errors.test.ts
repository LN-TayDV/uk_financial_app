import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    beginScreenModalErrors,
    endScreenModalErrors,
    isScreenModalErrorsActive,
    parentErrorsOccurs,
} from '../src/dialog/screen-modal-errors';
import * as errorsApi from '../../vue-ui/src/vue/errors/error-service';

/** DOM 最小 — clearAll / add が document を参照する */
function installControlHarness(): void {
    const g = globalThis as any;
    if (!g.document?.createElement) {
        const {Window} = require('happy-dom');
        const win: any = new Window();
        g.window = win;
        g.document = win.document;
        g.HTMLElement = win.HTMLElement;
        g.Node = win.Node;
    }
    document.body.innerHTML = '';
}

describe('screen-modal-errors', () => {
    it('begin/end — 親エラーを退避しモーダル終了後に復元', () => {
        installControlHarness();
        errorsApi.clearAll();
        const control = {parentElement: document.body} as HTMLElement;
        errorsApi.add({
            message: 'parent error',
            errorCode: 'P001',
            $control: control,
        });
        assert.equal(errorsApi.hasError(), true);

        beginScreenModalErrors();
        assert.equal(isScreenModalErrorsActive(), true);
        assert.equal(errorsApi.hasError(), false);
        assert.equal(parentErrorsOccurs.value, true);

        errorsApi.add({
            message: 'modal error',
            errorCode: 'M001',
            $control: control,
        });
        assert.equal(errorsApi.hasError(), true);

        endScreenModalErrors();
        assert.equal(isScreenModalErrorsActive(), false);
        assert.equal(parentErrorsOccurs.value, false);
        assert.equal(errorsApi.hasError(), true);
        assert.equal(errorsApi.errorsViewModel().errors.value[0]?.errorCode, 'P001');

        errorsApi.clearAll();
    });

    it('nested begin — 二重呼び出しは stack として扱う', () => {
        installControlHarness();
        errorsApi.clearAll();
        const control = {parentElement: document.body} as HTMLElement;
        errorsApi.add({
            message: 'parent error',
            errorCode: 'P001',
            $control: control,
        });

        beginScreenModalErrors();
        errorsApi.add({
            message: 'modal only',
            errorCode: 'M002',
            $control: control,
        });

        beginScreenModalErrors();
        assert.equal(isScreenModalErrorsActive(), true);
        assert.equal(errorsApi.hasError(), false);

        endScreenModalErrors();
        assert.equal(isScreenModalErrorsActive(), true);
        assert.equal(errorsApi.errorsViewModel().errors.value[0]?.errorCode, 'M002');

        endScreenModalErrors();
        assert.equal(isScreenModalErrorsActive(), false);
        assert.equal(errorsApi.errorsViewModel().errors.value[0]?.errorCode, 'P001');

        errorsApi.clearAll();
    });
});
