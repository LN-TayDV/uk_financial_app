# Best-First shell pass — báo cáo cuối (2026-08-01)

## Tóm tắt

- Baseline + residual: audit **P0=0** toàn `view/**` (`--fail-on-p0` exit 0).
- SEALED mẫu `cfo/001`, `cf/004`: **không đụng**.
- Session này sửa residual checklist: save ngoài `#actions`, title tự viết, Tính thử in-line.
- Modal: FORM-001 Tính thử → `app-shell-dialog`; `func/001` nts-modal vẫn INFO OK.
- view-vm edited: form001/002 · cfo003/004 → **4/4 PASS**.
- **Không commit.**

## Bảng theo lô

### Lô A — Decision (`home`/`cfo`/`cf`/`apar`)

| Màn | Đổi | Modal | Nợ |
|-----|-----|-------|-----|
| `cfo/003` | Lưu dự án → `#actions` primary | explain sẵn | — |
| `cfo/004` | Lưu kế hoạch → `#actions` primary | — | — |
| `home/001` · `cf/001` | — (đã seal pattern) | — | P1 ADR-FE-06 dashboard |
| `cfo/001` · `cf/004` | SEALED — skip | OK | — |
| còn lại A | đã migrate P5 | app-shell-dialog where needed | — |

### Lô B — DATA/GOV

| Màn | Đổi | Modal | Nợ |
|-----|-----|-------|-----|
| tất cả | không P0 mới | GOV confirm OK | Lưu detail `nts-button-link` (in-panel form — không P0) |

### Lô C — SYS/FORM/FUNC

| Màn | Đổi | Modal | Nợ |
|-----|-----|-------|-----|
| `form/001` | `#actions` Tính thử/Nhân bản/Đóng băng · preview → dialog | **chuẩn hóa** | — |
| `form/002` | Lưu & Kích hoạt → `nts-button` primary | — | — |
| `func/001` | bỏ `title`/`subtitle` tự viết | nts-modal footer INFO | build katex/scss (infra) |
| sys/* | — | — | Lưu = button-link trong `#actions` (optional primary) |

## Audit

```bash
python .cursor/fn-sceen/vue-ui-components/_tools/audit_screen_shell.py --fail-on-p0
# hoặc: cd uk.vue/src/main/webapp && npm run audit:screen-shell
```

**Kết quả:** `P0=0` · `P1=2` (`home/001`, `cf/001` dashboard) · EXIT 0.

## FRONTIER còn lại

| ID / item | Lý do |
|-----------|--------|
| ADR-FE-01…03 | BA/ticket — không làm |
| ADR-FE-06 | Nested `app-dashboard-layout` intentional P1 |
| ADR-FE-04/05 | DONE |
| Detail `nts-button-link` Lưu | Pattern form in-panel / `#actions` — không P0; optional → `nts-button` |
| `func/001` build | esbuild loader scss/KaTeX — infra, ngoài shell |

## Smoke mắt đề xuất (8–10)

HOME-001 · CFO-001/002/003 · CF-004 · APAR-001 · FORM-001 (dialog Tính thử) · DATA-004 · GOV-001 · SYS-101  
Checklist: title 1 lần · nút function-bar · số fmt · không banner · dialog footer.
