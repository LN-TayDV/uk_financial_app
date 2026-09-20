import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {normalizeNavigationTree} from './fetch-navigation-tree';
import type {ScreenNavigationTree} from './screen-navigation.types';

describe('normalizeNavigationTree', () => {
    it('reorders groups to N2 mental model and renames Công thức tài chính → Máy tính công thức', () => {
        const raw: ScreenNavigationTree = {
            masters: [{id: 'm-0', title: 'Financial (FN)'}],
            groups: [
                {id: 'g-8', masterId: 'm-0', title: 'Công thức'},
                {id: 'g-9', masterId: 'm-0', title: 'Dòng tiền'},
                {id: 'g-10', masterId: 'm-0', title: 'Hệ thống'},
                {id: 'g-11', masterId: 'm-0', title: 'Nguồn dữ liệu'},
                {id: 'g-12', masterId: 'm-0', title: 'Chốt số & tuân thủ'},
                {id: 'g-13', masterId: 'm-0', title: 'Công thức tài chính'},
                {id: 'g-14', masterId: 'm-0', title: 'Phân tích CFO'},
                {id: 'g-15', masterId: 'm-0', title: 'Trang chủ'},
                {id: 'g-16', masterId: 'm-0', title: 'Công nợ'},
                {id: 'g-17', masterId: 'm-0', title: 'Rủi ro Đầu tư Quốc gia (thăm dò)'},
            ],
            subGroups: [],
            links: [],
            linksBySubGroup: {},
        };

        const titles = normalizeNavigationTree(raw).groups.map((g) => g.title);
        assert.deepEqual(titles, [
            'Trang chủ',
            'Dòng tiền',
            'Công nợ',
            'Phân tích CFO',
            'Nguồn dữ liệu',
            'Chốt số & tuân thủ',
            'Hệ thống',
            'Công thức',
            'Máy tính công thức',
            'Rủi ro Đầu tư Quốc gia (thăm dò)',
        ]);
    });
});
