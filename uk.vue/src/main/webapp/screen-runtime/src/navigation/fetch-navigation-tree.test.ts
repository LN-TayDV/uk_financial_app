import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {normalizeNavigationTree} from './fetch-navigation-tree';
import type {ScreenNavigationTree} from './screen-navigation.types';

describe('normalizeNavigationTree', () => {
    it('reorders groups to N2 mental model and renames CÃ´ng thá»©c tÃ i chÃ­nh â†’ MÃ¡y tÃ­nh cÃ´ng thá»©c', () => {
        const raw: ScreenNavigationTree = {
            masters: [{id: 'm-0', title: 'Financial (FN)'}],
            groups: [
                {id: 'g-8', masterId: 'm-0', title: 'CÃ´ng thá»©c'},
                {id: 'g-9', masterId: 'm-0', title: 'DÃ²ng tiá»n'},
                {id: 'g-10', masterId: 'm-0', title: 'Há»‡ thá»‘ng'},
                {id: 'g-11', masterId: 'm-0', title: 'Nguá»“n dá»¯ liá»‡u'},
                {id: 'g-12', masterId: 'm-0', title: 'Chá»‘t sá»‘ & tuÃ¢n thá»§'},
                {id: 'g-13', masterId: 'm-0', title: 'CÃ´ng thá»©c tÃ i chÃ­nh'},
                {id: 'g-14', masterId: 'm-0', title: 'PhÃ¢n tÃ­ch CFO'},
                {id: 'g-15', masterId: 'm-0', title: 'Trang chá»§'},
                {id: 'g-16', masterId: 'm-0', title: 'CÃ´ng ná»£'},
                {id: 'g-17', masterId: 'm-0', title: 'Rá»§i ro Äáº§u tÆ° Quá»‘c gia (thÄƒm dÃ²)'},
            ],
            subGroups: [],
            links: [],
            linksBySubGroup: {},
        };

        const titles = normalizeNavigationTree(raw).groups.map((g) => g.title);
        assert.deepEqual(titles, [
            'Trang chá»§',
            'DÃ²ng tiá»n',
            'CÃ´ng ná»£',
            'PhÃ¢n tÃ­ch CFO',
            'Nguá»“n dá»¯ liá»‡u',
            'Chá»‘t sá»‘ & tuÃ¢n thá»§',
            'Há»‡ thá»‘ng',
            'CÃ´ng thá»©c',
            'MÃ¡y tÃ­nh cÃ´ng thá»©c',
            'Rá»§i ro Äáº§u tÆ° Quá»‘c gia (thÄƒm dÃ²)',
        ]);
    });
});
