/**
 * T??ng ???ng swaplist-ko-ext ListItemTransporter
 */
export class SwapListTransporter {
    startAt = '';
    direction = '';
    primaryKey = '';
    targetIds: any[] = [];
    adjacentIncomeId: any = null;
    outcomeIndex = 0;
    incomeIndex = 0;
    private firstList: Record<string, any>[];
    private secondList: Record<string, any>[];

    constructor(firstList: Record<string, any>[], secondList: Record<string, any>[]) {
        this.firstList = firstList;
        this.secondList = secondList;
    }

    at(startAt: 'first' | 'second'): this {
        this.startAt = startAt;
        return this;
    }

    directTo(direction: 'first' | 'second'): this {
        this.direction = direction;
        return this;
    }

    primary(primaryKey: string): this {
        this.primaryKey = primaryKey;
        return this;
    }

    target(targetIds: any[]): this {
        this.targetIds = targetIds;
        return this;
    }

    toAdjacent(adjId: any): this {
        this.adjacentIncomeId = adjId == null ? 'ceil' : adjId;
        return this;
    }

    indexOf(list: Record<string, any>[], targetId: any): number {
        return list.findIndex((elm) => String(elm[this.primaryKey]) === String(targetId));
    }

    update(moveAll = false): void {
        switch (this.determineDirection()) {
            case 'firstToSecond':
                this.move(this.firstList, this.secondList, moveAll);
                break;
            case 'secondToFirst':
                this.move(this.secondList, this.firstList, moveAll);
                break;
            case 'insideFirst':
                this.move(this.firstList, this.firstList, moveAll);
                break;
            case 'insideSecond':
                this.move(this.secondList, this.secondList, moveAll);
                break;
            default:
                break;
        }
    }

    getFirst(): Record<string, any>[] {
        return this.firstList;
    }

    getSecond(): Record<string, any>[] {
        return this.secondList;
    }

    setFirst(first: Record<string, any>[]): void {
        this.firstList = first;
    }

    setSecond(second: Record<string, any>[]): void {
        this.secondList = second;
    }

    private determineDirection(): string {
        const s = this.startAt.toLowerCase();
        const d = this.direction.toLowerCase();
        if (s !== d && d === 'second') return 'firstToSecond';
        if (s !== d && d === 'first') return 'secondToFirst';
        if (s === d && d === 'first') return 'insideFirst';
        return 'insideSecond';
    }

    private move(src: Record<string, any>[], dest: Record<string, any>[], moveAll: boolean): void {
        if (moveAll) {
            dest.push(...src);
            src.splice(0, src.length);
            return;
        }
        for (let i = 0; i < this.targetIds.length; i++) {
            this.outcomeIndex = this.indexOf(src, this.targetIds[i]);
            if (this.outcomeIndex === -1) return;
            const target = src.splice(this.outcomeIndex, 1);
            this.incomeIndex = this.indexOf(dest, this.adjacentIncomeId) + 1;
            if (this.incomeIndex === 0) {
                if (this.adjacentIncomeId === 'ceil') this.incomeIndex = 0;
                else if (target[0] !== undefined) {
                    src.splice(this.outcomeIndex, 0, target[0]);
                    return;
                }
            }
            dest.splice(this.incomeIndex + i, 0, target[0]);
        }
    }
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_controls_lists_swapListTransport = {
    SwapListTransporter,
} as const;
