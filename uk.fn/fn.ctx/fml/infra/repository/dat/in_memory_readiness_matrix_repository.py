"""InMemoryReadinessMatrixRepository — In-memory implementation cho DAT-001 (testing/dev).

Production sẽ thay bằng DB repository.
"""
from __future__ import annotations

from threading import RLock

from fml.dom.dat.readiness_matrix import PackReadiness, ReadinessMatrix, SourceReadiness, TodoItem
from fml.dom.dat.readiness_matrix_repository import ReadinessMatrixRepository


class InMemoryReadinessMatrixRepository(ReadinessMatrixRepository):
    """In-memory repository cho ReadinessMatrix (testing/dev only)."""

    def __init__(self) -> None:
        self._store: dict[str, ReadinessMatrix] = {}
        self._lock = RLock()
        self._seed_default()

    def _seed_default(self) -> None:
        """Seed dữ liệu mẫu cho kỳ 2026-Q2 (prototype LOCKED_V2)."""
        matrix = ReadinessMatrix(
            period_id="2026-Q2",
            packs=[
                PackReadiness(
                    pack_id="Dupont",
                    label="Dupont",
                    sources=[
                        SourceReadiness("BCTC", "OK", as_of="2026-07-15", error_count=0),
                        SourceReadiness("NH", "STALE", as_of="2026-06-30", error_count=0),
                        SourceReadiness("AR", "OK", as_of="2026-07-10"),
                        SourceReadiness("AP", "OK", as_of="2026-07-10"),
                        SourceReadiness("Drivers", "OK", as_of="2026-07-12"),
                    ],
                    overall_status="READY",
                ),
                PackReadiness(
                    pack_id="TS_RANGE",
                    label="TS RANGE",
                    sources=[
                        SourceReadiness("BCTC", "MISSING"),
                        SourceReadiness("NH", "MISSING"),
                        SourceReadiness("AR", "MISSING"),
                        SourceReadiness("AP", "MISSING"),
                        SourceReadiness("Drivers", "MISSING"),
                    ],
                    overall_status="MISSING",
                ),
                PackReadiness(
                    pack_id="CF-02",
                    label="CF-02",
                    sources=[
                        SourceReadiness("BCTC", "OK", as_of="2026-07-15"),
                        SourceReadiness("NH", "OK", as_of="2026-07-10"),
                        SourceReadiness("AR", "OK", as_of="2026-07-10"),
                        SourceReadiness("AP", "OK", as_of="2026-07-10"),
                        SourceReadiness("Drivers", "STALE", as_of="2026-05-01"),
                    ],
                    overall_status="WARNING",
                ),
            ],
            certification_status="DRAFT",
            todo_list=[
                TodoItem("Nạp BCTC kỳ trước", "HIGH", deep_link="dat/006/a"),
                TodoItem("[DATA-06] nạp bulk LS", "MEDIUM", deep_link="dat/006/a"),
                TodoItem("[DATA-05] lịch vay", "LOW", deep_link="dat/005/a"),
            ],
        )
        matrix.set_refreshed_at("2026-11-15T00:00:00Z")
        self._store["2026-Q2"] = matrix

    def find_by_period(self, period_id: str) -> ReadinessMatrix | None:
        """Tìm ma trận sẵn sàng theo kỳ."""
        with self._lock:
            return self._store.get(period_id)

    def save(self, matrix: ReadinessMatrix) -> None:
        """Lưu ma trận (upsert)."""
        with self._lock:
            self._store[matrix.period_id] = matrix

    def find_history(self, from_period: str | None, to_period: str | None) -> list[ReadinessMatrix]:
        """Lấy lịch sử ma trận trong dải kỳ (trả về tất cả nếu không có filter)."""
        with self._lock:
            matrices = list(self._store.values())
        # Sort theo periodId
        matrices.sort(key=lambda m: m.period_id)
        if from_period:
            matrices = [m for m in matrices if m.period_id >= from_period]
        if to_period:
            matrices = [m for m in matrices if m.period_id <= to_period]
        return matrices