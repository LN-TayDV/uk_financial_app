# fn-cf-002 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method dùng mock data. Cơ chế
> **E2 (khóa phiên bản → HOME alert)** đặc biệt dễ bị Coder "làm giả cho có" bằng cách viết code
> side-effect tưởng tượng sang module HOME — **cấm tuyệt đối**: mock chỉ hiển thị badge/preview
> cục bộ trong chính `cf002.a.vm.ts`.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật / side-effect cross-module (chưa tồn tại) |

---

# Method-01 — `runForecast()` / mock tính toán 13W

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[cf002.a.vm.ts]
  V --> SEL[Đọc kyDuBao + kichBan đã chọn]
  SEL --> CALC[Tính mock: hệ số kịch bản × baseline 13W]
  CALC --> STATE[weeklyRows, summary, ngayChamNguong]
  STATE --> P
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `kyDuBao`, `kichBan` (mock từ SET-CF-02) | `weeklyRows[]`, `summary{}`, `ngayChamNguong` |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Cf002A.runForecast()` | kịch bản → weeklyRows mock | Tính lại dự báo | ✅ |
| 2 | `Cf002A.saveVersion()` | weeklyRows hiện tại → push vào `versions[]` | Lưu snapshot | ✅ |
| 3 | `Cf002A.lockVersion(id)` | version → `lockStatus='LOCKED'`, `publishToHome` (local badge only) | Khóa | ✅ — **không side-effect cross-module** |
| 4 | `Cf002A.unlockVersion(id)` | version → `lockStatus='UNLOCKED'` | Mở khóa | ✅ |
| 5 | `Cf002A.compareVersions(a,b)` | 2 version id → overlay data | So sánh | ✅ |
| 6 | BE endpoint `/cf/forecast/*` | — | — | 🔒 Cấm tạo |
| 7 | Bất kỳ code ghi/đọc state module HOME thật | — | — | 🔒 Cấm tuyệt đối — chỉ mock preview local |

### 🔒 Không đụng

- Mọi ctx module BE cho `cf`.
- State/store thật của module HOME/GOV — không viết code "giả lập publish" chạm vào chúng.
- `uk.fn/fn.ctx/ffr`.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/cf/002/a/index.vue` | Method-01 |
| `view/cf/002/a/cf002.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Không viết side-effect giả sang module HOME/GOV thật
- [ ] Không đụng `uk.fn/fn.ctx/ffr`
- [ ] Test FE-only PASS
