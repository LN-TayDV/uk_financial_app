import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {useTGridColumnMoving} from '../composables/useTGridColumnMoving';
import {mountGridStack} from './integration-harness';

describe('useTGridColumnMoving integration', () => {
    it('onHeaderDrop  â€” swap column order', () => {
        const stack = mountGridStack({
            features: [{name: FEATURE.MOVING}],
        });
        const keys: string[] = [];
        const moving = useTGridColumnMoving(stack.optionsRef, (k) => {
            keys.splice(0, keys.length, ...k);
            stack.columns.reorderColumns(k);
        });
        moving.onHeaderDragStart('name', {
            dataTransfer: {
                effectAllowed: '', setData() {
                }
            }
        } as any);
        const flat = stack.columns.flatFreeColumnKeys();
        moving.onHeaderDrop('dept', flat);
        assert.ok(keys.indexOf('name') > keys.indexOf('dept'));
    });

    it('moving when disabled does not drop', () => {
        const stack = mountGridStack({features: []});
        const before = stack.columns.flatFreeColumnKeys();
        const moving = useTGridColumnMoving(stack.optionsRef, (k) => stack.columns.reorderColumns(k));
        moving.onHeaderDragStart('name', {
            dataTransfer: {
                setData() {
                }
            }
        } as any);
        moving.onHeaderDrop('dept', before);
        assert.deepEqual(stack.columns.flatFreeColumnKeys(), before);
    });
});
