import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {SearchBox} from '../search-engine';

describe('SearchBox', () => {
    const source = [
        {id: '1', code: 'A01', name: 'Alpha'},
        {id: '2', code: 'B02', name: 'Beta'},
        {id: '3', code: 'C03', name: 'Gamma'},
    ];

    it('filter â€” khá»›p má»™t pháº§n', () => {
        const box = new SearchBox(source, ['name', 'code']);
        const r = box.filter('Al', true);
        assert.equal(r.length, 1);
        assert.equal(r[0]!.id, '1');
    });

    it('ignoreCase', () => {
        const box = new SearchBox(source, ['name']);
        assert.equal(box.filter('BETA', true).length, 1);
        assert.equal(box.filter('BETA', false).length, 0);
    });

    it('search â€” Æ°u tiÃªn vá»‹ trÃ­ káº¿ tiáº¿p', () => {
        const box = new SearchBox(source, ['name'], undefined, 'id');
        const next = box.search('a', '1');
        assert.equal(next?.id, '2');
    });

    it('setDataSource â€” deep clone', () => {
        const box = new SearchBox(source, ['name']);
        const newData = JSON.parse(JSON.stringify(source)) as typeof source;
        newData[0]!.name = 'Changed';
        box.setDataSource(newData);
        assert.equal(box.getDataSource()[0]!.name, 'Changed');
        assert.equal(source[0]!.name, 'Alpha');
    });

    it('computeSelectingIndex', () => {
        const box = new SearchBox(source, ['name'], undefined, 'id');
        assert.equal(box.computeSelectingIndex(source, '2', 'id'), 1);
        assert.equal(box.computeSelectingIndex(source, null, 'id'), -1);
    });
});
