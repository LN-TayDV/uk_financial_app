/**
 * Lá»‹ch niÃªn hiá»‡u Nháº­t â€” port base.web (dÃ¹ng __viewContext.env.japaneseEras)
 */
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import {viLocale} from '@/locale/vi';
import {getViewContext} from '../view-context';
import {isNullOrEmpty} from '../util/object';

dayjs.extend(utc);
dayjs.extend(customParseFormat);
dayjs.extend(isSameOrBefore);

/** customParseFormat â€” há»— trá»£ nhiá»u format (bá»• sung type dayjs) */
function parseUtc(value: string, format: string | string[]) {
    return dayjs.utc(value, format as string);
}

export class JapanYear {
    constructor(public empire: string, public year: number) {
    }

    getEmpire() {
        return this.empire;
    }

    getYear() {
        return this.year;
    }

    toString() {
        return viLocale.japanEra.formatYear(this.empire, this.year);
    }
}

export class JapanYearMonth extends JapanYear {
    constructor(empire: string, year: number, public month: number) {
        super(empire, year);
    }

    override toString() {
        return viLocale.japanEra.formatYearMonth(this.empire, this.year, this.month);
    }
}

export class JapanDate extends JapanYearMonth {
    constructor(empire: string, year: number, month: number, public date: number) {
        super(empire, year, month);
    }

    override toString() {
        return viLocale.japanEra.formatDate(this.empire, this.year, this.month, this.date);
    }
}

interface JapaneseEra {
    name: string;
    symbol?: string;
    start: string;
    end: string;
}

function getEras(): JapaneseEra[] {
    const env = (getViewContext() as { env?: { japaneseEras?: JapaneseEra[] } }).env;
    return env?.japaneseEras ?? [];
}

function getCorrespondingMoment(value: any) {
    let v = String(value);
    let dateString: string;
    if (v.length <= 4) {
        dateString = `${v}1231`;
    } else if (v.length <= 7) {
        const m = parseUtc(v, ['YYYY/M', 'YYYY-M', 'YYYYMM']);
        const month = m.month() + 1;
        dateString = `${m.year()}${month >= 10 ? month : `0${month}`}${m.daysInMonth()}`;
    } else {
        dateString = v;
    }
    return parseUtc(dateString, ['YYYY/M/D', 'YYYY-M-D', 'YYYYMMDD']);
}

function getEmpire(momentObject: dayjs.Dayjs): JapaneseEra | null {
    const eras = getEras();
    const found = eras.find((empire) => {
        const startEra = dayjs.utc(empire.start);
        const endEraYear = dayjs.utc(empire.end);
        return startEra.isSameOrBefore(momentObject) && momentObject.isSameOrBefore(endEraYear);
    });
    return found ?? null;
}

export function dateInJapanEmpire(value: any): JapanDate | undefined {
    if (isNullOrEmpty(value) || String(value).length <= 7) return undefined;
    const correspondingMoment = getCorrespondingMoment(value);
    const empire = getEmpire(correspondingMoment);
    if (!empire) return undefined;
    const japanYearNumber =
        correspondingMoment.year() - dayjs.utc(empire.start).year() + 1;
    return new JapanDate(
        empire.name,
        japanYearNumber,
        correspondingMoment.month() + 1,
        correspondingMoment.date(),
    );
}

export function convertJapaneseDateToGlobal(japaneseDate: string): string {
    const inputDate = japaneseDate;
    const eras = getEras();
    for (const era of eras) {
        const symbols = [era.name, era.symbol].filter(Boolean) as string[];
        for (const sym of symbols) {
            if (inputDate.indexOf(sym) >= 0) {
                const endIdx = inputDate.indexOf(sym) + sym.length;
                const startEraDate = dayjs(era.start, 'YYYY-MM-DD');
                const inputEraDate = inputDate.substring(endIdx);
                const tempEra = parseUtc(inputEraDate, ['YYMMDD', 'YY/MM/DD', 'YY/M/DD']);
                if (tempEra.isValid()) {
                    return startEraDate
                        .add(parseInt(tempEra.format('YY'), 10) - 1, 'year')
                        .month(tempEra.month())
                        .date(tempEra.date())
                        .format('YYYY/MM/DD');
                }
            }
        }
    }
    return japaneseDate;
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_time_japan_era = {
    JapanDate,
    JapanYear,
    JapanYearMonth,
    convertJapaneseDateToGlobal,
    dateInJapanEmpire,
} as const;
