import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {mountActions} from './integration-harness';

describe('useTGridActions integration', () => {
    it('updateCell  — undo history and value update', () => {
        const {actions, undo, getCellValue, columns, mergedData} = mountActions();
        const col = columns.activeFlatColumns.value.find((c) => c.key === 'name')!;
        const oldVal = getCellValue(mergedData.value[0], col);
        actions.updateCell('1', 'name', 'Updated');
        assert.equal(getCellValue(mergedData.value[0], col), 'Updated');
        assert.equal(undo.history.value.length, 1);
        undo.annuler();
        assert.equal(getCellValue(mergedData.value[0], col), oldVal);
    });

    it('cellAt / getColumnValues', () => {
        const {actions} = mountActions();
        assert.equal(actions.cellAt('2', 'name'), 'Alice');
        assert.equal(actions.getColumnValues('dept').length, 3);
    });

    it('checkAll / uncheckAll  — checkcolumn', () => {
        const {actions, headerCheckbox} = mountActions({
            columns: [{key: 'id'}, {key: 'done', checkbox: true}],
            dataSource: [
                {id: '1', done: false},
                {id: '2', done: false},
            ],
        });
        actions.checkAll('done');
        assert.equal(headerCheckbox.isHeaderChecked('done'), true);
        actions.uncheckAll('done');
        assert.equal(headerCheckbox.isHeaderChecked('done'), false);
    });

    it('onHeaderClick  — Filtering when enabled open popup', () => {
        const {actions, filtering} = mountActions({
            features: [{name: 'Filtering', columnSettings: []}],
        });
        const col = {key: 'name'};
        const anchor = {};
        actions.onHeaderClick(col, {
            stopPropagation() {
            }
        } as unknown as MouseEvent, anchor as HTMLElement);
        assert.equal(filtering.activeFilterColumn.value, 'name');
    });

    it('destroyGrid  — clear selection and undo', () => {
        const {actions, selection, undo, editing} = mountActions();
        selection.selectCell(0, 'id');
        undo.recordChange('1', 'name', 'a', 'b');
        editing.beginEdit(0, '1', 'name', 'TextBox');
        actions.destroyGrid();
        assert.equal(selection.lastSelected.value, null);
        assert.equal(undo.history.value.length, 0);
        assert.equal(editing.activeEditor.value, null);
    });

    it('ComboBox  — beginEdit, updateCell + commitEdit persists value', () => {
        const {actions, editing, mergedData} = mountActions({
            columns: [
                {key: 'id'},
                {key: 'status', ntsControl: 'StatusEditor'},
            ],
            ntsControls: [
                {
                    name: 'StatusEditor',
                    controlType: 'ComboBox',
                    list: [
                        {code: 'A', name: 'Active'},
                        {code: 'B', name: 'Inactive'},
                    ],
                },
            ],
            dataSource: [{id: 1, status: 'A'}],
        });

        editing.beginEdit(0, 1, 'status', 'ComboBox');
        assert.ok(editing.isEditing(1, 'status'));

        actions.updateCell(1, 'status', 'B');
        assert.equal(mergedData.value[0].status, 'B');

        actions.commitEdit();
        assert.equal(editing.activeEditor.value, null);
        assert.equal(mergedData.value[0].status, 'B');
    });

    it('optionsList  — ComboBox returns static list', () => {
        const {actions} = mountActions({
            columns: [{key: 'id'}, {key: 'status', ntsControl: 'StatusEditor'}],
            ntsControls: [
                {
                    name: 'StatusEditor',
                    controlType: 'ComboBox',
                    list: [{code: 'A', name: 'Active'}],
                },
            ],
            dataSource: [{id: 1, status: 'A'}],
        });
        const list = actions.optionsList(1, 'status');
        assert.ok(list);
        assert.equal(list!.length, 1);
        assert.equal(list![0].code, 'A');
    });

    it('DatePicker commit  — stores YYYYMMDD not slash format', () => {
        const {actions, editing, mergedData} = mountActions({
            columns: [
                {key: 'id'},
                {key: 'workDate', dataType: 'date', ntsControl: 'DateEditor'},
            ],
            ntsControls: [{name: 'DateEditor', controlType: 'DatePicker', format: 'ymd'}],
            dataSource: [{id: 1, workDate: '20250601'}],
        });

        editing.beginEdit(0, 1, 'workDate', 'DatePicker');
        actions.commitEdit('2025/06/08');
        assert.equal(mergedData.value[0].workDate, '20250608');
    });

    it('Time commit  — normalizes to HH:mm', () => {
        const {actions, editing, mergedData} = mountActions({
            columns: [
                {key: 'id'},
                {key: 'workTime', dataType: 'time', ntsControl: 'TimeEditor'},
            ],
            ntsControls: [{name: 'TimeEditor', controlType: 'TextBox'}],
            dataSource: [{id: 1, workTime: 'ddd'}],
        });

        editing.beginEdit(0, 1, 'workTime', 'TextBox');
        actions.commitEdit('930');
        assert.equal(mergedData.value[0].workTime, '09:30');
    });
});
