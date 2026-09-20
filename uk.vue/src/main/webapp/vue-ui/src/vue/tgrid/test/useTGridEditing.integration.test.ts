import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CONTROL_TYPE} from '../control-types';
import {useTGridEditing} from '../composables/useTGridEditing';

describe('useTGridEditing integration', () => {
    it('tryBeginEdit  â€” ComboBox click opens edit immediately', () => {
        const editing = useTGridEditing();
        const ok = editing.tryBeginEdit(0, '1', 'dept', CONTROL_TYPE.COMBOBOX, false);
        assert.equal(ok, true);
        assert.equal(editing.isEditing('1', 'dept'), true);
    });

    it('tryBeginEdit  â€” TextBox begin edit only when selected', () => {
        const editing = useTGridEditing();
        assert.equal(editing.tryBeginEdit(0, '1', 'name', CONTROL_TYPE.TEXTBOX, false), false);
        assert.equal(editing.tryBeginEdit(0, '1', 'name', CONTROL_TYPE.TEXTBOX, true), true);
        assert.equal(editing.isEditing('1', 'name'), true);
    });

    it('endEdit  â€” activeEditor clear', () => {
        const editing = useTGridEditing();
        editing.beginEdit(1, '2', 'amount', CONTROL_TYPE.TEXTBOX);
        editing.endEdit();
        assert.equal(editing.activeEditor.value, null);
    });

    it('DatePicker  â€” beginEdit keep editor during guard period', () => {
        const editing = useTGridEditing();
        editing.beginEdit(0, '1', 'date', CONTROL_TYPE.DATE_PICKER);
        assert.equal(editing.isEditing('1', 'date'), true);
        editing.tryBeginEdit(0, '1', 'date', CONTROL_TYPE.DATE_PICKER, false);
        assert.equal(editing.isEditing('1', 'date'), true);
    });
});
