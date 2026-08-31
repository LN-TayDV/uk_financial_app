"""nts.arc.file.archive.ExtractStatus."""
from __future__ import annotations

from enum import Enum


class ExtractStatus(Enum):
    SUCCESS = (0, "展開成功でした。")
    NOT_VALID_FILE = (1, "不正なファイルです。")
    NONE_CORRECT_PASSWORD = (2, "不正なパスワード。")
    NEED_PASSWORD = (3, "パスワードを入力してください。")

    def __init__(self, code: int, description: str) -> None:
        self.code = code
        self.description = description
