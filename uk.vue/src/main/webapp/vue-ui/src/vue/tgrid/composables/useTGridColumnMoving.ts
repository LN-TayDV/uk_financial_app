/**
 * ColumnMoving ? header DnD column reordertgrid pisAction / freinUp simplified
 */
import {ref, type Ref} from 'vue';
import {FEATURE, type TGridOptions} from '../types';
import {findFeature} from './utils';

export function useTGridColumnMoving(
    optionsRef: Ref<TGridOptions>,
    reorderColumns: (keys: string[]) => void,
) {
    const movingEnabled = () => !!findFeature(optionsRef.value.features, FEATURE.MOVING);
    const dragKey = ref<string | null>(null);

    function onHeaderDragStart(key: string, e: DragEvent): void {
        if (!movingEnabled() || !key) return;
        dragKey.value = key;
        if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', key);
        }
    }

    function onHeaderDragOver(e: DragEvent): void {
        if (!movingEnabled()) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    }

    function onHeaderDrop(targetKey: string, flatKeys: string[]): void {
        const from = dragKey.value;
        dragKey.value = null;
        if (!movingEnabled() || !from || from === targetKey) return;
        const keys = [...flatKeys];
        const fromIdx = keys.indexOf(from);
        const toIdx = keys.indexOf(targetKey);
        if (fromIdx < 0 || toIdx < 0) return;
        keys.splice(fromIdx, 1);
        keys.splice(toIdx, 0, from);
        reorderColumns(keys);
    }

    function onHeaderDragEnd(): void {
        dragKey.value = null;
    }

    return {
        movingEnabled,
        dragKey,
        onHeaderDragStart,
        onHeaderDragOver,
        onHeaderDrop,
        onHeaderDragEnd,
    };
}

export const common_ui_tgrid_composables_useTGridColumnMoving = {
    useTGridColumnMoving,
} as const;
