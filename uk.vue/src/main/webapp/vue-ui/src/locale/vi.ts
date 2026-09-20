/**
 * Chuỗi UI mặc định — uk.vue phục vụ người Việt (fallback khi chưa có i18n DB).
 */
export const viLocale = {
    datepicker: {
        formatMonthYear(month1Based: number, year: number): string {
            return `Tháng ${month1Based} Năm ${year}`;
        },
        formatYear(year: number, fiscal = false): string {
            return fiscal ? `Năm tài chính ${year}` : `Năm ${year}`;
        },
        formatYearRange(startYear: number, endYear: number): string {
            return `${startYear} – ${endYear}`;
        },
        /** Prefix trọng ô year / fiscalYear (đọc trái → phải: Năm 2027) */
        yearSuffix: 'Năm',
        fiscalYearSuffix: 'Năm tài chính',
        today: 'Hôm nay',
        clear: 'Xóa',
        prev: '‹',
        next: '›',
    },
    dateRange: {
        label: 'Khoảng ngày',
        start: 'bắt đầu',
        end: 'kết thúc',
        input: 'Nhập liệu',
        startDate: 'Ngày bắt đầu',
        endDate: 'Ngày kết thúc',
        rangeSeparator: '~',
        maxRangeExceeded(max: number, unitLabel: string): string {
            return `Khoảng thời gian tối đa là ${max} ${unitLabel}`;
        },
    },
    rangeUnits: {
        years: 'năm',
        months: 'tháng',
        days: 'ngày',
        weeks: 'tuần',
        hours: 'giờ',
    } as Record<string, string>,
    errors: {
        available: 'Có lỗi',
        dialogTitle: 'Danh sách lỗi',
        messageColumn: 'Nội dung',
        codeColumn: 'Mã lỗi',
        undefinedCode: 'Mã không xác định',
    },
    common: {
        search: 'Tìm kiếm',
        filter: 'Lọc',
        close: 'Đóng',
        confirm: 'Xác nhận',
        cancel: 'Hủy',
        apply: 'Áp dụng',
        browse: 'Chọn tệp',
        logout: 'Đăng xuất',
        legend: 'Chú thích',
        fileName: 'Tên tệp',
        page: 'Trang',
        month: 'Tháng',
        day: 'Ngày',
        name: 'Tên',
        codeAndNameSearch: 'Tìm theo mã hoặc tên...',
        otherColors: 'Màu khác',
        hide: 'Ẩn',
        pdfCorrupt: 'Tệp bị hỏng hoặc không đúng định dạng PDF.',
        imageBrowse: 'Chọn ảnh',
        cropSelectArea: 'Chọn vùng hiển thị',
        cropApplyMain: 'Áp dụng vùng chọn làm hiển thị chính',
        cropDragHint: 'Kéo để thay đổi vùng',
        formatTimeWithDay(days: number, hours: string, minutes: string): string {
            if (days > 0) return `${days} ngày ${hours}:${minutes}`;
            return `${hours}:${minutes}`;
        },
        formatYearLabel(year: number): string {
            return `Năm ${year}`;
        },
        formatDayLabel(day: number): string {
            return `Ngày ${day}`;
        },
        /** monthDays model (315 = 15/03) → ngày 15 tháng 3 */
        formatMonthDaysLong(value: number): string {
            const n = Number(value);
            if (!n) return '';
            const month = Math.floor(n / 100);
            const day = n % 100;
            if (!month || !day) return '';
            return `ngày ${day} tháng ${month}`;
        },
        /** monthDays model → dd/MM (chỉ ngày/tháng, không năm) */
        formatMonthDaysShort(value: number): string {
            const n = Number(value);
            if (!n) return '';
            const month = Math.floor(n / 100);
            const day = n % 100;
            if (!month || !day) return '';
            return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
        },
        monthNames: [
            'Tháng 1',
            'Tháng 2',
            'Tháng 3',
            'Tháng 4',
            'Tháng 5',
            'Tháng 6',
            'Tháng 7',
            'Tháng 8',
            'Tháng 9',
            'Tháng 10',
            'Tháng 11',
            'Tháng 12',
        ] as const,
    },
    navigation: {
        defaultMenu: 'Danh mục',
    },
    search: {
        targetNotFound: 'Không tìm thấy đối tượng',
    },
    time: {
        invalidFormat: 'Định dạng không hợp lệ',
        /** Hiển thị người dùng (ô nhập, lịch) */
        displayDate: 'DD/MM/YYYY',
        /** Lưu model / API — tương thích legacy */
        valueDate: 'YYYY/MM/DD',
        /** Tháng/năm — hiển thị MM/yyyy (đọc trái → phải) */
        displayYearMonth: 'MM/YYYY',
        /** Tháng/năm — model */
        valueYearMonth: 'YYYY/MM',
        displayDateTime: 'DD/MM/YYYY HH:mm',
        defaultDisplayPattern: 'dd/MM/yyyy HH:mm:ss',
        weekdaysFull: [
            'Chủ nhật',
            'Thứ hai',
            'Thứ ba',
            'Thứ tư',
            'Thứ năm',
            'Thứ sáu',
            'Thứ bảy',
        ] as const,
        weekdaysShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] as const,
        /** yearMonth số (202606) → MM/yyyy */
        formatYearMonthNumeric(yearMonth: number): string {
            const n = parseInt(String(yearMonth), 10);
            const year = Math.floor(n / 100);
            const month = n % 100;
            const mm = String(month).padStart(2, '0');
            return `${mm}/${year}`;
        },
        /** Nhãn tháng/năm đọc được (picker yearmonth) */
        formatYearMonthLabel(month1Based: number, year: number): string {
            return `Tháng ${month1Based}/${year}`;
        },
        /** Ghép nhãn ca (Ngày sau 8:00) — có khoảng trắng chuẩn tiếng Việt */
        formatDayAttrWithClock(dayAttrLabel: string, clock: string): string {
            return dayAttrLabel ? `${dayAttrLabel} ${clock}` : clock;
        },
    },
    number: {
        /** Chuẩn VN: 1.234.567 */
        groupSeparator: '.',
        /** Chuẩn VN: 12,5 */
        decimalSeparator: ',',
    },
    japanEra: {
        formatYear(empire: string, year: number): string {
            return `${empire} năm ${year}`;
        },
        formatYearMonth(empire: string, year: number, month: number): string {
            return `${empire} năm ${year} tháng ${month}`;
        },
        formatDate(empire: string, year: number, month: number, day: number): string {
            return `${empire} năm ${year} tháng ${month} ngày ${day}`;
        },
    },
    runtime: {
        jqueryLoadFailed: 'Không tải được jQuery',
        jqueryUiLoadFailed:
            'Không tải được jQuery UI (thiếu widget sortable — kiểm tra /lib/generic/jqueryui/jquery-ui.min.js)',
        i18nLoadFailed(url: string): string {
            return `Không tải được tài nguyên i18n: ${url}`;
        },
    },
    fileUpload: {
        maxSizeExceeded(mb: number): string {
            return `Kích thước tệp vượt quá ${mb} MB`;
        },
    },
    pdf: {
        fileNotFound(ids: string): string {
            return `Không tìm thấy tệp có mã "${ids}"`;
        },
    },
    dayAttr: {
        previousDay: 'Ngày trước',
        presentDay: 'Cùng ngày',
        nextDay: 'Ngày sau',
        twoDaysLater: 'Hai ngày sau',
    },
    constraint: {
        halfWidth: 'Nửa chiều (ASCII)',
        fullWidth: 'Toàn chiều (Unicode)',
        alphaNumeric: 'Chữ và số Latin',
        alphabet: 'Chữ cái Latin',
        numeric: 'Chỉ chữ số',
        kana: 'Katakana (nhập liệu Nhật)',
        halfInt: 'Số nguyên hoặc bước 0,5',
        maxCharsSuffix(max: number): string {
            return `, tối đa ${max} ký tự`;
        },
    },
    formLabel: {
        /** Nhãn bắt buộc — tương đương Required / （必須） */
        requiredMark: '(Bắt buộc)',
    },
    colorPicker: {
        otherColors: 'Màu khác',
        hide: 'Ẩn',
        decide: 'Xác nhận',
        cancel: 'Hủy',
    },
} as const;

/** Chrome UI — luôn dùng tiếng Việt (tránh fallback ja từ BE khi chưa có bản vi). */
export function getViUiText(_resourceId: string, viText: string): string {
    return viText;
}

export const common_ui_locale_vi = {viLocale, getViUiText} as const;
