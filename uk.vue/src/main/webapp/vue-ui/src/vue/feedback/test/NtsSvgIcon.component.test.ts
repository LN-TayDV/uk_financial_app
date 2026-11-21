import assert from 'node:assert/strict';
import {before, describe, it} from 'node:test';
import {mount} from '@vue/test-utils';

import NtsSvgIcon from '../NtsSvgIcon.vue';

describe('NtsSvgIcon', () => {
    before(() => {
        // happy-dom-setup không export DOMParser ra global â€” component can no de parse fragment SVG
        const g = globalThis as Record<string, unknown>;
        const win = g.window as {DOMParser?: unknown} | undefined;
        if (!g.DOMParser && win?.DOMParser) g.DOMParser = win.DOMParser;
    });

    it('viewBox theo icon, không theo width/height hien thi', () => {
        const small = mount(NtsSvgIcon, {props: {name: 'ARROW_LEFT_SQUARE', width: 20, height: 20}});
        const large = mount(NtsSvgIcon, {props: {name: 'ARROW_LEFT_SQUARE', width: 64, height: 48}});

        assert.equal(small.attributes('viewBox'), '0 0 20 20');
        assert.equal(large.attributes('viewBox'), '0 0 20 20');
        assert.equal(large.attributes('width'), '64');
        assert.equal(large.attributes('height'), '48');
    });

    it('giu ti le, can giua trọng khung hien thi', () => {
        const wrapper = mount(NtsSvgIcon, {props: {name: 'NO_IMAGE', size: 28}});

        assert.equal(wrapper.attributes('viewBox'), '0 0 106 106');
        assert.equal(wrapper.attributes('preserveAspectRatio'), 'xMidYMid meet');
    });

    it('noi dung SVG duoc render thanh node that', () => {
        const wrapper = mount(NtsSvgIcon, {props: {name: 'ARROW_LEFT_SQUARE', size: 20}});

        const svg = wrapper.element as SVGSVGElement;
        assert.ok(svg.childNodes.length > 0, 'svg không duoc rong');
        assert.equal(svg.getElementsByTagName('rect').length, 1);
        assert.equal(svg.getElementsByTagName('path').length, 1);
    });

    it('doi name â€” ve lai noi dung va viewBox moi', async () => {
        const wrapper = mount(NtsSvgIcon, {props: {name: 'ARROW_LEFT_SQUARE', size: 20}});

        await wrapper.setProps({name: 'INFO'});

        const svg = wrapper.element as SVGSVGElement;
        assert.equal(wrapper.attributes('viewBox'), '0 0 12 12');
        assert.equal(svg.getElementsByTagName('rect').length, 0);
        assert.equal(svg.getElementsByTagName('circle').length, 1);
    });

    it('name không ton tai â€” svg rong, không loi', () => {
        const wrapper = mount(NtsSvgIcon, {props: {name: 'KHONG_CO_ICON_NAY', size: 16}});

        assert.equal((wrapper.element as SVGSVGElement).childNodes.length, 0);
        assert.equal(wrapper.attributes('viewBox'), '0 0 24 24');
    });
});
