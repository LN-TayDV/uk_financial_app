import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CONTROL_TYPE} from '../control-types';
import {eventDomElement} from '../dom-ref';
import {useTGridEditing} from '../composables/useTGridEditing';
import {setupMinimalDom} from './dom-harness';

describe('useTGridEditing DOM', () => {
    it('eventDomElement  â€” text node resolves to parent for closest()', () => {
        setupMinimalDom();
        const dropdown = document.createElement('div');
        dropdown.className = 'mcombo-dropdown';
        const text = document.createTextNode('Inactive');
        dropdown.appendChild(text);
        const el = eventDomElement(text);
        assert.ok(el);
        assert.ok(el!.closest('.mcombo-dropdown'));
    });

    it('document endEdit  â€” ignores mousedown on text inside mcombo-dropdown', async () => {
        setupMinimalDom();
        const editing = useTGridEditing();
        let ended = 0;
        editing.beginEdit(0, '1', 'status', CONTROL_TYPE.COMBOBOX);
        editing.attachDocumentEndEdit(() => {
            ended += 1;
        });

        const dropdown = document.createElement('div');
        dropdown.className = 'mcombo-dropdown';
        const text = document.createTextNode('Active');
        dropdown.appendChild(text);
        document.body.appendChild(dropdown);

        await new Promise((r) => setTimeout(r, 250));

        const event = new MouseEvent('mousedown', {bubbles: true});
        Object.defineProperty(event, 'target', {value: text, configurable: true});
        document.dispatchEvent(event);

        assert.equal(ended, 0);
        assert.ok(editing.isEditing('1', 'status'));

        editing.detachDocumentEndEdit();
    });

    it('document endEdit  â€” ignores mousedown on padding inside active date cell td', async () => {
        setupMinimalDom();
        const editing = useTGridEditing();
        let ended = 0;
        editing.beginEdit(0, '1', 'date', CONTROL_TYPE.DATE_PICKER);
        editing.attachDocumentEndEdit(() => {
            ended += 1;
        });

        const td = document.createElement('td');
        td.className = 'mcell';
        td.setAttribute('data-tg-col-key', 'date');
        td.setAttribute('data-tg-row-id', '1');
        document.body.appendChild(td);

        await new Promise((r) => setTimeout(r, 650));

        const event = new MouseEvent('mousedown', {bubbles: true});
        Object.defineProperty(event, 'target', {value: td, configurable: true});
        document.dispatchEvent(event);

        assert.equal(ended, 0);
        assert.ok(editing.isEditing('1', 'date'));

        editing.detachDocumentEndEdit();
    });

    it('document endEdit  â€” closes edit on outside mousedown', async () => {
        setupMinimalDom();
        const editing = useTGridEditing();
        let ended = 0;
        editing.beginEdit(0, '1', 'status', CONTROL_TYPE.COMBOBOX);
        editing.attachDocumentEndEdit(() => {
            ended += 1;
        });

        const outside = document.createElement('div');
        outside.className = 'outside-grid';
        document.body.appendChild(outside);

        await new Promise((r) => setTimeout(r, 250));

        const event = new MouseEvent('mousedown', {bubbles: true});
        Object.defineProperty(event, 'target', {value: outside, configurable: true});
        document.dispatchEvent(event);

        assert.equal(ended, 1);
        editing.detachDocumentEndEdit();
    });
});
