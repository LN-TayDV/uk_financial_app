"""nts.arc.text.KatakanaConverter — half/full katakana conversion."""
from __future__ import annotations

_MAPPING: list[tuple[str, str]] = [
    ("ｶﾞ", "ガ"),
    ("ｷﾞ", "ギ"),
    ("ｸﾞ", "グ"),
    ("ｹﾞ", "ゲ"),
    ("ｺﾞ", "ゴ"),
    ("ｻﾞ", "ザ"),
    ("ｼﾞ", "ジ"),
    ("ｽﾞ", "ズ"),
    ("ｾﾞ", "ゼ"),
    ("ｿﾞ", "ゾ"),
    ("ﾀﾞ", "ダ"),
    ("ﾁﾞ", "ヂ"),
    ("ﾂﾞ", "ヅ"),
    ("ﾃﾞ", "デ"),
    ("ﾄﾞ", "ド"),
    ("ﾊﾞ", "バ"),
    ("ﾋﾞ", "ビ"),
    ("ﾌﾞ", "ブ"),
    ("ﾍﾞ", "ベ"),
    ("ﾎﾞ", "ボ"),
    ("ﾊﾟ", "パ"),
    ("ﾋﾟ", "ピ"),
    ("ﾌﾟ", "プ"),
    ("ﾍﾟ", "ペ"),
    ("ﾎﾟ", "ポ"),
    ("ｳﾞ", "ヴ"),
    ("ｱ", "ア"),
    ("ｲ", "イ"),
    ("ｳ", "ウ"),
    ("ｴ", "エ"),
    ("ｵ", "オ"),
    ("ｶ", "カ"),
    ("ｷ", "キ"),
    ("ｸ", "ク"),
    ("ｹ", "ケ"),
    ("ｺ", "コ"),
    ("ｻ", "サ"),
    ("ｼ", "シ"),
    ("ｽ", "ス"),
    ("ｾ", "セ"),
    ("ｿ", "ソ"),
    ("ﾀ", "タ"),
    ("ﾁ", "チ"),
    ("ﾂ", "ツ"),
    ("ﾃ", "テ"),
    ("ﾄ", "ト"),
    ("ﾅ", "ナ"),
    ("ﾆ", "ニ"),
    ("ﾇ", "ヌ"),
    ("ﾈ", "ネ"),
    ("ﾉ", "ノ"),
    ("ﾊ", "ハ"),
    ("ﾋ", "ヒ"),
    ("ﾌ", "フ"),
    ("ﾍ", "ヘ"),
    ("ﾎ", "ホ"),
    ("ﾏ", "マ"),
    ("ﾐ", "ミ"),
    ("ﾑ", "ム"),
    ("ﾒ", "メ"),
    ("ﾓ", "モ"),
    ("ﾔ", "ヤ"),
    ("ﾕ", "ユ"),
    ("ﾖ", "ヨ"),
    ("ﾗ", "ラ"),
    ("ﾘ", "リ"),
    ("ﾙ", "ル"),
    ("ﾚ", "レ"),
    ("ﾛ", "ロ"),
    ("ﾜ", "ワ"),
    ("ｦ", "ヲ"),
    ("ﾝ", "ン"),
    ("ｧ", "ァ"),
    ("ｨ", "ィ"),
    ("ｩ", "ゥ"),
    ("ｪ", "ェ"),
    ("ｫ", "ォ"),
    ("ｬ", "ャ"),
    ("ｭ", "ュ"),
    ("ｮ", "ョ"),
    ("ｯ", "ッ"),
    ("｡", "。"),
    ("､", "、"),
    ("｢", "「"),
    ("｣", "」"),
    ("･", "・"),
    ("ｰ", "ー"),
    (" ", "　"),
    ("ﾞ", "゛"),
    ("ﾟ", "゜"),
]

_FULL_TO_HALF = {full: half for half, full in _MAPPING}


class KatakanaConverter:
    @staticmethod
    def halfToFull(source: str | None) -> str | None:
        if source is None:
            return None
        sb: list[str] = []
        i = 0
        while i < len(source):
            c = source[i]
            if not KatakanaConverter._isHalfKatakana(c):
                sb.append(c)
                i += 1
                continue
            found = False
            rest = source[i:]
            for half, full in _MAPPING:
                if half and rest.startswith(half):
                    sb.append(full)
                    i += len(half)
                    found = True
                    break
            if not found:
                sb.append(c)
                i += 1
        return "".join(sb)

    @staticmethod
    def fullKatakanaToHalf(source: str) -> str:
        chars = list(source)
        i = 0
        while i < len(chars):
            half = _FULL_TO_HALF.get(chars[i])
            if half is None:
                i += 1
                continue
            chars[i] = half[0]
            if len(half) == 2:
                chars.insert(i + 1, half[1])
                i += 1
            i += 1
        return "".join(chars)

    @staticmethod
    def hiraganaToKatakana(source: str) -> str:
        out: list[str] = []
        for c in source:
            code = ord(c)
            if ord("ぁ") <= code <= ord("ん"):
                out.append(chr(code - ord("ぁ") + ord("ァ")))
            else:
                out.append(c)
        return "".join(out)

    @staticmethod
    def fullKatakanaToHiragana(source: str) -> str:
        out: list[str] = []
        for c in source:
            code = ord(c)
            if ord("ァ") <= code <= ord("ン"):
                out.append(chr(code - ord("ァ") + ord("ぁ")))
            else:
                out.append(c)
        return "".join(out)

    @staticmethod
    def _isHalfKatakana(c: str) -> bool:
        code = ord(c)
        return (0xFF61 <= code <= 0xFF9F) or c == " "
