/**
 * Phase 0 honesty fix (Backend↔Frontend Capability & Provenance Audit): a shared, one-line note
 * for screens whose displayed value is REAL Formula Evaluate computation (a genuine network round-
 * trip to `func/001/a`'s backend, not a client-side fake) fed by LOCAL/mock input parameters —
 * the "MIXED" pattern documented in `docs/research/FRONTEND_DATA_SOURCE_AUDIT.md`. Reused verbatim
 * across all 14 MIXED screens rather than 14 separately-worded notes, so the disclosure stays
 * consistent and is trivially auditable/updatable in one place.
 *
 * Per the Honesty rule ("No fake capability. No mock success. No misleading status."): this note
 * must be visible whenever the value it describes is shown — it is not a footnote to remove later,
 * it is the correction to the previous silence about mock params + unlabeled fallback-on-error.
 */
export function formulaProvenanceNote(formulaLabel: string): string {
    return (
        `${formulaLabel} — tính bằng Formula Evaluate (gọi API thật tới func/001/a). ` +
        `Tham số đầu vào hiện là dữ liệu minh hoạ cục bộ, chưa kết nối lịch sử thật ` +
        `(xem REAL_DATA_READINESS_REASSESSMENT.md). Nếu API lỗi, màn hình hiển thị giá trị dự phòng cục bộ.`
    );
}
