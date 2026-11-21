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

    it('teleports the popup anchor to the document body', async () => {
        mount(UiScreenErrorPopup, {
            props: {withPgArea: true},
            attachTo: document.body,
        });
        await nextTick();

        const anchor = document.body.querySelector('.ui-screen-error-popup');
        assert.ok(anchor);
        assert.ok(anchor.classList.contains('with-pg-area'));
    });

    it('omits the with-pg-area class when disabled', async () => {
        mount(UiScreenErrorPopup, {
            props: {withPgArea: false},
            attachTo: document.body,
        });
        await nextTick();

        const anchor = document.body.querySelector('.ui-screen-error-popup');
        assert.ok(anchor);
        assert.equal(anchor.classList.contains('with-pg-area'), false);
    });

    it('shows the error button when errors exist', async () => {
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

    it('does not render the error button when there are no errors', async () => {
        mount(UiScreenErrorPopup, {attachTo: document.body});
        await nextTick();

        const btn = document.body.querySelector('.ui-screen-error-popup button.btn-error');
        assert.equal(btn, null);
    });
});
