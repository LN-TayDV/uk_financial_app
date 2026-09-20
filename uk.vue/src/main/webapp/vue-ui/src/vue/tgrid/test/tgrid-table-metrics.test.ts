import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {assertHeaderBodyAligned, parsePixelWidth, readColgroupPixelWidths,} from '../tgrid-table-metrics';
import {installHappyDom, resetHappyDomBody} from './happy-dom-env';

function buildTable(colWidths: number[], cellTexts: string[]): HTMLTableElement {
    const table = document.createElement('table');
    table.style.width = `${colWidths.reduce((a, b) => a + b, 0)}px`;
    table.style.borderCollapse = 'collapse';

    const colgroup = document.createElement('colgroup');
    for (const w of colWidths) {
        const col = document.createElement('col');
        col.style.width = `${w}px`;
        colgroup.appendChild(col);
    }
    table.appendChild(colgroup);

    const tbody = document.createElement('tbody');
    const tr = document.createElement('tr');
    for (const text of cellTexts) {
        const td = document.createElement('td');
        td.textContent = text;
        tr.appendChild(td);
    }
    tbody.appendChild(tr);
    table.appendChild(tbody);
    return table;
}

describe('tgrid-table-metrics', () => {
    it('parsePixelWidth', () => {
        assert.equal(parsePixelWidth('96px'), 96);
        assert.equal(parsePixelWidth(''), null);
    });

    it('assertHeaderBodyAligned  â€” colgroup khá»›p', () => {
        installHappyDom();
        resetHappyDomBody();

        const header = buildTable([80, 96, 60], ['A', 'B', 'C']);
        const body = buildTable([80, 96, 60], ['1', '2', '3']);
        document.body.append(header, body);

        const report = assertHeaderBodyAligned(header, body, 2);
        assert.deepEqual(report.headerColWidths, [80, 96, 60]);
        assert.deepEqual(report.bodyColWidths, [80, 96, 60]);
        assert.equal(readColgroupPixelWidths(header).length, 3);
    });
});
