import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';
import {markRaw, nextTick} from 'vue';

import {installNtsUkResourceMock} from '../../../test/test-harness';
import {getErrors, setErrors, useErrors} from '../useErrors';

class FakeHTMLElement {
    dataset: Record<string, string> = {};
    connected = true;

    closest(): null {
        return null;
    }
}

function installErrorDomHarness(): void {
    const g = globalThis as any;
    g.HTMLElement = FakeHTMLElement;
    g.document = {
        body: {
            contains: (node: { connected?: boolean }) => node?.connected === true,
        },
        querySelectorAll: () => [],
    };
}

function fakeControl(connected = true): FakeHTMLElement {
    const el = new FakeHTMLElement();
    el.connected = connected;
    return el;
}

/** TrÃ¡nh Vue proxy â€” cÃ¹ng hÃ nh vi ref control */
function mockControlRef(): any {
    return markRaw({id: 'mock-ctrl'});
}

describe('useErrors', () => {
    beforeEach(() => {
        installErrorDomHarness();
        installNtsUkResourceMock({MsgB_1: 'Báº¯t buá»™c nháº­p'});
        setErrors(useErrors());
    });

    describe('pruneOrphanErrors', () => {
        it('xÃ³a lá»—i cá»§a control khÃ´ng cÃ²n trÃªn DOM', () => {
            const vm = getErrors();
            const alive = fakeControl(true);
            const dead = fakeControl(false);

            vm.errors.value = [
                {message: 'alive', errorCode: 'A', $control: alive, messageText: 'alive'},
                {message: 'dead', errorCode: 'B', $control: dead, messageText: 'dead'},
            ];

            assert.equal(vm.errors.value.length, 2);
            vm.pruneOrphanErrors();
            assert.equal(vm.errors.value.length, 1);
            assert.equal(vm.errors.value[0]?.errorCode, 'A');
        });

        it('khi má»i lá»—i orphan â€” Ä‘Ã³ng dialog', () => {
            const vm = getErrors();
            vm.errors.value = [
                {message: 'x', errorCode: 'X', $control: fakeControl(false), messageText: 'x'},
            ];
            vm.open();
            assert.equal(vm.showDialog.value, true);

            vm.pruneOrphanErrors();
            assert.equal(vm.errors.value.length, 0);
            assert.equal(vm.showDialog.value, false);
            assert.equal(vm.occurs.value, false);
        });
    });

    describe('occurs', () => {
        it('cÃ³ errors â€” occurs=true (Ä‘iá»u kiá»‡n hiá»‡n NtsErrorButton)', () => {
            const vm = getErrors();
            assert.equal(vm.occurs.value, false);
            vm.addError({message: 'e', errorCode: 'E', $control: fakeControl(true)});
            assert.equal(vm.occurs.value, true);
            assert.equal(vm.displayErrors.value.length, 1);
        });

        it('control khÃ´ng DOM â€” occurs=false, khÃ´ng hiá»‡n c-error', () => {
            const vm = getErrors();
            vm.errors.value = [
                {message: 'orphan', errorCode: 'O', $control: mockControlRef(), messageText: 'orphan'},
            ];
            assert.equal(vm.occurs.value, false);
            assert.equal(vm.displayErrors.value.length, 0);
        });

        it('control Ä‘Ã£ gá»¡ khá»i DOM â€” occurs=false', () => {
            const vm = getErrors();
            vm.errors.value = [
                {message: 'dead', errorCode: 'D', $control: fakeControl(false), messageText: 'dead'},
            ];
            assert.equal(vm.occurs.value, false);
            assert.equal(vm.displayErrors.value.length, 0);
        });
    });

    describe('addError / dedupe', () => {
        it('cÃ¹ng control + cÃ¹ng message â€” khÃ´ng ghi trÃ¹ng', () => {
            const vm = getErrors();
            const ctrl = fakeControl(true);
            vm.addError({message: 'plain error', errorCode: 'P', $control: ctrl});
            vm.addError({message: 'plain error', errorCode: 'P', $control: ctrl});
            assert.equal(vm.errors.value.length, 1);
        });

        it('control khÃ´ng DOM â€” khÃ´ng Ä‘Äƒng kÃ½ lá»—i', () => {
            const vm = getErrors();
            vm.addError({message: 'x', errorCode: 'X', $control: fakeControl(false)});
            assert.equal(vm.errors.value.length, 0);
        });
    });

    describe('remove / clear / grid', () => {
        it('removeErrorByCode â€” chá»‰ xÃ³a Ä‘Ãºng mÃ£', () => {
            const vm = getErrors();
            const ctrl = mockControlRef();
            vm.errors.value = [
                {$control: ctrl, message: 'a', errorCode: 'A', messageText: 'a'},
                {$control: ctrl, message: 'b', errorCode: 'B', messageText: 'b'},
            ];
            vm.removeErrorByCode(ctrl, 'A');
            assert.equal(vm.errors.value.length, 1);
            assert.equal(vm.errors.value[0]?.errorCode, 'B');
        });

        it('addCellError â€” cÃ¹ng Ã´ khÃ´ng ghi trÃ¹ng', () => {
            const vm = useErrors({forGrid: true});
            const grid = mockControlRef();
            const cell = {grid, rowId: 1, columnKey: 'col1', message: 'err'};
            vm.addCellError(cell);
            vm.addCellError({...cell});
            assert.equal(vm.gridErrors.value.length, 1);
            assert.equal(vm.gridHasError(), true);
        });

        it('clearGridErrors â€” xÃ³a lá»—i grid vÃ  Ä‘Ã³ng dialog', async () => {
            const vm = useErrors({forGrid: true});
            vm.gridErrors.value = [{grid: mockControlRef(), rowId: 0, columnKey: 'c', message: 'e'}];
            vm.open();
            vm.clearGridErrors();
            await nextTick();
            assert.equal(vm.gridErrors.value.length, 0);
            assert.equal(vm.showDialog.value, false);
        });

        it('stashMemento / restoreFrom â€” khÃ´i phá»¥c danh sÃ¡ch lá»—i', () => {
            const vm = getErrors();
            const ctrl = fakeControl(true);
            vm.errors.value = [{$control: ctrl, message: 'm', errorCode: 'M', messageText: 'm'}];
            const memento = vm.stashMemento();
            assert.equal(vm.errors.value.length, 0);
            vm.restoreFrom(memento);
            assert.equal(vm.errors.value.length, 1);
            assert.equal(vm.errors.value[0]?.errorCode, 'M');
        });
    });
});
