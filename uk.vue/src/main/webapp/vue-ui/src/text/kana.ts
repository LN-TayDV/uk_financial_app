/** base.web text.ts — chuyển đổi kana/byte */

export function toOneByteAlphaNumberic(text: string): string {
    return text.replace(/[！-～　]/g, (s) => {
        if (s === '　') return String.fromCharCode(s.charCodeAt(0) - 12256);
        return String.fromCharCode(s.charCodeAt(0) - 0xfee0);
    });
}

export function toTwoByteAlphaNumberic(text: string): string {
    return text.replace(/[!-~ ]/g, (s) => {
        if (s === ' ') return String.fromCharCode(s.charCodeAt(0) + 12256);
        return String.fromCharCode(s.charCodeAt(0) + 0xfee0);
    });
}

export function katakanaToHiragana(text: string): string {
    return text
        .replace(/[ァ-ヴ]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0x60))
        .replace(/ﾞ/g, '゛')
        .replace(/ﾟ/g, '゜')
        .replace(/(う゛)/g, 'ゔ')
        .replace(/ヷ/g, 'わ゛')
        .replace(/ヸ/g, 'ゐ゛')
        .replace(/ヹ/g, 'ゑ゛')
        .replace(/ヺ/g, 'を゛')
        .replace(/(ヽ゛)/g, 'ゞ')
        .replace(/ヽ/g, 'ゝ')
        .replace(/ヾ/g, 'ゞ');
}

export function hiraganaToKatakana(text: string, opt?: boolean): string {
    let result = text
        .replace(/[ぁ-ゔ]/g, (s) => String.fromCharCode(s.charCodeAt(0) + 0x60))
        .replace(/ﾞ/g, '゛')
        .replace(/ﾟ/g, '゜')
        .replace(/(ウ゛)/g, 'ヴ')
        .replace(/(ワ゛)/g, 'ヷ')
        .replace(/(ヰ゛)/g, 'ヸ')
        .replace(/(ヱ゛)/g, 'ヹ')
        .replace(/(ヲ゛)/g, 'ヺ')
        .replace(/(ゝ゛)/g, 'ヾ')
        .replace(/ゝ/g, 'ヽ')
        .replace(/ゞ/g, 'ヾ');
    if (opt !== false) {
        result = result.replace(/ゕ/g, 'ヵ').replace(/ゖ/g, 'ヶ');
    }
    return result;
}

const KATAKANA_MAP: Record<string, string> = {
    'ｶﾞ': 'ガ', 'ｷﾞ': 'ギ', 'ｸﾞ': 'グ', 'ｹﾞ': 'ゲ', 'ｺﾞ': 'ゴ',
    'ｻﾞ': 'ザ', 'ｼﾞ': 'ジ', 'ｽﾞ': 'ズ', 'ｾﾞ': 'ゼ', 'ｿﾞ': 'ゾ',
    'ﾀﾞ': 'ダ', 'ﾁﾞ': 'ヂ', 'ﾂﾞ': 'ヅ', 'ﾃﾞ': 'デ', 'ﾄﾞ': 'ド',
    'ﾊﾞ': 'バ', 'ﾋﾞ': 'ビ', 'ﾌﾞ': 'ブ', 'ﾍﾞ': 'ベ', 'ﾎﾞ': 'ボ',
    'ﾊﾟ': 'パ', 'ﾋﾟ': 'ピ', 'ﾌﾟ': 'プ', 'ﾍﾟ': 'ペ', 'ﾎﾟ': 'ポ',
    'ｳﾞ': 'ヴ', 'ﾜﾞ': 'ヷ', 'ｦﾞ': 'ヺ',
    'ｱ': 'ア', 'ｲ': 'イ', 'ｳ': 'ウ', 'ｴ': 'エ', 'ｵ': 'オ',
    'ｶ': 'カ', 'ｷ': 'キ', 'ｸ': 'ク', 'ｹ': 'ケ', 'ｺ': 'コ',
    'ｻ': 'サ', 'ｼ': 'シ', 'ｽ': 'ス', 'ｾ': 'セ', 'ｿ': 'ソ',
    'ﾀ': 'タ', 'ﾁ': 'チ', 'ﾂ': 'ツ', 'ﾃ': 'テ', 'ﾄ': 'ト',
    'ﾅ': 'ナ', 'ﾆ': 'ニ', 'ﾇ': 'ヌ', 'ﾈ': 'ネ', 'ﾉ': 'ノ',
    'ﾊ': 'ハ', 'ﾋ': 'ヒ', 'ﾌ': 'フ', 'ﾍ': 'ヘ', 'ﾎ': 'ホ',
    'ﾏ': 'マ', 'ﾐ': 'ミ', 'ﾑ': 'ム', 'ﾒ': 'メ', 'ﾓ': 'モ',
    'ﾔ': 'ヤ', 'ﾕ': 'ユ', 'ﾖ': 'ヨ',
    'ﾗ': 'ラ', 'ﾘ': 'リ', 'ﾙ': 'ル', 'ﾚ': 'レ', 'ﾛ': 'ロ',
    'ﾜ': 'ワ', 'ｦ': 'ヲ', 'ﾝ': 'ン',
    'ｧ': 'ァ', 'ｨ': 'ィ', 'ｩ': 'ゥ', 'ｪ': 'ェ', 'ｫ': 'ォ',
    'ｯ': 'ッ', 'ｬ': 'ャ', 'ｭ': 'ュ', 'ｮ': 'ョ',
    '｡': '。', '､': '、', 'ｰ': 'ー', '｢': '「', '｣': '」', '･': '・',
};

export function oneByteKatakanaToTwoByte(text: string): string {
    const expression = new RegExp(`(${Object.keys(KATAKANA_MAP).join('|')})`, 'g');
    return text
        .replace(expression, (match) => KATAKANA_MAP[match] ?? match)
        .replace(/ﾞ/g, '゛')
        .replace(/ﾟ/g, '゜');
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_text_kana = {
    hiraganaToKatakana,
    katakanaToHiragana,
    oneByteKatakanaToTwoByte,
    toOneByteAlphaNumberic,
    toTwoByteAlphaNumberic,
} as const;
