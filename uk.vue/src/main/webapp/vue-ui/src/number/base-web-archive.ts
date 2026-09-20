/** @module nts.uk.ntsNumber â€” port tá»« base.web number.ts */

/* eslint-disable */
// @ts-nocheck â€” táº§ng port legacy. Dá»± kiáº¿n tÃ¡ch dáº§n sang ES module.

declare const nts: any;
declare const _: any;
declare const $: any;
declare const ko: any;
declare const moment: any;
declare const __viewContext: any;
declare const toBeResource: any;
declare const uk: any;
declare const cookie: any;
declare const text: any;
declare const util: any;
declare const time: any;
declare const ntsNumber: any;

module nts.uk.ntsNumber {

    function isInteger(value: any, option?: any) {
        if (option !== undefined && option.groupseperator !== undefined) {
            const seperator = typeof option.groupseperator === 'function' ? option.groupseperator() : option.groupseperator;
            value = isInteger(value) ? value : text.replaceAll(value.toString(), seperator, '');
        }
        if (typeof value === 'string') {
            return !isNaN(value) && (/^[+-]?\d+(\.0+)?$/.test(value)) && !isNaN(parseInt(value, 10));
        } else {
            return !isNaN(value) && parseInt(value) == value && !isNaN(parseInt(value, 10));
        }
    }

    function isDecimal(value: any, option?: any) {
        if (option !== undefined) {
            const seperator = typeof option.groupseperator === 'function' ? option.groupseperator() : option.groupseperator;
            value = isDecimal(value) || seperator === undefined ? value : text.replaceAll(value.toString(), seperator, '');
        }
        return !isNaN(value) && parseFloat(value) == value && !isNaN(parseFloat(value));
    }

    export function isNumber(value: any, isDecimalValue?: boolean, option?: any, message?: any) {
        if (isDecimalValue) {
            if (message !== undefined) message.id = 'MsgB_11';
            return isDecimal(value, option);
        } else {
            if (message !== undefined) message.id = 'MsgB_8';
            return isInteger(value, option);
        }
    }

    export function isHalfInt(value: any, message?: any) {
        const val = parseFloat(value);
        if (message !== undefined) message.id = 'MsgB_14';
        if (val !== NaN && (val * 2) % 1 === 0) return true;
        return false;
    }

    /*similar with Math.trunc, get integer value from decimal*/
    export let trunc: (value: number) => number;
    trunc = (typeof (<any>Math).trunc === 'function') ? (<any>Math).trunc : value => value > 0 ? Math.floor(value) : Math.ceil(value);

    export function getDecimal(value: any, scale: number) {
        const scaleX = Math.pow(10, scale);
        return trunc(value * scaleX) / scaleX;
    }

    export function formatNumber(value: any, formatOption: any) {
        if (value === undefined || value === null || value.toString().trim().lenth <= 0) {
            return value;
        }

        switch (formatOption.formatId) {
            case 'Number_Separated':
                formatOption.grouplength = 3;
                break;
        }

        const groupSeperator = formatOption.groupseperator ? formatOption.groupseperator : ',';
        const groupLength = formatOption.grouplength ? formatOption.grouplength : 0;
        const decimalSeperator = formatOption.decimalseperator ? formatOption.decimalseperator : ".";
        const decimalLength = formatOption.decimallength ? formatOption.decimallength : 0;
        let formattedValue = "";
        const stringValue = text.replaceAll(value.toString().trim(), groupSeperator, '');
        let isMinus = stringValue.charAt(0) === '-';
        const values = isMinus ? stringValue.split('-')[1].split(decimalSeperator) : stringValue.split(decimalSeperator);
        isMinus = parseFloat(stringValue) < 0;
        if (groupLength > 0) {
            const x = values[0].split('').reverse().join('');
            for (let i = 0; i < x.length;) {
                formattedValue += x.substr(i, groupLength) + (x.length > i + groupLength ? groupSeperator : "");
                i += groupLength;
            }
            formattedValue = formattedValue.split('').reverse().join('');
        } else {
            formattedValue = values[0];
        }
        if (formattedValue.indexOf("0") >= 0) {
            formattedValue = text.removeFromStart(text.removeFromStart(formattedValue, '0'), groupSeperator);
            if (formattedValue === "") {
                formattedValue = 0;
            }
        }

        if (values[1] === undefined || decimalLength > values[1].length) {
            values[1] = text.padRight(values[1] ? values[1] : "", '0', values[1] ? decimalLength : decimalLength + 1);
        } else {
            values[1] = values[1].substr(0, decimalLength);
        }
        values[1] = text.splitOrPadRight(values[1], decimalLength, '0');

        return (isMinus ? '-' : '') + formattedValue + (decimalLength <= 0 ? '' : decimalSeperator + values[1]);
    }

    export function applyFormat(format: string, target: string, formatter: NumberFormatter) {
        if (formatter === undefined) formatter = getFormatter();
        switch (format) {
            case 'Number_Separated':
                return formatter.numberSeparate(target);
        }
    }

    export class NumberFormatter {

        numberSeparate(target: string) {
            const option = {
                groupseperator: ',',
                grouplength: 3,
                formatId: 'Number_Separated'
            }
            if (isInteger(target, option)) {
                return formatNumber(target, option);
            }

            return target;
        }

        isNumberFormat(format: string) {
            return format === 'Number_Separated';
        }
    }

    export function getFormatter() {
        // switch (systemLanguage) {
        // case 'ja':
        return new NumberFormatter();
        // case 'en':
        //     return null;
        // }
    }
}

/** DÃ¹ng cho isolatedModules â€” file lÆ°u trá»¯ legacy */
export {};
