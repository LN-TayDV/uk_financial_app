import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {buildSpecialColumnMaps, SPECIAL_COMBO_CODE, useTGridSpecialColumn,} from '../composables/useTGridSpecialColumn';
import {mountActions} from './integration-harness';

describe('useTGridSpecialColumn integration', () => {
    it('buildSpecialColumnMaps  â€” comboCode and bounce', () => {
        const columns = [
            {key: 'codeCol', ntsType: SPECIAL_COMBO_CODE},
            {key: 'nameCol'},
        ];
        const {specialTypes, bounceCombos} = buildSpecialColumnMaps(columns);
        assert.ok(specialTypes.codeCol);
        assert.equal(bounceCombos.nameCol, 'codeCol');
    });

    it('trySpecialPaste  â€” comboCode update next column via comboCode', async () => {
        const stack = mountActions({
            columns: [
                {key: 'id'},
                {key: 'codeCol', ntsType: SPECIAL_COMBO_CODE},
                {key: 'nameCol', ntsControl: 'comboCtrl'},
            ],
            ntsControls: [
                {
                    name: 'comboCtrl',
                    controlType: 'ComboBox',
                    options: [{code: 'C1', name: 'One'}],
                },
            ],
            dataSource: [{id: '1', codeCol: '', nameCol: ''}],
        });
        const special = useTGridSpecialColumn(
            stack.optionsRef,
            stack.columns,
            stack.controls,
            stack.getCellValue,
            (id) => stack.ds.getRowValue(id, stack.mergedData.value),
            stack.applyCellValueSilent,
        );
        const handled = await special.trySpecialPaste('1', 'codeCol', 'C1', '');
        assert.equal(handled, true);
        const row = stack.ds.getRowValue('1', stack.mergedData.value)!;
        const nameCol = stack.columns.activeFlatColumns.value.find((c) => c.key === 'nameCol')!;
        assert.equal(stack.getCellValue(row, nameCol), 'C1');
    });
});
