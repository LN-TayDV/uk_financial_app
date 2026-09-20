/**
 * Chuá»—i UI máº·c Ä‘á»‹nh â€” uk.vue phá»¥c vá»¥ ngÆ°á»i Viá»‡t (fallback khi chÆ°a cÃ³ i18n DB).
 */
export const viLocale = {
    datepicker: {
        formatMonthYear(month1Based: number, year: number): string {
            return `ThÃ¡ng ${month1Based} NÄƒm ${year}`;
        },
        formatYear(year: number, fiscal = false): string {
            return fiscal ? `NÄƒm tÃ i chÃ­nh ${year}` : `NÄƒm ${year}`;
        },
        formatYearRange(startYear: number, endYear: number): string {
            return `${startYear} â€“ ${endYear}`;
        },
        /** Prefix trong Ã´ year / fiscalYear (Ä‘á»c trÃ¡i â†’ pháº£i: NÄƒm 2027) */
        yearSuffix: 'NÄƒm',
        fiscalYearSuffix: 'NÄƒm tÃ i chÃ­nh',
        today: 'HÃ´m nay',
        clear: 'XÃ³a',
        prev: 'â€¹',
        next: 'â€º',
    },
    dateRange: {
        label: 'Khoáº£ng ngÃ y',
        start: 'báº¯t Ä‘áº§u',
        end: 'káº¿t thÃºc',
        input: 'Nháº­p liá»‡u',
        startDate: 'NgÃ y báº¯t Ä‘áº§u',
        endDate: 'NgÃ y káº¿t thÃºc',
        rangeSeparator: '~',
        maxRangeExceeded(max: number, unitLabel: string): string {
            return `Khoáº£ng thá»i gian tá»‘i Ä‘a lÃ  ${max} ${unitLabel}`;
        },
    },
    rangeUnits: {
        years: 'nÄƒm',
        months: 'thÃ¡ng',
        days: 'ngÃ y',
        weeks: 'tuáº§n',
        hours: 'giá»',
    } as Record<string, string>,
    errors: {
        available: 'CÃ³ lá»—i',
        dialogTitle: 'Danh sÃ¡ch lá»—i',
        messageColumn: 'Ná»™i dung',
        codeColumn: 'MÃ£ lá»—i',
        undefinedCode: 'MÃ£ khÃ´ng xÃ¡c Ä‘á»‹nh',
    },
    common: {
        search: 'TÃ¬m kiáº¿m',
        filter: 'Lá»c',
        close: 'ÄÃ³ng',
        confirm: 'XÃ¡c nháº­n',
        cancel: 'Há»§y',
        apply: 'Ãp dá»¥ng',
        browse: 'Chá»n tá»‡p',
        logout: 'ÄÄƒng xuáº¥t',
        legend: 'ChÃº thÃ­ch',
        fileName: 'TÃªn tá»‡p',
        page: 'Trang',
        month: 'ThÃ¡ng',
        day: 'NgÃ y',
        name: 'TÃªn',
        codeAndNameSearch: 'TÃ¬m theo mÃ£ hoáº·c tÃªn...',
        otherColors: 'MÃ u khÃ¡c',
        hide: 'áº¨n',
        pdfCorrupt: 'Tá»‡p bá»‹ há»ng hoáº·c khÃ´ng Ä‘Ãºng Ä‘á»‹nh dáº¡ng PDF.',
        imageBrowse: 'Chá»n áº£nh',
        cropSelectArea: 'Chá»n vÃ¹ng hiá»ƒn thá»‹',
        cropApplyMain: 'Ãp dá»¥ng vÃ¹ng chá»n lÃ m hiá»ƒn thá»‹ chÃ­nh',
        cropDragHint: 'KÃ©o Ä‘á»ƒ thay Ä‘á»•i vÃ¹ng',
        formatTimeWithDay(days: number, hours: string, minutes: string): string {
            if (days > 0) return `${days} ngÃ y ${hours}:${minutes}`;
            return `${hours}:${minutes}`;
        },
        formatYearLabel(year: number): string {
            return `NÄƒm ${year}`;
        },
        formatDayLabel(day: number): string {
            return `NgÃ y ${day}`;
        },
        /** monthDays model (315 = 15/03) â†’ ngÃ y 15 thÃ¡ng 3 */
        formatMonthDaysLong(value: number): string {
            const n = Number(value);
            if (!n) return '';
            const month = Math.floor(n / 100);
            const day = n % 100;
            if (!month || !day) return '';
            return `ngÃ y ${day} thÃ¡ng ${month}`;
        },
        /** monthDays model â†’ dd/MM (chá»‰ ngÃ y/thÃ¡ng, khÃ´ng nÄƒm) */
        formatMonthDaysShort(value: number): string {
            const n = Number(value);
            if (!n) return '';
            const month = Math.floor(n / 100);
            const day = n % 100;
            if (!month || !day) return '';
            return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
        },
        monthNames: [
            'ThÃ¡ng 1',
            'ThÃ¡ng 2',
            'ThÃ¡ng 3',
            'ThÃ¡ng 4',
            'ThÃ¡ng 5',
            'ThÃ¡ng 6',
            'ThÃ¡ng 7',
            'ThÃ¡ng 8',
            'ThÃ¡ng 9',
            'ThÃ¡ng 10',
            'ThÃ¡ng 11',
            'ThÃ¡ng 12',
        ] as const,
    },
    navigation: {
        defaultMenu: 'Danh má»¥c',
    },
    search: {
        targetNotFound: 'KhÃ´ng tÃ¬m tháº¥y Ä‘á»‘i tÆ°á»£ng',
    },
    time: {
        invalidFormat: 'Äá»‹nh dáº¡ng khÃ´ng há»£p lá»‡',
        /** Hiá»ƒn thá»‹ ngÆ°á»i dÃ¹ng (Ã´ nháº­p, lá»‹ch) */
        displayDate: 'DD/MM/YYYY',
        /** LÆ°u model / API â€” tÆ°Æ¡ng thÃ­ch legacy */
        valueDate: 'YYYY/MM/DD',
        /** ThÃ¡ng/nÄƒm â€” hiá»ƒn thá»‹ MM/yyyy (Ä‘á»c trÃ¡i â†’ pháº£i) */
        displayYearMonth: 'MM/YYYY',
        /** ThÃ¡ng/nÄƒm â€” model */
        valueYearMonth: 'YYYY/MM',
        displayDateTime: 'DD/MM/YYYY HH:mm',
        defaultDisplayPattern: 'dd/MM/yyyy HH:mm:ss',
        weekdaysFull: [
            'Chá»§ nháº­t',
            'Thá»© hai',
            'Thá»© ba',
            'Thá»© tÆ°',
            'Thá»© nÄƒm',
            'Thá»© sÃ¡u',
            'Thá»© báº£y',
        ] as const,
        weekdaysShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] as const,
        /** yearMonth sá»‘ (202606) â†’ MM/yyyy */
        formatYearMonthNumeric(yearMonth: number): string {
            const n = parseInt(String(yearMonth), 10);
            const year = Math.floor(n / 100);
            const month = n % 100;
            const mm = String(month).padStart(2, '0');
            return `${mm}/${year}`;
        },
        /** NhÃ£n thÃ¡ng/nÄƒm Ä‘á»c Ä‘Æ°á»£c (picker yearmonth) */
        formatYearMonthLabel(month1Based: number, year: number): string {
            return `ThÃ¡ng ${month1Based}/${year}`;
        },
        /** GhÃ©p nhÃ£n ca (NgÃ y sau 8:00) â€” cÃ³ khoáº£ng tráº¯ng chuáº©n tiáº¿ng Viá»‡t */
        formatDayAttrWithClock(dayAttrLabel: string, clock: string): string {
            return dayAttrLabel ? `${dayAttrLabel} ${clock}` : clock;
        },
    },
    number: {
        /** Chuáº©n VN: 1.234.567 */
        groupSeparator: '.',
        /** Chuáº©n VN: 12,5 */
        decimalSeparator: ',',
    },
    japanEra: {
        formatYear(empire: string, year: number): string {
            return `${empire} nÄƒm ${year}`;
        },
        formatYearMonth(empire: string, year: number, month: number): string {
            return `${empire} nÄƒm ${year} thÃ¡ng ${month}`;
        },
        formatDate(empire: string, year: number, month: number, day: number): string {
            return `${empire} nÄƒm ${year} thÃ¡ng ${month} ngÃ y ${day}`;
        },
    },
    runtime: {
        jqueryLoadFailed: 'KhÃ´ng táº£i Ä‘Æ°á»£c jQuery',
        jqueryUiLoadFailed:
            'KhÃ´ng táº£i Ä‘Æ°á»£c jQuery UI (thiáº¿u widget sortable â€” kiá»ƒm tra /lib/generic/jqueryui/jquery-ui.min.js)',
        i18nLoadFailed(url: string): string {
            return `KhÃ´ng táº£i Ä‘Æ°á»£c tÃ i nguyÃªn i18n: ${url}`;
        },
    },
    fileUpload: {
        maxSizeExceeded(mb: number): string {
            return `KÃ­ch thÆ°á»›c tá»‡p vÆ°á»£t quÃ¡ ${mb} MB`;
        },
    },
    pdf: {
        fileNotFound(ids: string): string {
            return `KhÃ´ng tÃ¬m tháº¥y tá»‡p cÃ³ mÃ£ "${ids}"`;
        },
    },
    dayAttr: {
        previousDay: 'NgÃ y trÆ°á»›c',
        presentDay: 'CÃ¹ng ngÃ y',
        nextDay: 'NgÃ y sau',
        twoDaysLater: 'Hai ngÃ y sau',
    },
    constraint: {
        halfWidth: 'Ná»­a chiá»u (ASCII)',
        fullWidth: 'ToÃ n chiá»u (Unicode)',
        alphaNumeric: 'Chá»¯ vÃ  sá»‘ Latin',
        alphabet: 'Chá»¯ cÃ¡i Latin',
        numeric: 'Chá»‰ chá»¯ sá»‘',
        kana: 'Katakana (nháº­p liá»‡u Nháº­t)',
        halfInt: 'Sá»‘ nguyÃªn hoáº·c bÆ°á»›c 0,5',
        maxCharsSuffix(max: number): string {
            return `, tá»‘i Ä‘a ${max} kÃ½ tá»±`;
        },
    },
    formLabel: {
        /** NhÃ£n báº¯t buá»™c â€” tÆ°Æ¡ng Ä‘Æ°Æ¡ng Required / ï¼ˆå¿…é ˆï¼‰ */
        requiredMark: '(Báº¯t buá»™c)',
    },
    colorPicker: {
        otherColors: 'MÃ u khÃ¡c',
        hide: 'áº¨n',
        decide: 'XÃ¡c nháº­n',
        cancel: 'Há»§y',
    },
} as const;

/** Chrome UI â€” luÃ´n dÃ¹ng tiáº¿ng Viá»‡t (trÃ¡nh fallback ja tá»« BE khi chÆ°a cÃ³ báº£n vi). */
export function getViUiText(_resourceId: string, viText: string): string {
    return viText;
}

export const common_ui_locale_vi = {viLocale, getViUiText} as const;
