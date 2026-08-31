import type {TGridColumn} from './types';

/** v.synthesizeHeaders / peelStruct equivalent */
export function synthesizeHeaderLevels(columns: TGridColumn[]): Record<number, TGridColumn[]> {
    const level: Record<number, TGridColumn[]> = {};

    const peel = (cols: TGridColumn[], currentLevel: number) => {
        let colspan = 0;
        let noGroup = 0;
        for (const col of cols) {
            const cloned = {...col};
            let colCount = 0;
            if (col.group?.length) {
                colCount = col.group.length;
                noGroup++;
                const ret = peel(col.group, currentLevel + 1);
                if (ret != null) cloned.colspan = colCount + ret;
                else cloned.colspan = colCount;
            }
            if (!level[currentLevel]) level[currentLevel] = [];
            level[currentLevel].push(cloned);
            colspan += colCount || 1;
        }
        return colspan !== 0 ? colspan - noGroup : undefined;
    };

    peel(columns, 0);
    const rowCount = Object.keys(level).length;
    if (rowCount > 1) {
        for (const key of Object.keys(level)) {
            for (const col of level[Number(key)]) {
                if (col.colspan == null) {
                    col.rowspan = rowCount - Number(key);
                }
            }
        }
    }
    return level;
}

export function flattenColumns(columns: TGridColumn[]): TGridColumn[] {
    const out: TGridColumn[] = [];
    for (const c of columns) {
        if (c.group?.length) out.push(...c.group);
        else out.push(c);
    }
    return out.filter((c) => !c.hidden);
}

export function partitionFixedColumns(
    columns: TGridColumn[],
    fixedKeys: Set<string>,
): [TGridColumn[], TGridColumn[]] {
    const fixed: TGridColumn[] = [];
    const free: TGridColumn[] = [];
    for (const c of columns) {
        if (c.group?.length) {
            const gFixed = c.group.filter((g) => fixedKeys.has(g.key));
            const gFree = c.group.filter((g) => !fixedKeys.has(g.key));
            if (gFixed.length) fixed.push({...c, group: gFixed});
            if (gFree.length) free.push({...c, group: gFree});
        } else if (fixedKeys.has(c.key)) fixed.push(c);
        else free.push(c);
    }
    return [fixed, free];
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_synthesize_headers = {
    flattenColumns,
    partitionFixedColumns,
    synthesizeHeaderLevels,
} as const;
