"""Chuẩn hóa nhãn tham số evaluate trước khi trả về UI."""
from __future__ import annotations

import re


_CORRUPTED_JAPANESE_RANGES = (
    (0x3040, 0x30FF),  # Hiragana / Katakana
    (0x31F0, 0x31FF),  # Katakana extensions
    (0x3400, 0x9FFF),  # CJK unified ideographs
    (0xFF61, 0xFF9F),  # Half-width Katakana
)

_ACRONYMS = {
    "Apv": "APV",
    "Capex": "CapEx",
    "Cogs": "COGS",
    "Ebit": "EBIT",
    "Eps": "EPS",
    "Fcf": "FCF",
    "Nwc": "NWC",
    "Roa": "ROA",
    "Roe": "ROE",
    "Std": "Std.",
    "VaR": "VaR",
}


def has_corrupted_japanese(text: str) -> bool:
    """Nhận diện ký tự Nhật/half-width bị sót từ bản port dữ liệu cũ."""
    return any(
        start <= ord(char) <= end
        for char in text
        for start, end in _CORRUPTED_JAPANESE_RANGES
    )


def humanize_parameter_key(key: str) -> str:
    """Tạo nhãn English dễ đọc từ API key khi nhãn nguồn bị hỏng."""
    words = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", key).replace("_", " ").split()
    titled_words = [word[:1].upper() + word[1:] for word in words]
    return " ".join(_ACRONYMS.get(word, word) for word in titled_words)


def clean_parameter_label(key: str, label: str) -> str:
    """Không để ký tự lỗi truyền qua DTO evaluate."""
    return humanize_parameter_key(key) if has_corrupted_japanese(label) else label
