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

/** Tránh Vue proxy — cùng hành vi ref control */
function mockControlRef(): any {
    return markRaw({id: 'mock-ctrl'});
}

describe('useErrors', () => {
    beforeEach(() => {
        installErrorDomHarness();
        installNtsUkResourceMock({MsgB_1: 'Bắt buộc nhập'});
        setErrors(useErrors());
    });

    describe('pruneOrphanErrors', () => {
        it('xóa lỗi của control không còn trên DOM', () => {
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

        it('khi mọi lỗi orphan — đóng dialog', () => {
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
        it('có errors — occurs=true (điều kiện hiện NtsErrorButton)', () => {
            const vm = getErrors();
            assert.equal(vm.occurs.value, false);
            vm.addError({message: 'e', errorCode: 'E', $control: fakeControl(true)});
            assert.equal(vm.occurs.value, true);
            assert.equal(vm.displayErrors.value.length, 1);
        });

        it('control không DOM — occurs=false, không hiện c-error', () => {
            const vm = getErrors();
            vm.errors.value = [
                {message: 'orphan', errorCode: 'O', $control: mockControlRef(), messageText: 'orphan'},
            ];
            assert.equal(vm.occurs.value, false);
            assert.equal(vm.displayErrors.value.length, 0);
        });

        it('control đã gỡ khỏi DOM — occurs=false', () => {
            const vm = getErrors();
            vm.errors.value = [
                {message: 'dead', errorCode: 'D', $control: fakeControl(false), messageText: 'dead'},
            ];
            assert.equal(vm.occurs.value, false);
            assert.equal(vm.displayErrors.value.length, 0);
        });
    });

    describe('addError / dedupe', () => {
        it('cùng control + cùng message — không ghi trùng', () => {
            const vm = getErrors();
            const ctrl = fakeControl(true);
            vm.addError({message: 'plain error', errorCode: 'P', $control: ctrl});
            vm.addError({message: 'plain error', errorCode: 'P', $control: ctrl});
            assert.equal(vm.errors.value.length, 1);
        });

        it('control không DOM — không đăng ký lỗi', () => {
            const vm = getErrors();
            vm.addError({message: 'x', errorCode: 'X', $control: fakeControl(false)});
            assert.equal(vm.errors.value.length, 0);
        });
    });

    describe('remove / clear / grid', () => {
        it('removeErrorByCode — chỉ xóa đúng mã', () => {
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

        it('addCellError — cùng ô không ghi trùng', () => {
            const vm = useErrors({forGrid: true});
            const grid = mockControlRef();
            const cell = {grid, rowId: 1, columnKey: 'col1', message: 'err'};
            vm.addCellError(cell);
            vm.addCellError({...cell});
            assert.equal(vm.gridErrors.value.length, 1);
            assert.equal(vm.gridHasError(), true);
        });

        it('clearGridErrors — xóa lỗi grid và đóng dialog', async () => {
            const vm = useErrors({forGrid: true});
            vm.gridErrors.value = [{grid: mockControlRef(), rowId: 0, columnKey: 'c', message: 'e'}];
            vm.open();
            vm.clearGridErrors();
            await nextTick();
            assert.equal(vm.gridErrors.value.length, 0);
            assert.equal(vm.showDialog.value, false);
        });

        it('stashMemento / restoreFrom — khôi phục danh sách lỗi', () => {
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
