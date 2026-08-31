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
    parentErrorsOccurs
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

    it('エラーなぁE Eボタン非表示', async () => {
        const wrapper = mount(NtsErrorButton, {attachTo: document.body});
        await nextTick();

        assert.equal(wrapper.find('button.btn-error').exists(), false);

        wrapper.unmount();
    });

    it('occurs=true  Eボタン表示 + ラベル', async () => {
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

    it('click  Eerror dialog を開ぁE, async () => {
    const vm = getErrors();
    vm.addError({message: 'bad', errorCode: 'E1', $control: liveControl()});

    const wrapper = mount(NtsErrorButton, {attachTo: document.body});
    await nextTick();

    await wrapper.find('button.btn-error').trigger('click');
    await nextTick();

    assert.equal(vm.showDialog.value, true);

    wrapper.unmount();
});

it('modal scope  E親退避エラーは modal VM を開かなぁE, async () => {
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
})


it('modal scope prop  Edialog のエラーリストを開く', async () => {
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

it('clearError 征E E再�E非表示', async () => {
    const vm = getErrors();
    vm.addError({message: 'bad', errorCode: 'E1', $control: liveControl()});

    const wrapper = mount(NtsErrorButton, {attachTo: document.body});
    await nextTick();

    vm.clearError();
    await nextTick();

    assert.equal(wrapper.find('button.btn-error').exists(), false);

    wrapper.unmount();
});
})

