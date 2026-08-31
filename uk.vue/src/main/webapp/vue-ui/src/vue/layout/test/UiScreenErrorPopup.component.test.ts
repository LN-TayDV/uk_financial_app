import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {mount} from '@vue/test-utils';
import {nextTick} from 'vue';

import {installNtsUkResourceMock} from '../../../test/test-harness';
import {getErrors, setErrors, useErrors} from '../../errors/useErrors';
import UiScreenErrorPopup from '../UiScreenErrorPopup.vue';

function liveControl(): HTMLElement {
    return {parentElement: document.body} as HTMLElement;
}

describe('UiScreenErrorPopup', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        setErrors(useErrors());
        document.body.innerHTML = '';
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('Teleport body  Epopup アンカー DOM', async () => {
        mount(UiScreenErrorPopup, {
            props: {withPgArea: true},
            attachTo: document.body,
        });
        await nextTick();

        const anchor = document.body.querySelector('.ui-screen-error-popup');
        assert.ok(anchor);
        assert.ok(anchor!.classList.contains('with-pg-area'));
    });

    it('withPgArea=false  Ewith-pg-area クラスなぁE, async () => {
    mount(UiScreenErrorPopup, {
        props: {withPgArea: false},
        attachTo: document.body,
    });
    await nextTick();

    const anchor = document.body.querySelector('.ui-screen-error-popup');
    assert.ok(anchor);
    assert.equal(anchor!.classList.contains('with-pg-area'), false);
});

it('エラーあり  Ec-error ボタン表示', async () => {
    getErrors().addError({
        message: 'invalid',
        errorCode: 'V1',
        $control: liveControl(),
    });

    mount(UiScreenErrorPopup, {attachTo: document.body});
    await nextTick();

    const btn = document.body.querySelector('.ui-screen-error-popup button.btn-error');
    assert.ok(btn);
});

it('エラーなぁE Eボタン非表示 (v-if)', async () => {
    mount(UiScreenErrorPopup, {attachTo: document.body});
    await nextTick();

    const btn = document.body.querySelector('.ui-screen-error-popup button.btn-error');
    assert.equal(btn, null);
});
})

