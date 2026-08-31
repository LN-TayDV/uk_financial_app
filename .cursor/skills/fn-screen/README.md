# fn-screen — Screen Detail + SPA chrome + corpus (**ARCHIVE**)

> **2026-08-06:** Không phải SoT UI sản phẩm. SoT = Vue `uk.fn` — xem `CONSOLIDATION.md` + `fn-router.mdc`.  
> Chỉ mở khi user nói «đệ quy» SPA hoặc nghiên cứu FIN* lịch sử.

```
skills/fn-screen/
├── src/{FIN}/           Screen Detail (doc·content·html·js·css) — cursorignore
├── spa/                 shared chrome · tokens · build → spa.html — cursorignore
├── registry/            FN-SCREEN-REGISTRY.md
├── reviews/             Critical/Visual reviews (ex-rules/08)
├── quality/             Quality Report · UX Compliance
├── catalog/ · mock/ · research/   BA corpus (ex-rules/09)
└── README.md
```

Law (numbered SKILL only): `../rules/` — Recursive  
`../rules/01-constitution/02_recursive-deployment/SKILL.md`

## Build / Preview

```powershell
cd skills/fn-screen/spa
powershell -File _tools/build-spa.ps1
powershell -File _tools/serve-spa.ps1
```

**Cấm:** sửa tay `spa.html` · nhét Rule vào `src/` · CSS nghiệp vụ màn trong global spa (trừ token) · dùng FIN* làm SoT cho màn Vue mới.
