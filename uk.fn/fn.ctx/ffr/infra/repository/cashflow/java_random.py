"""Java ``String.hashCode`` + ``java.util.Random`` for fake-data parity."""
from __future__ import annotations


def javaStringHashcode(value: str) -> int:
    h = 0
    for ch in value:
        h = (31 * h + ord(ch)) & 0xFFFFFFFF
    if h >= 0x80000000:
        h -= 0x100000000
    return h


class JavaRandom:
    """Minimal port of ``java.util.Random`` (48-bit LCG)."""

    _MASK = (1 << 48) - 1
    _MULTIPLIER = 0x5DEECE66D
    _ADDEND = 0xB

    def __init__(self, seed: int) -> None:
        self._seed = (int(seed) ^ self._MULTIPLIER) & self._MASK

    def _next(self, bits: int) -> int:
        self._seed = (self._seed * self._MULTIPLIER + self._ADDEND) & self._MASK
        return self._seed >> (48 - bits)

    def nextInt(self, bound: int) -> int:
        if bound <= 0:
            raise ValueError("bound must be positive")
        if (bound & -bound) == bound:
            return (bound * self._next(31)) >> 31
        while True:
            bits = self._next(31)
            val = bits % bound
            if bits - val + (bound - 1) >= 0:
                return val
