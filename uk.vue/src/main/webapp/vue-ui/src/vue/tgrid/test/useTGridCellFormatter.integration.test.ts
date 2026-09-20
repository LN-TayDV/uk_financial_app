import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {useTGridCellFormatter} from '../composables/useTGridCellFormatter';
import {createOptionsRef} from './integration-harness';

describe('useTGridCellFormatter integration', () => {
    it('TextColor  â€” hex uses style, class uses cssClass', () => {
        const optionsRef = createOptionsRef({
            features: [
                {
                    name: 'TextColor',
                    rowId: 'rowId',
                    columnKey: 'columnKey',
                    color: 'fg',
                    colorsTable: [
                        {rowId: '1', columnKey: 'name', fg: '#ff0000'},
                        {rowId: '2', columnKey: 'name', fg: 'text-warn'},
                    ],
                },
            ],
        });
        const fmt = useTGridCellFormatter(optionsRef);
        assert.deepEqual(fmt.getCellTextStyle('1', 'name'), {color: '#ff0000'});
        assert.deepEqual(fmt.getCellTextClasses('2', 'name'), ['text-warn']);
    });

    it('CellColor  â€” background color', () => {
        const optionsRef = createOptionsRef({
            features: [
                {
                    name: 'CellColor',
                    rowId: 'rowId',
                    columnKey: 'columnKey',
                    color: 'bg',
                    colorsTable: [{rowId: '1', columnKey: 'amount', bg: '#eeeeee'}],
                },
            ],
        });
        const fmt = useTGridCellFormatter(optionsRef);
        assert.deepEqual(fmt.getCellBackgroundStyle('1', 'amount'), {backgroundColor: '#eeeeee'});
    });

    it('HeaderStyles  â€” header style / class', () => {
        const optionsRef = createOptionsRef({
            features: [
                {
                    name: 'HeaderStyles',
                    columns: [
                        {key: 'name', backgroundColor: '#ccc', color: '#111', cssClass: 'hdr-name'},
                    ],
                },
            ],
        });
        const fmt = useTGridCellFormatter(optionsRef);
        assert.deepEqual(fmt.getHeaderStyle('name'), {backgroundColor: '#ccc', color: '#111'});
        assert.deepEqual(fmt.getHeaderClass('name'), ['hdr-name']);
    });
});
