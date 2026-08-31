# Tiêu chuẩn định dạng code — financial-app Screen Agent (Phase Coder)

> Khớp **repo hiện tại** + thực hành phổ biến (Google Java Style lite, Vue/TS convention).  
> Agent **không** reformat toàn file — surgical diff only.

---

## 1. Nguyên tắc vàng

| # | Rule |
|---|------|
| 1 | **Match file đang sửa** — indent, brace style, import order của file đó |
| 2 | **Minimal diff** — không reformat unrelated lines |
| 3 | **Comment nghiệp vụ = theo ngôn ngữ file xung quanh (VN/JA/EN)** — match file đang sửa, không ép 1 ngôn ngữ cố định ([root `CLAUDE.md`](../../../../../CLAUDE.md) là SSOT) |
| 4 | Sau sửa: **`ReadLints`** file đã chạm (Java/TS/Vue) |

---

## 2. Java (BE)

| Hạng mục | Quy ước |
|----------|---------|
| Package | `nts.uk.ctx.pr.{context}.{layer}...` |
| Class | PascalCase; WS suffix `WebService`, Finder `Finder` |
| Method | camelCase; private helper rõ nghĩa |
| Field injection | `@Inject` (CDI) — không đổi sang constructor trừ task refactor |
| Null | Prefer `Optional`; guard NPE tại boundary WS/DTO |
| Exception business | Framework NTS — không raw `RuntimeException` cho nghiệp vụ |
| Import | Không wildcard `import java.util.*` nếu file hiện tại không dùng |
| Line length | ~120 — wrap nếu file xung quanh wrap |

**Không chạy formatter cả project** — nếu repo sau này có Spotless, agent chạy chỉ module đã sửa.

---

## 3. TypeScript / Vue (FE)

| Hạng mục | Quy ước |
|----------|---------|
| File API | `api/{screenId}/index.ts` hoặc `api/{screenId}.ts` — theo màn đã có |
| Vuex | actions camelCase; types trong `*.i.ts` |
| ENDPOINTS | Key `SCREAMING_SNAKE` trong `endpoint.ts` |
| HTTP config | Giữ pattern `HEADER_NAME`, `notPg` — xem screen `workflow-fe-map.md` |
| async | `async/await` trong actions — khớp file hiện tại |

Sửa FE → `ReadLints` paths đã sửa.

---

## 4. Git diff discipline (chuẩn SWE agents)

- Chỉ file trong **BA §5 Files được phép sửa**
- Không đổi import/format cả file
- Không rename biến ngoài scope bug
- Không "cleanup" dead code unrelated

Review reject nếu diff > scope BA (trừ user mở rộng).

---

## 5. Test code style

Theo [agent-test-case-rule.md §3.1](../testing/agent-test-case-rule.md):

- `should_when` naming
- `@DisplayName("TM-xx: ...")` khi map test-matrix
- AssertJ `assertThat` — không JUnit `assertEquals` trộn lẫn trong file mới
- Mọi `@Test` trace TM catalog D3/D4 — [unit-test-vigilance.md](../testing/unit-test-vigilance.md)

---

## 6. So với chuẩn thế giới — chưa có trong repo

| Tool | Trạng thái | Agent |
|------|------------|-------|
| Spotless / google-java-format | Chưa trong agent rule | Không tự thêm |
| ESLint / Prettier CI | Có thể có ở uks.fe | ReadLints nếu sửa FE |
| EditorConfig | Khuyến nghị repo | Follow indent file |
| Conventional Commits | User rule | Chỉ khi user yêu cầu commit |

---

*Gap analysis: [global-standards-gap.md](./global-standards-gap.md)*
