import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {mount} from '@vue/test-utils';
import {nextTick} from 'vue';

import {viLocale} from '@/locale/vi';
import {installNtsUkResourceMock} from '../../../test/test-harness';
import {
    beginModalErrors,
    endModalErrors,
    parentErrorDialogOpen,
    parentErrorsOccurs,
} from '../../errors/modal-error-scope';
import {getErrors, setErrors, useErrors} from '../../errors/useErrors';
import NtsErrorButton from '../NtsErrorButton.vue';

function liveControl(): HTMLElement {
    return {parentElement: document.body} as HTMLElement;
}

describe('NtsErrorButton', () => {
    beforeEach(() => {
        installNtsUkResourceMock({'Errors available': 'Errors available'});
        setErrors(useErrors());
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('hides the button when there are no errors', async () => {
        const wrapper = mount(NtsErrorButton, {attachTo: document.body});
        await nextTick();

        assert.equal(wrapper.find('button.btn-error').exists(), false);

        wrapper.unmount();
    });

    it('shows the button and label when errors occur', async () => {
        const vm = getErrors();
        vm.addError({message: 'bad', errorCode: 'E1', $control: liveControl()});

        const wrapper = mount(NtsErrorButton, {attachTo: document.body});
        await nextTick();

        const btn = wrapper.find('button.btn-error');
        assert.equal(btn.exists(), true);
        assert.ok(btn.text().includes(viLocale.errors.available));
        assert.ok(btn.classes().includes('danger'));

        wrapper.unmount();
    });

    it('opens the error dialog on click', async () => {
        const vm = getErrors();
        vm.addError({message: 'bad', errorCode: 'E1', $control: liveControl()});

        const wrapper = mount(NtsErrorButton, {attachTo: document.body});
        await nextTick();

        await wrapper.find('button.btn-error').trigger('click');
        await nextTick();

        assert.equal(vm.showDialog.value, true);

        wrapper.unmount();
    });

    it('opens the parent dialog for a parent error in modal scope', async () => {
        const vm = getErrors();
        const control = {parentElement: document.body} as HTMLElement;
        vm.addError({message: 'parent', errorCode: 'P1', $control: control});
        beginModalErrors();
        assert.equal(parentErrorsOccurs.value, true);

        const wrapper = mount(NtsErrorButton, {
            attachTo: document.body,
            props: {scope: 'screen'},
        });
        await nextTick();

        await wrapper.find('button.btn-error').trigger('click');
        await nextTick();

        assert.equal(vm.showDialog.value, false);
        assert.equal(parentErrorDialogOpen.value, true);

        endModalErrors();
        wrapper.unmount();
    });

    it('opens the dialog for a modal error in modal scope', async () => {
        const vm = getErrors();
        const control = {parentElement: document.body} as HTMLElement;
        vm.addError({message: 'parent', errorCode: 'P1', $control: control});
        beginModalErrors();
        vm.addError({message: 'modal', errorCode: 'M1', $control: control});

        const wrapper = mount(NtsErrorButton, {
            attachTo: document.body,
            props: {scope: 'modal'},
        });
        await nextTick();

        await wrapper.find('button.btn-error').trigger('click');
        await nextTick();

        assert.equal(vm.showDialog.value, true);
        assert.equal(parentErrorDialogOpen.value, false);

        endModalErrors();
        vm.clearError();
        wrapper.unmount();
    });

    it('hides the button again after errors are cleared', async () => {
        const vm = getErrors();
        vm.addError({message: 'bad', errorCode: 'E1', $control: liveControl()});

        const wrapper = mount(NtsErrorButton, {attachTo: document.body});
        await nextTick();

        vm.clearError();
        await nextTick();

        assert.equal(wrapper.find('button.btn-error').exists(), false);

        wrapper.unmount();
    });
});
