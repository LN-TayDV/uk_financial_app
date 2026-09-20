/** @module nts.uk.text â€” base.web text.ts ã‚ˆã‚Šç§»æ¤ */

/* eslint-disable */
// @ts-nocheck â€” ãƒ¬ã‚¬ã‚·ãƒ¼ç§»æ¤å±¤ã€‚æ®µéšŽçš„ã« ES module ã¸åˆ†è§£äºˆå®šã€‚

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

module nts.uk {

    export module format {

        export interface IFormatter {
            format(source: any): string;
        }

        export interface IFormatterOption {
            constraintName: string
        }

        export class NoFormatter implements format.IFormatter {
            format(source: any): string {
                return source;
            }
        }
    }

    export module text {

        const regexp = {
            allHalfNumeric: /^\d*$/,
            allHalfAlphabet: /^[a-zA-Z]*$/,
            allHalfAlphanumeric: /^[a-zA-Z0-9]*$/,
            allHalfKatakanaReg: /^[ï½±-ï¾ï½§-ï½«ï½¬-ï½®ï½¯ï½¦ ï¾žï¾Ÿï½¡.ï½°ï½¤ï½¥'-]*$/,
            allFullKatakanaReg: /^[ã‚¡-ãƒ¼ã€€ã€‚ï¼Žãƒ¼ã€ãƒ»â€™ï¼ãƒ´ãƒ½ãƒ¾]*$/,
            allHiragana: /^[ã-ã‚“ã€€ãƒ¼ ]*$/,
            workplaceCode: /^[a-zA-Z0-9_-]{1,10}$/,
            employeeCode: /^[a-zA-Z0-9 ]*$/
        };

        /**
         * æ–‡å­—åˆ—ã®åŠè§’æ–‡å­—æ•°ã‚’æ•°ãˆã‚‹ï¼ˆUnicodeç”¨ï¼‰
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function countHalf(text: string) {
            let count = 0;

            for (let i = 0; i < (text || "").length; i++) {
                let c = text.charCodeAt(i);

                // 0x20 ï½ž 0x80: åŠè§’è¨˜å·ã¨åŠè§’è‹±æ•°å­—
                // 0xff61 ï½ž 0xff9f: åŠè§’ã‚«ã‚¿ã‚«ãƒŠ
                if ((0x20 <= c && c <= 0x7e) || (0xff61 <= c && c <= 0xff9f)) {
                    count += 1;
                } else {
                    count += 2;
                }
            }

            return count;
        }

        export function limitText(str: string, maxlength: number, index?: number): string {
            const idx = _.isNil(index) ? 0 : index;

            return str.substring(idx, findIdxFullHafl(str, maxlength, idx));
        }

        function findIdxFullHafl(text: string, max: number, index: number) {
            let count = 0;
            for (let i = index; i < text.length; i++) {
                const c = text.charCodeAt(i);
                let charLength = 2;
                // 0x20 ï½ž 0x80: åŠè§’è¨˜å·ã¨åŠè§’è‹±æ•°å­—
                // 0xff61 ï½ž 0xff9f: åŠè§’ã‚«ã‚¿ã‚«ãƒŠ
                if ((0x20 <= c && c <= 0x7e) || (0xff61 <= c && c <= 0xff9f)) {
                    charLength = 1;
                }

                if (charLength + count <= max) {
                    count += charLength;
                } else {
                    return i;
                }
            }
            return text.length - index;
        }

        export function toOneByteAlphaNumberic(text: string) {
            return text.replace(/[ï¼-ï½žã€€]/g, function (s) {
                if (s === "ã€€") {
                    return String.fromCharCode(s.charCodeAt(0) - 12256)
                }
                return String.fromCharCode(s.charCodeAt(0) - 0xFEE0);
            });
        }

        export function toTwoByteAlphaNumberic(text: string) {
            return text.replace(/[\!-\~ ]/g, function (s) {
                if (s === " ") {
                    return String.fromCharCode(s.charCodeAt(0) + 12256)
                }
                return String.fromCharCode(s.charCodeAt(0) + 0xFEE0);
            });
        }

        export function katakanaToHiragana(text: string) {
            text = text.replace(/[ã‚¡-ãƒ´]/g, function (s) {
                return String.fromCharCode(s.charCodeAt(0) - 0x60);
            }).replace(/ï¾ž/g, 'ã‚›').replace(/ï¾Ÿ/g, 'ã‚œ')
                .replace(/(ã†ã‚›)/g, 'ã‚”').replace(/ãƒ·/g, 'ã‚ã‚›')
                .replace(/ãƒ¸/g, 'ã‚ã‚›').replace(/ãƒ¹/g, 'ã‚‘ã‚›')
                .replace(/ãƒº/g, 'ã‚’ã‚›').replace(/(ãƒ½ã‚›)/g, 'ã‚ž')
                .replace(/ãƒ½/g, 'ã‚').replace(/ãƒ¾/g, 'ã‚ž');
            return text;
        }

        export function hiraganaToKatakana(text: string, opt?: boolean) {
            text = text.replace(/[ã-ã‚”]/g, function (s) {
                return String.fromCharCode(s.charCodeAt(0) + 0x60);
            }).replace(/ï¾ž/g, 'ã‚›').replace(/ï¾Ÿ/g, 'ã‚œ')
                .replace(/(ã‚¦ã‚›)/g, 'ãƒ´').replace(/(ãƒ¯ã‚›)/g, 'ãƒ·')
                .replace(/(ãƒ°ã‚›)/g, 'ãƒ¸').replace(/(ãƒ±ã‚›)/g, 'ãƒ¹')
                .replace(/(ãƒ²ã‚›)/g, 'ãƒº').replace(/(ã‚ã‚›)/g, 'ãƒ¾')
                .replace(/ã‚/g, 'ãƒ½').replace(/ã‚ž/g, 'ãƒ¾');
            if (opt !== false) {
                text = text.replace(/ã‚•/g, 'ãƒµ').replace(/ã‚–/g, 'ãƒ¶');
            }
            return text;
        }

        /**
         * åŠè§’ã‚«ã‚¿ã‚«ãƒŠã‚’å…¨è§’ã‚«ã‚¿ã‚«ãƒŠã«å¤‰æ›
         *
         * @param {String} str å¤‰æ›ã—ãŸã„æ–‡å­—åˆ—
         */
        export function oneByteKatakanaToTwoByte(text: string) {
            const katakanaMap = {
                'ï½¶ï¾ž': 'ã‚¬', 'ï½·ï¾ž': 'ã‚®', 'ï½¸ï¾ž': 'ã‚°', 'ï½¹ï¾ž': 'ã‚²', 'ï½ºï¾ž': 'ã‚´',
                'ï½»ï¾ž': 'ã‚¶', 'ï½¼ï¾ž': 'ã‚¸', 'ï½½ï¾ž': 'ã‚º', 'ï½¾ï¾ž': 'ã‚¼', 'ï½¿ï¾ž': 'ã‚¾',
                'ï¾€ï¾ž': 'ãƒ€', 'ï¾ï¾ž': 'ãƒ‚', 'ï¾‚ï¾ž': 'ãƒ…', 'ï¾ƒï¾ž': 'ãƒ‡', 'ï¾„ï¾ž': 'ãƒ‰',
                'ï¾Šï¾ž': 'ãƒ', 'ï¾‹ï¾ž': 'ãƒ“', 'ï¾Œï¾ž': 'ãƒ–', 'ï¾ï¾ž': 'ãƒ™', 'ï¾Žï¾ž': 'ãƒœ',
                'ï¾Šï¾Ÿ': 'ãƒ‘', 'ï¾‹ï¾Ÿ': 'ãƒ”', 'ï¾Œï¾Ÿ': 'ãƒ—', 'ï¾ï¾Ÿ': 'ãƒš', 'ï¾Žï¾Ÿ': 'ãƒ',
                'ï½³ï¾ž': 'ãƒ´', 'ï¾œï¾ž': 'ãƒ·', 'ï½¦ï¾ž': 'ãƒº',
                'ï½±': 'ã‚¢', 'ï½²': 'ã‚¤', 'ï½³': 'ã‚¦', 'ï½´': 'ã‚¨', 'ï½µ': 'ã‚ª',
                'ï½¶': 'ã‚«', 'ï½·': 'ã‚­', 'ï½¸': 'ã‚¯', 'ï½¹': 'ã‚±', 'ï½º': 'ã‚³',
                'ï½»': 'ã‚µ', 'ï½¼': 'ã‚·', 'ï½½': 'ã‚¹', 'ï½¾': 'ã‚»', 'ï½¿': 'ã‚½',
                'ï¾€': 'ã‚¿', 'ï¾': 'ãƒ', 'ï¾‚': 'ãƒ„', 'ï¾ƒ': 'ãƒ†', 'ï¾„': 'ãƒˆ',
                'ï¾…': 'ãƒŠ', 'ï¾†': 'ãƒ‹', 'ï¾‡': 'ãƒŒ', 'ï¾ˆ': 'ãƒ', 'ï¾‰': 'ãƒŽ',
                'ï¾Š': 'ãƒ', 'ï¾‹': 'ãƒ’', 'ï¾Œ': 'ãƒ•', 'ï¾': 'ãƒ˜', 'ï¾Ž': 'ãƒ›',
                'ï¾': 'ãƒž', 'ï¾': 'ãƒŸ', 'ï¾‘': 'ãƒ ', 'ï¾’': 'ãƒ¡', 'ï¾“': 'ãƒ¢',
                'ï¾”': 'ãƒ¤', 'ï¾•': 'ãƒ¦', 'ï¾–': 'ãƒ¨',
                'ï¾—': 'ãƒ©', 'ï¾˜': 'ãƒª', 'ï¾™': 'ãƒ«', 'ï¾š': 'ãƒ¬', 'ï¾›': 'ãƒ­',
                'ï¾œ': 'ãƒ¯', 'ï½¦': 'ãƒ²', 'ï¾': 'ãƒ³',
                'ï½§': 'ã‚¡', 'ï½¨': 'ã‚£', 'ï½©': 'ã‚¥', 'ï½ª': 'ã‚§', 'ï½«': 'ã‚©',
                'ï½¯': 'ãƒƒ', 'ï½¬': 'ãƒ£', 'ï½­': 'ãƒ¥', 'ï½®': 'ãƒ§',
                'ï½¡': 'ã€‚', 'ï½¤': 'ã€', 'ï½°': 'ãƒ¼', 'ï½¢': 'ã€Œ', 'ï½£': 'ã€', 'ï½¥': 'ãƒ»'
            };

            const expression = new RegExp('(' + Object.keys(katakanaMap).join('|') + ')', 'g');
            return text.replace(expression, function (match) {
                return katakanaMap[match];
            }).replace(/ï¾ž/g, 'ã‚›').replace(/ï¾Ÿ/g, 'ã‚œ');
        }

        export function anyChar(text: string) {
            return {
                probe: true,
                messageId: 'MsgB_3'
            }
        }

        /**
         * æ–‡å­—åˆ—ãŒåŠè§’æ•°å­—ã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allHalfNumeric(text: string) {
            return {
                probe: regexp.allHalfNumeric.test(text),
                messageId: 'MsgB_5'
            };
        }

        /**
         * æ–‡å­—åˆ—ãŒåŠè§’è‹±å­—ã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allHalfAlphabet(text: string) {
            return {
                probe: regexp.allHalfAlphabet.test(text),
                messageId: 'NO_MESSAGE'
            };
        }

        /**
         * æ–‡å­—åˆ—ãŒåŠè§’è‹±æ•°å­—ã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allHalfAlphanumeric(text: string) {
            return {
                probe: regexp.allHalfAlphanumeric.test(text),
                messageId: 'MsgB_6'
            };
        }

        /**
         * æ–‡å­—åˆ—ãŒåŠè§’ã‚«ãƒŠã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allHalfKatakana(text: string) {
            return {
                probe: regexp.allHalfKatakanaReg.test(text),
                messageId: 'NO_MESSAGE'
            };
        }

        /**
         * æ–‡å­—åˆ—ãŒå…¨è§’ã‚«ãƒŠã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allFullKatakana(text: string) {
            return {
                probe: regexp.allFullKatakanaReg.test(text),
                messageId: 'MsgB_7'
            };
        }

        /**
         * æ–‡å­—åˆ—ãŒåŠè§’æ–‡å­—ã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allHalf(text: string) {
            return {
                probe: text.length === countHalf(text),
                messageId: 'MsgB_4'
            };
        }

        /**
         * æ–‡å­—åˆ—ãŒå¹³ä»®åã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allHiragana(text: string) {
            return {
                probe: regexp.allHiragana.test(text),
                messageId: 'NO_MESSAGE'
            };
        }

        /**
         * æ–‡å­—åˆ—ãŒã‚«ã‚¿ã‚«ãƒŠã®ã¿ã§æ§‹æˆã•ã‚ŒãŸ1æ–‡å­—ä»¥ä¸Šã®æ–‡å­—åˆ—ã‹ã©ã†ã‹åˆ¤æ–­ã™ã‚‹
         * @param text è§£æžå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function allKatakana(text: string) {
            return {
                probe: regexp.allFullKatakanaReg.test(text),
                messageId: 'NO_MESSAGE'
            };
        }

        /**
         * Determines if text is half integer
         * @param text text to check
         */
        export function halfInt(text: string) {
            const val = parseFloat(text);
            let probe = false;
            if (!isNaN(val) && (val * 2) % 1 === 0) probe = true;
            return {
                probe: probe,
                messageId: 'MsgB_14'
            };
        }

        /**
         * Determinies if text is workplace code
         * @param text text to check
         */
        export function workplaceCode(text: string) {
            return {
                probe: regexp.workplaceCode.test(text),
                messageId: 'MsgB_6'
            };
        }

        export function employeeCode(text: string) {
            return {
                probe: regexp.employeeCode.test(text),
                messageId: 'MsgB_6'
            };
        }

        export function allFullKatakanaAddress(text: string) {
            return {
                probe: true,
                messageId: 'MsgB_3'
            };
        }

        /**
         * æ–‡å­—åˆ—ä¸­ã®HTMLè¨˜å·ã‚’ã‚µãƒ‹ã‚¿ã‚¤ã‚ºã™ã‚‹
         * @param text å¤‰æ›å¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function htmlEncode(text: string) {
            const element = document.createElement('pre');
            if (typeof element.textContent !== 'undefined') {
                element.textContent = text;
            } else {
                element.innerText = text;
            }
            return element.innerHTML;
        }

        /**
         * 1æ–‡å­—ç›®ã®ã¿å°æ–‡å­—ã«å¤‰æ›ã™ã‚‹
         * @param text å¤‰æ›å¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function toLowerCaseFirst(text: string) {
            return text.charAt(0).toLowerCase() + text.slice(1);
        }

        /**
         * 1æ–‡å­—ç›®ã®ã¿å¤§æ–‡å­—ã«å¤‰æ›ã™ã‚‹
         * @param text å¤‰æ›å¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function toUpperCaseFirst(text: string) {
            return text.charAt(0).toUpperCase() + text.slice(1);
        }

        /**
         * Convert lower case text to upper case one
         * @param text text to convert
         */
        export function toUpperCase(text: string) {
            return text.replace(/[a-z]/g, function (c) {
                return String.fromCharCode(c.charCodeAt(0) - 0x20);
            });
        }

        /**
         * æŒ‡å®šã•ã‚ŒãŸæ–‡å­—åˆ—ãŒã€nullã€undefinedã€Emptyã‹åˆ¤å®šã™ã‚‹
         * @param text åˆ¤å®šå¯¾è±¡ã®æ–‡å­—åˆ—
         */
        export function isNullOrEmpty(text: any) {
            let result = true;
            if (text !== null && text !== undefined) {
                const convertValue = String(text);
                result = convertValue.length === 0;
            }
            return result;
        }

        /**
         * æŒ‡å®šã—ãŸæ–‡å­—åˆ—ã®å„æ›¸å¼é …ç›®ã‚’ã€å¯¾å¿œã™ã‚‹ã‚ªãƒ–ã‚¸ã‚§ã‚¯ãƒˆã®å€¤ã¨ç­‰ä¾¡ã®ãƒ†ã‚­ã‚¹ãƒˆã«ç½®æ›ã™ã‚‹
         * @param text æ›¸å¼æ–‡å­—åˆ—
         * @param args ç½®æ›ã®æ–‡å­—åˆ—ï¼ˆé…åˆ—å¯ï¼‰
         */
        export function format(format: string, ...args: any[]) {
            let replaceFunction: any = undefined;

            if (typeof args === 'object') {
                replaceFunction = function (m: any, k: any) {
                    return args[k];
                };
            } else {
                const workArgs = arguments;
                replaceFunction = function (m: any, k: any) {
                    return workArgs[Number(k) + 1];
                };
            }
            return format.replace(/\{(\w+)\}/g, replaceFunction);
        }

        /**
         * å¤‰æ›æ–‡å­—åˆ—ã®å…ˆé ­ã«ã€æ–‡å­—æ•°åˆ†ã®æŒ‡å®šæ–‡å­—åˆ—ã‚’è¿½åŠ ã™ã‚‹
         * @param text å¤‰æ›å¯¾è±¡ã®æ–‡å­—åˆ—
         * @param paddingChar æŒ‡å®šæ–‡å­—åˆ—
         * @param length æ–‡å­—æ•°
         */
        export function padLeft(text: string, paddingChar: string, length: number) {
            return _.padStart(text, length, paddingChar);
        }

        /**
         * å¤‰æ›æ–‡å­—åˆ—ã®æœ«å°¾ã«ã€æ–‡å­—æ•°åˆ†ã®æŒ‡å®šæ–‡å­—åˆ—ã‚’è¿½åŠ ã™ã‚‹
         * @param text å¤‰æ›å¯¾è±¡ã®æ–‡å­—åˆ—
         * @param paddingChar æŒ‡å®šæ–‡å­—åˆ—
         * @param length æ–‡å­—æ•°
         */
        export function padRight(text: string, paddingChar: string, length: number) {
            return _.padEnd(text, length, paddingChar);
        }

        /**
         * æŒ‡å®šã—ãŸæ–‡å­—åˆ—ã«ã€æŒ‡å®šã—ãŸæ–‡å­—åˆ—æ•°åˆ†ã€æŒ‡å®šæ–‡å­—åˆ—ã‚’è¿½åŠ ã™ã‚‹
         * @param text å¤‰æ›å¯¾è±¡ã®æ–‡å­—åˆ—
         * @param paddingChar åŸ‹ã‚ã‚‹æ–‡å­—åˆ—
         * @param isPadLeft å·¦åŸ‹ã‚ãƒ•ãƒ©ã‚°ï¼ˆfalseï¼šå³åŸ‹ã‚ï¼‰
         * @param length æ–‡å­—æ•°
         */
        export function charPadding(text: string, paddingChar: string, isPadLeft: boolean, length: number) {
            return isPadLeft ? _.padStart(text, length, paddingChar) : _.padEnd(text, length, paddingChar);
        }

        export function replaceAll(originalString: string, find: string, replace: string) {
            return originalString.split(find).join(replace);
        }

        export function removeFromStart(originalString: string, charSet: string) {
            if (originalString.length === charSet.length) {
                return (originalString === charSet) ? "" : originalString;
            }
            let i = findLastContinousIndex(originalString, charSet, 0, true);
            return originalString.substr(i, originalString.length - i);
        }

        export function removeFromEnd(originalString: string, charSet: string) {
            if (originalString.length === charSet.length) {
                return (originalString === charSet) ? "" : originalString;
            }
            let i = findLastContinousIndex(originalString, charSet, originalString.length, false);
            return originalString.substr(0, i);
        }

        function findLastContinousIndex(originalString: string, charSet: string, startIndex: number, fromStart: boolean) {
            if (originalString.substring(startIndex, fromStart ? (startIndex + charSet.length) : (startIndex - charSet.length)) !== charSet) {
                return startIndex;
            } else {
                return findLastContinousIndex(originalString, charSet, fromStart ? (startIndex + charSet.length) : (startIndex - charSet.length), fromStart);
            }
        }

        /**
         * Type of characters
         */
        export class CharType {
            viewName: string;
            width: number;
            validator: (text: string) => any;

            constructor(
                viewName: string,
                width: number,
                validator: (text: string) => any) {

                this.viewName = viewName;
                this.width = width;
                this.validator = validator;
            }

            validate(text: string) {
                let result = new ui.validation.ValidationResult();
                let validateResult = this.validator(text);
                if (validateResult === true || validateResult.probe) {
                    result.isValid = true;
                    result.errorMessage = validateResult.messageId;
                    result.errorCode = validateResult.messageId;
                } else {
                    result.fail(validateResult.messageId, validateResult.messageId);
                }
                return result;
            }

            buildConstraintText(maxLength: number) {
                return this.viewName + this.getViewLength(maxLength) + 'æ–‡å­—';
            }

            getViewLength(length) {
                return Math.floor(length / (this.width * 2));
            }
        }

        const charTypes: { [key: string]: CharType } = {
            AnyHalfWidth: new CharType(
                'åŠè§’',
                0.5,
                nts.uk.text.allHalf),
            AlphaNumeric: new CharType(
                'åŠè§’è‹±æ•°å­—',
                0.5,
                nts.uk.text.allHalfAlphanumeric),
            Alphabet: new CharType(
                'åŠè§’è‹±å­—',
                0.5,
                nts.uk.text.allHalfAlphabet),
            Numeric: new CharType(
                'åŠè§’æ•°å­—',
                0.5,
                nts.uk.text.allHalfNumeric),
            Any: new CharType(
                'å…¨è§’',
                1,
                nts.uk.text.anyChar),
            Kana: new CharType(
                'ã‚«ãƒŠ',
                1,
                nts.uk.text.allFullKatakana),
            HalfInt: new CharType(
                'åŠæ•´æ•°',
                0.5,
                nts.uk.text.halfInt),
            WorkplaceCode: new CharType(
                'åŠè§’è‹±æ•°å­—',
                0.5,
                nts.uk.text.workplaceCode),
            EmployeeCode: new CharType(
                'åŠè§’è‹±æ•°å­—',
                0.5,
                nts.uk.text.employeeCode),
            KanaAddress: new CharType(
                'ã‚«ãƒŠ',
                1,
                nts.uk.text.allFullKatakanaAddress)
        };

        export function getCharType(primitiveValueName: string): CharType {
            const constraint = __viewContext.primitiveValueConstraints[primitiveValueName];
            if (constraint === undefined)
                return null;
            if (primitiveValueName === "WorkplaceCode" && !constraint.charType) {
                constraint.charType = "WorkplaceCode";
            } else if (constraint.charType === undefined)
                constraint.charType = "Any";
            const charType = charTypes[constraint.charType];
            if (charType === undefined) {
                throw new Error('invalid charTypeName: ' + constraint.charType);
            }

            return charType;
        }

        export function getCharTypeByType(charTypeName: string): CharType {
            const charType = charTypes[charTypeName];
            if (charType === undefined) {
                throw new Error('invalid charTypeName: ' + charTypeName);
            }

            return charType;
        }

        /**
         * Format for EmployeeCode
         * @return {String}  EmployeeCode
         */
        export function formatCode(code: string, filldirection: string, fillcharacter: string, length: number): string {
            if (filldirection === "left")
                return padLeft(code, fillcharacter, length);
            else
                return padRight(code, fillcharacter, length);
        }

        export function splitOrPadRight(originalString: string, length: number, char?: string) {
            if (originalString === undefined || length > originalString.length) {
                originalString = text.padRight(originalString ? originalString : "", char ? char : " ", length);
            } else {
                originalString = originalString.substr(0, length);
            }
            return originalString;
        }

        function addSeperation(amount: string) {
            const leng = amount.indexOf(".") > -1 ? amount.indexOf(".") : amount.length;
            if (leng < 4) return amount;
            let result = amount.substring(leng);
            let num = parseInt(amount.substring(0, leng));
            const times = Math.floor(leng / 3);
            for (let i = 0; i < times; i++) {
                const block = num % 1000;
                if (i > 0)
                    result = padLeft("" + block, "0", 3) + "," + result;
                else result = padLeft("" + block, "0", 3) + result;
                num = Math.floor(num / 1000);
            }
            result = num % 1000 + "," + result;
            return result;
        }

        export function formatCurrency(amount: number, locale: string) {
            let result = addSeperation("" + amount);
            if (locale == 'en' || locale == 'EN') return "ï¿¥" + result;
            return result + "å††";
        }

        export function reverseDirection(direction: string): string {
            if (direction === "left")
                return "right";
            else if (direction === "right")
                return "left";
            else if (direction === "top")
                return "bottom";
            else if (direction === "bottom")
                return "top";
        }

        export function getISOFormat(format: string): string {
            format = util.orDefault(format, "ISO");
            if (format.toLowerCase() === "iso")
                return "YYYY-MM-DD[T]HH:mm:ss.SSS[Z]";
            if (format.toLowerCase() === "date")
                return "YYYY/MM/DD";
            if (format.toLowerCase() === "yearmonth")
                return "YYYY/MM";
            if (format.toLowerCase() === "time")
                return "HH:mm";
            if (format.toLowerCase() === "datetime")
                return "YYYY/MM/DD HH:mm";
            format = format.replace(/y/g, "Y");
            return format;
        }

        export class StringFormatter implements format.IFormatter {
            args: any;

            constructor(args: any) {
                this.args = args;
            }

            format(source: any): string {
                const constraintName = this.args.constraintName;
                const autofill: boolean = this.args.editorOption.autofill;
                if (!util.isNullOrEmpty(source)) {
                    if (autofill === true || constraintName === "EmployeeCode") {
                        const constraint = this.args.constraint;
                        const filldirection: string = this.args.editorOption.filldirection;
                        const fillcharacter: string = this.args.editorOption.fillcharacter;
                        const length: number = (constraint && constraint.maxLength) ? constraint.maxLength : 10;
                        return formatCode(source, filldirection, fillcharacter, length);
                    }
                }
                return source;
            }
        }

        export class NumberFormatter implements format.IFormatter {
            option: any;

            constructor(option: any) {
                this.option = option;
            }

            format(source: any): string {
                return nts.uk.util.isNullOrEmpty(source) ? (!nts.uk.util.isNullOrEmpty(this.option.option.defaultValue)
                        ? this.option.option.defaultValue : source)
                    : ntsNumber.formatNumber(source, this.option.option);
            }
        }

        export class TimeFormatter implements format.IFormatter {
            option: any;

            constructor(option: any) {
                this.option = option;
            }

            format(source: any): string {
                if (nts.uk.util.isNullOrEmpty(source)) {
                    return "";
                }

                let result;
                if (this.option.mode === "time") {
                    if (this.option.inputFormat.indexOf("s") >= 0) {
                        result = time.parseTimeWithSecond(source, true);
                    } else {
                        result = time.parseTime(source, true);
                    }
                } else {
                    if (this.option.inputFormat === "yearmonth") {
                        result = time.parseYearMonth(source);
                    } else {
                        result = moment(source, "YYYYMMDD");
                        if (result.isValid()) {
                            let format = getISOFormat(this.option.inputFormat);
                            return result.format(format);
                        }
                        return source;
                    }
                }

                if (result.success)
                    return result.format();

                return source;
            }
        }

        export class TimeWithDayFormatter implements format.IFormatter {
            option: any;

            constructor(option: any) {
                this.option = option;
            }

            format(source: any): string {
                if (nts.uk.util.isNullOrEmpty(source) || !isFinite(source)) {
                    return source;
                }
                let timeWithDayAttr = time.minutesBased.clock.dayattr.create(source);
                return this.option.timeWithDay ? timeWithDayAttr.fullText : timeWithDayAttr.shortText;
            }
        }

        export class NumberUnit {
            unitID: string;
            unitText: string;
            language: string;
            position: string;

            constructor(unitID: string, unitText: string, position: string, language?: string) {
                this.unitID = unitID;
                this.unitText = unitText;
                this.position = position;
                this.language = language;
            }
        }

        const units = {
            "JPY": {
                "ja": new NumberUnit("JPY", "å††", "right", "ja"),
                "en": new NumberUnit("JPY", "\u00A5", "left", "en")
            },
            "PERCENT": {
                "ja": new NumberUnit("PERCENT", "%", "right", "ja"),
                "en": new NumberUnit("PERCENT", "%", "right", "en")
            },
            "DAYS": {
                "ja": new NumberUnit("DAYS", "æ—¥", "right", "ja")
            },
            "DAYS_BEFORE": {
                "ja": new NumberUnit("DAYS_BEFORE", "æ—¥å‰", "right", "ja")
            },
            "MONTHS": {
                "ja": new NumberUnit("MONTHS", "ãƒ¶æœˆ", "right", "ja")
            },
            "YEARS": {
                "ja": new NumberUnit("YEARS", "å¹´", "right", "ja")
            },
            "FIS_MONTH": {
                "ja": new NumberUnit("FIS_MONTH", "æœˆåº¦", "right", "ja")
            },
            "FIS_YEAR": {
                "ja": new NumberUnit("FIS_YEAR", "å¹´åº¦", "right", "ja")
            },
            "TIMES": {
                "ja": new NumberUnit("TIMES", "å›ž", "right", "ja")
            },
            "AGE": {
                "ja": new NumberUnit("AGE", "æ­³", "right", "ja")
            }
        };

        export function getNumberUnit(unitId: string): NumberUnit {
            //TODO: get system language. Default: japanese
            // let langUnit = units[unitId][systemLanguage];
            // if (langUnit) {
            //     return langUnit;
            // }
            return units[unitId]['ja'];
        }
    }
}

/** isolatedModules ç”¨ â€” ãƒ¬ã‚¬ã‚·ãƒ¼ä¿ç®¡ãƒ•ã‚¡ã‚¤ãƒ« */
export {};
