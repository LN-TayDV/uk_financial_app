/**
 * Tương đương swaplist-ko-ext ListItemTransporter
 */
import type {SwapListRow} from './swap-list-logic';

export type {SwapListRow} from './swap-list-logic';
export type TransporterRow = SwapListRow;

export class SwapListTransporter {
    startAt = '';
    direction = '';
    primaryKey = '';
    targetIds: (string | number)[] = [];
    adjacentIncomeId: string | number = null as unknown as string | number;
    outcomeIndex = 0;
    incomeIndex = 0;
    private firstList: TransporterRow[];
    private secondList: TransporterRow[];

    constructor(firstList: TransporterRow[], secondList: TransporterRow[]) {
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

    target(targetIds: (string | number)[]): this {
        this.targetIds = targetIds;
        return this;
    }

    toAdjacent(adjId: string | number | null): this {
        this.adjacentIncomeId = adjId == null ? 'ceil' as const : adjId;
        return this;
    }

    indexOf(list: TransporterRow[], targetId: string | number): number {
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

    getFirst(): TransporterRow[] {
        return this.firstList;
    }

    getSecond(): TransporterRow[] {
        return this.secondList;
    }

    setFirst(first: TransporterRow[]): void {
        this.firstList = first;
    }

    setSecond(second: TransporterRow[]): void {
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

    private move(src: TransporterRow[], dest: TransporterRow[], moveAll: boolean): void {
        if (moveAll) {
            dest.push(...src);
            src.splice(0, src.length);
            return;
        }
        for (let i = 0; i < this.targetIds.length; i++) {
            this.outcomeIndex = this.indexOf(src, this.targetIds[i]);
            if (this.outcomeIndex === -1) return;
            const target = src.splice(this.outcomeIndex, 1);
            this.incomeIndex = this.indexOf(dest, this.adjacentIncomeId as string | number) + 1;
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

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_controls_lists_swapListTransport = {
    SwapListTransporter,
} as const;
