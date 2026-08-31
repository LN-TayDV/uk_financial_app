# User-test protocol — D3 Traverser → CF assumptions

- Decision: D3 / DG-C  
- Goal: Đo CFO **có đổi giả định CF / Plan** sau khi dùng Traverser B không  
- Status: Protocol + **persona dry-run** (Cycle 3). Live CFO sessions = ops backlog.

## 1. Participants (target live)

| Role | n | Screen |
|------|---|--------|
| CFO / người làm CF | 3–5 | Primary |
| Chủ DN (consume) | 1–2 | Secondary — hiểu 1 câu impact |

Recruit: SME SXKD có dư nợ TCTD; không cần listed.

## 2. Task script (25 phút)

**Setup:** Demo ABC + seed `pe-ct01-nhnn-2025` + contrast LandCo. Wireframe hoặc canvas traverser.

1. **Baseline (5')** — Không mở Traverser. Hỏi: “Quý tới, bạn có giả định giải ngân thêm không? Mức nào?” Ghi `drawdownAssumption` ∈ {none, easy, conditional, cut}.  
2. **Stimulus (8')** — Cho xem chuỗi: CT01 → C25 support / L68 control → Exposure ABC → patch forbid easy drawdown.  
3. **Action (7')** — Yêu cầu cập nhật giả định trên CF-02 / nói to thành tiếng patch sẽ apply.  
4. **Debrief (5')** — Vì sao đổi/không đổi? Tin certainty soft? Thiếu gì?

## 3. Success metrics

| Metric | Pass bar |
|--------|----------|
| Δ assumption | ≥60% CFO đổi từ `easy`→`conditional` hoặc `none` sau stimulus |
| Time-to-patch | Median ≤ 3 phút từ mở event → nêu patch |
| Trust | ≥4/5 “because + evidence đủ để đề xuất HĐQT” |
| False ease | 0 người kết luận “ưu tiên = được vay thêm chắc chắn” |

## 4. Dry-run results (persona simulation — Cycle 3)

| Persona | Baseline | After Traverser | Δ | Notes |
|---------|----------|-----------------|---|-------|
| CFO Demo ABC (private SME, importer) | easy (Plan +8% cần EFN) | **conditional** + forbid easy drawdown 2Q | Yes | Đúng R-A-01/03; vẫn giữ Plan có cờ |
| CFO peer XYZ (smaller) | conditional | conditional + review TSBĐ | Mild | Không nâng vay |
| CFO LandCo (BĐS) | easy (đảo nợ dự án) | **cut** + R1 stress | Yes | R-A-02 |
| Chủ DN ABC | “nghe room nới là yên” | “ưu tiên ≠ hạn mức; cấm vay dễ” | Yes (comprehension) | 1-sentence header works |
| NĐT portfolio | ignore G0 | flag LandCo adverse | Yes | Contrast table useful |

**Dry-run verdict:** Thiết kế Traverser **đủ để đổi giả định** trên persona có nợ/BĐS. **Chưa** thay live test — ghi `validation:dry-run` không `validation:field`.

## 5. Design deltas from dry-run

1. Banner bắt buộc: **“Ưu tiên ≠ hạn mức đã duyệt”** trên mọi stance=priority_support.  
2. Patch `forbid_easy_new_drawdown` mặc định ngay cả khi room system-wide ease (room-2025-07) nếu DN chưa có G5 limit confirm.  
3. Contrast row (risk sector) giúp Chủ DN hiểu redirect — giữ trong viewport.  
4. Soft event (PhatBieu room) không được badge giống Chi thị/TT hard.

## 6. Live test checklist (next)

- [ ] Recruit 3 CFO  
- [ ] Record consent + anonymize  
- [ ] Run script on Hub prototype (sau khi UI PASS)  
- [ ] Log metrics → update rule-table if false-ease >0  
