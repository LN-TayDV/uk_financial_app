(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined'
        ? factory(require('jquery'))
        : typeof define === 'function' && define.amd
          ? define(['jquery'], factory)
          : factory(global.jQuery);
})(this, function ($) {
    'use strict';

    /**
     * UK locale vi-VN — monthsShort số thuần (DatePickerNormalizer).
     * Header tháng/năm: datepicker-vi-labels.ts (Tháng M năm YYYY).
     */
    $.fn.datepicker.languages['vi-VN'] = {
        format: 'dd/mm/yyyy',
        days: ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'],
        daysShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        daysMin: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        months: [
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
        ],
        monthsShort: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        weekStart: 0,
        yearSuffix: '',
        today: 'Hôm nay',
        clear: 'Xóa',
    };
});
