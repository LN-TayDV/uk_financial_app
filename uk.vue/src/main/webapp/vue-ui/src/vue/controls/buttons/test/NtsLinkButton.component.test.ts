import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {mount} from '@vue/test-utils';

import NtsSvgIcon from '../../feedback/NtsSvgIcon.vue';
import NtsLinkButton from '../NtsLinkButton.vue';

describe('NtsLinkButton direction', () => {
    it('renders the forward SVG after the label at 16px', () => {
        const wrapper = mount(NtsLinkButton, {
            props: {direction: 'forward'},
            slots: {default: 'Continue'},
        });

        const link = wrapper.get('a');
        const icon = link.get('svg.nts-link-button__direction-icon');
        const svgComp = wrapper.findComponent(NtsSvgIcon);
        assert.equal(link.classes('link-button--forward'), true);
        assert.equal(link.text(), 'Continue');
        assert.equal(icon.attributes('width'), '16');
        assert.equal(icon.attributes('height'), '16');
        assert.equal(icon.attributes('aria-hidden'), 'true');
        assert.equal(svgComp.props('name'), 'AR');
        assert.equal(link.element.lastElementChild, icon.element);
    });

    it('renders the back SVG before the label at 16px', () => {
        const wrapper = mount(NtsLinkButton, {
            props: {direction: 'back'},
            slots: {default: 'Return'},
        });

        const link = wrapper.get('a');
        const icon = link.get('svg.nts-link-button__direction-icon--back');
        const svgComp = wrapper.findComponent(NtsSvgIcon);
        assert.equal(link.classes('link-button--back'), true);
        assert.equal(icon.attributes('width'), '16');
        assert.equal(icon.attributes('height'), '16');
        assert.equal(link.element.firstElementChild, icon.element);
        assert.equal(svgComp.props('name'), 'ARROW_LEFT_SQUARE');
    });

    it('keeps peer links text-only', () => {
        const wrapper = mount(NtsLinkButton, {
            props: {direction: 'peer'},
            slots: {default: 'Related item'},
        });

        assert.equal(wrapper.get('a').classes('link-button--peer'), true);
        assert.equal(wrapper.find('svg.nts-link-button__direction-icon').exists(), false);
    });
});
