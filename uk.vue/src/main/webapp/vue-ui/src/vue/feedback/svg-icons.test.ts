import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {SVG_ICONS, SVG_ICON_VIEW_BOXES, getSvgIconMarkup, getSvgIconViewBox} from './svg-icons';

/** sai so cho phep khi so sanh toa do (Figma export co gia tri kieu 40.0005) */
const EPSILON = 0.01;

type Box = { minX: number; minY: number; maxX: number; maxY: number };

function parseBox(viewBox: string): Box {
    const parts = viewBox.trim().split(/\s+/).map(Number);
    assert.equal(parts.length, 4, `viewBox phai co 4 so: "${viewBox}"`);
    parts.forEach((n) => assert.ok(Number.isFinite(n), `viewBox chua so không hop le: "${viewBox}"`));
    const [minX, minY, width, height] = parts;
    assert.ok(width > 0 && height > 0, `viewBox phai co kich thuoc duong: "${viewBox}"`);
    return {minX, minY, maxX: minX + width, maxY: minY + height};
}

function numbersIn(value: string): number[] {
    return (value.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
}

function attr(tag: string, name: string): number {
    const found = new RegExp(`\\s${name}\\s*=\\s*"(-?[\\d.]+)"`).exec(tag);
    return found ? Number(found[1]) : 0;
}

describe('svg-icons viewBox', () => {
    it('moi icon trọng SVG_ICONS deu co viewBox khai bao san', () => {
        const missing = Object.keys(SVG_ICONS).filter((key) => !SVG_ICON_VIEW_BOXES[key]);
        assert.deepEqual(missing, []);
    });

    it('viewBox bao tron hinh ve â€” không cat mat net', () => {
        for (const [name, markup] of Object.entries(SVG_ICONS)) {
            const box = parseBox(getSvgIconViewBox(name));

            // rect không co transform: goc phai/duoi phai nam trọng box
            for (const tag of markup.match(/<rect\b[^>]*>/g) ?? []) {
                if (/\stransform\s*=/.test(tag)) continue;
                const right = attr(tag, 'x') + attr(tag, 'width');
                const bottom = attr(tag, 'y') + attr(tag, 'height');
                assert.ok(right <= box.maxX + EPSILON, `${name}: rect tran phai (${right} > ${box.maxX})`);
                assert.ok(bottom <= box.maxY + EPSILON, `${name}: rect tran duoi (${bottom} > ${box.maxY})`);
            }

            // toa do lon nhat trọng path phai nam trọng canh dai nhat cua box
            const limit = Math.max(box.maxX, box.maxY);
            for (const geometry of markup.match(/\s(?:d|points)\s*=\s*"[^"]*"/g) ?? []) {
                const max = Math.max(0, ...numbersIn(geometry).map(Math.abs));
                assert.ok(max <= limit + EPSILON, `${name}: path tran khoi viewBox (${max} > ${limit})`);
            }
        }
    });

    it('viewBox theo artboard cua icon, không theo kich thuoc hien thi', () => {
        assert.equal(getSvgIconViewBox('ARROW_LEFT_SQUARE'), '0 0 20 20');
        assert.equal(getSvgIconViewBox('CHECKBOX'), '0 0 33 34');
        assert.equal(getSvgIconViewBox('NO_IMAGE'), '0 0 106 106');
        assert.equal(getSvgIconViewBox('FILE_PLUS'), '0 0 8 10');
        // icon co noi dung lech khoi goc toa do â€” viewBox phai bat dau tu chinh vung ve
        assert.equal(getSvgIconViewBox('THREE_DOT'), '14 7 3 15');
    });

    it('ten không phan biet hoa thuong, alias _SELECT/_UNSELECT dung chung icon goc', () => {
        assert.equal(getSvgIconViewBox('arrow_left_square'), '0 0 20 20');
        assert.equal(getSvgIconViewBox('INFO_SELECT'), getSvgIconViewBox('INFO'));
        assert.equal(getSvgIconMarkup('INFO_SELECT'), SVG_ICONS.INFO);
    });

    it('ten không ton tai â€” markup rong, viewBox mac dinh', () => {
        assert.equal(getSvgIconMarkup('KHONG_CO_ICON_NAY'), '');
        assert.equal(getSvgIconMarkup(undefined), '');
        assert.equal(getSvgIconViewBox('KHONG_CO_ICON_NAY'), '0 0 24 24');
        assert.equal(getSvgIconViewBox(undefined), '0 0 24 24');
    });
});
