# D3 priors — lag × channel × industry + VSIC↔NHNN bucket (draft v0)

- Date: 2026-07-25
- Status: **draft / expert-elicitation scaffold** — NOT gold-labeled
- Purpose: Unblock TransmissionEngine defaults; every prior must show `confidence` and `basis`

## 1. Lag priors (months) — default bands

| Channel | Priority / SXKD SME | Risk-watch (BĐS, CK…) | Notes / basis |
|---------|---------------------|------------------------|---------------|
| A CreditRoom | 2–4 (mode 3) | 1–3 (mode 2) | Siết rủi ro thường nhanh hơn nới ưu tiên; VECM credit channel VN = short-run |
| B Rate | 3–6 | 3–6 | Pass-through LS cho vay DN chậm hơn room |
| C FXAdmin | 0–2 | 0–2 | Importer cảm ngay trên COGS |
| D Tax | 1–4 (theo kỳ kê khai) | 1–4 | Hard VB → Plan ngay; cash impact theo lịch thuế |
| E PublicCapex | 6–12 | n/a | Chuỗi thầu dài |
| F LicenseLand | 0–6 | 0–12 | Phụ thuộc giấy phép dự án |

**Rule:** UI hiển thị `lagMonths` từ industry edge; nếu thiếu → dùng mode của ô trên + badge `prior:draft`.

### SOE vs private (heterogeneous)

| Ownership | Modifier on lag | Modifier on magnitude | Status |
|-----------|-----------------|----------------------|--------|
| Private SME | 0 | 0 | default |
| SOE / high state % | +1 to +2 mo (slower market pass-through) | dampen adverse credit shocks (soft) | **note only** until calibrated |

## 2. VSIC ↔ NHNN bucket ontology (heuristic v0)

Official “lĩnh vực ưu tiên” is **policy language**, not a 1:1 VSIC table published as API. Mapping below is **BA heuristic** for seed / rules — must be human-confirmed per PolicyEvent.

### `priority_sme_sxkd` (support stance)

| VSIC (2-digit) | Name (short) | Why heuristic |
|----------------|--------------|---------------|
| A01–A03 | Nông nghiệp | Classic ưu tiên nông thôn |
| C10–C33 | Công nghiệp chế biến/chế tạo | SXKD / SME sản xuất |
| H49–H53 | Vận tải kho bãi | Hỗ trợ chuỗi SXKD (case-by-case) |
| J62–J63 | CNTT / dịch vụ thông tin | Động lực tăng trưởng / chuyển đổi số (soft) |

### `risk_watch` (control stance)

| VSIC | Name | Why heuristic |
|------|------|---------------|
| L68 | Kinh doanh BĐS | Thường trong nhóm tiềm ẩn rủi ro điều hành |
| K64–K66 | Tài chính / CK (phi NH) | Tập trung rủi ro thị trường vốn |
| F41–F43 | Xây dựng | Proxy rủi ro khi gắn dự án BĐS — **confirm per deal** |

### `neutral` / `unmapped`

- Mọi VSIC khác mặc định `unmapped` cho đến khi BA gắn stance trên PolicyEvent.
- **Forbidden:** auto-peer median từ VSIC khi unmapped.

## 3. Evidence sources for this draft

- Chỉ thị 01/CT-NHNN 2025 (ưu tiên SXKD / kiểm soát rủi ro)
- NHNN public messaging 2024–25 on room + priority lending
- Academic: VN credit-channel short-run; state-ownership moderator (2026)
- Product spine G0 channels A–F

## 4. What still blocks “gold”

1. Lawyer/BA gold labels on ≥20 PolicyEvents  
2. Empiric lag from bank/SME panel (not just elicitation)  
3. Official crosswalk document if NHNN/MPI publish sector lists with codes  

Until then: engine uses these priors with `prior:draft` + human confirm gate.
