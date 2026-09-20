import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {mount} from '@vue/test-utils';
import {nextTick} from 'vue';

import {installNtsUkResourceMock} from '../../../../test/test-harness';
import NtsHelpButton from '../NtsHelpButton.vue';

async function flushLayout(): Promise<void> {
    await nextTick();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    await nextTick();
}

function popupVisible(wrapper: any): boolean {
    const el: any = wrapper.find('.nts-help-button-image').element;
    return el.style.display !== 'none';
}

describe('NtsHelpButton', () => {
    beforeEach(() => {
        installNtsUkResourceMock({'HLP001': 'Ná»™i dung trá»£ giÃºp'});
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('click â€Emá»Epopup textId', async () => {
        const wrapper: any = mount(NtsHelpButton, {
            props: {textId: 'HLP001', position: 'left center'},
            attachTo: document.body,
        });

        assert.equal(popupVisible(wrapper), false);
        await wrapper.find('.icon-help').trigger('click');
        await flushLayout();

        const popup = wrapper.find('.nts-help-button-image');
        assert.equal(popupVisible(wrapper), true);
        assert.ok(popup.text().includes('Ná»™i dung trá»£ giÃºp'));

        wrapper.unmount();
    });

    it('click láº§n 2 â€EÄ‘Ã³ng popup', async () => {
        const wrapper: any = mount(NtsHelpButton, {
            props: {textId: 'HLP001'},
            attachTo: document.body,
        });

        const trigger = wrapper.find('.icon-help');
        await trigger.trigger('click');
        await flushLayout();
        assert.equal(popupVisible(wrapper), true);

        await trigger.trigger('click');
        await flushLayout();
        assert.equal(popupVisible(wrapper), false);

        wrapper.unmount();
    });

    it('top center â€Ecaret-bottom (mÅ©i tooltip cÃ¹ng mÃ u sticky note)', async () => {
        const wrapper: any = mount(NtsHelpButton, {
            props: {textId: 'HLP001', position: 'top center'},
            attachTo: document.body,
        });

        await wrapper.find('.icon-help').trigger('click');
        await flushLayout();

        const caret = wrapper.find('.caret-helpbutton');
        assert.ok(caret.exists());
        assert.ok(caret.classes().includes('caret-bottom'));

        wrapper.unmount();
    });
});
