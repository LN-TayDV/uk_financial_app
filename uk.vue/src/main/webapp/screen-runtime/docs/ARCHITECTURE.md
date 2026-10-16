# screen-runtime — Architecture

> SSOT cho layer ② (runtime màn hình UK monorepo). Chi tiết MVVM: [MVVM.md](./MVVM.md).

## Nguyên tắc

1. **Mọi màn hình qua `@Bean`** — metadata, lifecycle, layout, constraints; không walk `view/` lúc runtime.
2. **Kiến trúc MVVM** — `src/mvvm/` là core runtime; product code: `*.vm.ts` (ViewModel) + `index.vue` (View).
3. **Routing Singleton** — `screenRoutingCatalog` khởi tạo lúc `initCommon`; toàn bộ path từ sync; navigate tra catalog O(1); Bean VM lazy load.
4. **Path SSOT** — `src/url/screen-paths.ts`.
5. **Entity scan chỉ infra** — `build/screen-discovery`, `build/codegen`.

## MVVM layer map

| MVVM | Folder | Trách nhiệm |
|------|--------|-------------|
| **Registration** | `src/mvvm/registration/` | `@Bean`, `defineScreenRegistration`, registry, auto-bootstrap |
| **ViewModel** | `src/mvvm/view-model/` | `ScreenModel`, `getModel`, bindings, modal base |
| **View** | `src/mvvm/view/loaders/` + `layout/` + `dialog/` | Load `index.vue`; presentation shells |
| **Shell** | `src/mvvm/shell/` | `mountScreen`, `initCommon` — compose layout + lifecycle host |
| **Lifecycle** | `src/mvvm/lifecycle/` | init → mount → unmounted → destroy |
| **Constraints** | `src/mvvm/constraints/` | `vm.cst.*` |
| **Assets** | `src/mvvm/assets/` | cache, manifest, perf |
| **Platform** | `src/url/`, `src/navigation/` | `routing-graph` (lookup/URL), `routing-navigate` (program nav), `view-path-navigate` (soft/hard contract) |
| **Types** | `types/` | `@generated` — xem [types/README.md](../types/README.md) |

## Pipeline (main screen)

```
*.vm.ts @Bean
  → registration (registry + registerScreenView)
  → view/loaders (index.vue)
  → view-model (getModel + mountScreenView)
  → shell (mountScreen + ScreenLayout)
  → lifecycle (init → mount → destroy)
```

Chi tiết: `src/mvvm/pipeline.ts`, `src/mvvm/README.md`.

## Luồng sync (infra)

```
ProgramsManager.java          @Bean (*.vm.ts)
  programId, pPath, webAppId    path, screenId, layout, registerOnly
         │                              │
         └──────── buildSyncCatalog() ──┘
                        │
                        ▼  npm run uk -- sync
              routing-graph.generated.ts   ← ROUTING_GRAPH (path SSOT)
              screen-dev-loaders.generated.ts   ← dev import() only
              screen-bean-ids.d.ts
              screen-asset-manifest.json
```

**Quy tắc:** dev không khai báo `programId` / `programPath` trong `@Bean`. Thêm màn menu → sửa `ProgramsManager.java` + `@Bean` cùng path; chạy sync.

## Mô hình điều hướng màn hình (Screen Navigation Model)

Màn hình không được coi là đơn vị độc lập. Mọi màn hình phải được mô hình hóa theo ba loại quan hệ riêng biệt, dù chúng có thể liên kết trong một cấu hình thống nhất:

### 3.1 Quan hệ phân cấp (Hierarchy)

Xác định màn hình nào là cha, màn hình nào là con và màn hình nào thuộc nhánh sâu hơn. Hỗ trợ lồng nhau nhiều cấp (A → B → C → E …), không giới hạn một cấp cha–con.

Mỗi màn hình con phải có đúng một cha trong cây phân cấp. Cha con dùng để thể hiện cấu trúc nghiệp vụ và đường dẫn phân cấp (breadcrumb), không dùng để quyết định hiển thị menu chính.

### 3.2 Quan hệ điều hướng (Navigation)

Xác định từ màn hình, button, link, tab hoặc hành động nào người dùng có thể mở màn hình đích. Một màn hình có thể có nhiều entry point. Không được mặc định rằng mọi entry point đều là quan hệ cha–con.

Ví dụ: màn hình chính A có thể cung cấp link đến màn hình chính A2. Quan hệ liên kết chéo đó không tự biến A2 thành màn con của A.

### 3.3 Quan hệ ngữ cảnh (Context)

Xác định dữ liệu, đối tượng nghiệp vụ, bộ lọc, lựa chọn và trạng thái nào cần được truyền sang màn tiếp theo, kế thừa, thay đổi hoặc khôi phục khi quay lại. Hợp đồng ngữ cảnh được khai báo theo từng quan hệ điều hướng, không truyền toàn bộ state của màn cha một cách máy móc.

Khi di chuyển A → B → C, hệ thống phải xác định:
- Context nào được kế thừa, tham số nào bắt buộc, thông tin nào chỉ thuộc màn hiện tại.
- Trạng thái nào cần giữ lại khi quay về.
- Cách xử lý khi mở màn con từ nhiều nguồn khác nhau.
- Cách xử lý khi context thiếu, không hợp lệ hoặc đã thay đổi.

### Quy tắc thanh điều hướng chính (Main Navigation)

Thanh điều hướng chính chỉ chứa những màn hình được xác định rõ là **điểm vào nghiệp vụ cấp chính** (`isMainEntry`). Không đưa màn hình vào menu chính chỉ vì:

- Có route riêng.
- Có file SPEC riêng.
- Có component riêng.
- Được đăng ký trong router.
- Có thể mở trực tiếp bằng URL.
- Có button liên kết từ một màn hình khác.

Màn hình con ở bất kỳ độ sâu nào phải được truy cập theo luồng nghiệp vụ phù hợp (button, link, tab, bảng dữ liệu hoặc thao tác trên một đối tượng trên màn hình cha).

Không sửa lỗi bằng cách ẩn menu thủ công, CSS hoặc điều kiện tạm thời theo từng màn. Phải sửa nguồn cấu hình và quy tắc tạo navigation.

### Metadata mở rộng (`ScreenRegistration`)

`ScreenRegistration` được bổ sung các trường sau để khai báo nguồn chuẩn của điều hướng:

| Trường | Kiểu | Ý nghĩa |
|--------|------|---------|
| `parentScreen` | `string` | Screen ID của màn hình cha trong cây phân cấp (nếu là màn con). |
| `isMainEntry` | `boolean` | Đánh dấu màn là điểm vào cấp chính, được phép hiển thị trên thanh điều hướng chính. |
| `navigationRelationship` | `'hierarchy' \| 'cross-link'` | Loại quan hệ điều hướng: phân cấp cha–con hay liên kết chéo nghiệp vụ. |
| `contextContract` | `ContextContract` | Hợp đồng ngữ cảnh: `inherits` (context kế thừa), `requiredParams` (tham số bắt buộc), `restoreOnBack` (trạng thái khôi phục khi quay về). |

```typescript
export type ContextContract = {
    inherits?: string[];      // context key được kế thừa từ màn nguồn
    requiredParams?: string[]; // tham số bắt buộc phải có trước khi mở
    restoreOnBack?: string[];  // trạng thái cần khôi phục khi quay lại màn nguồn
};
```

### Verify gate

`node build/cli/verify-architecture.cjs`

Kiểm tra bổ sung (xem workflow kiểm định): màn con không xuất hiện trên menu chính, không có vòng lặp trong cây phân cấp, cha–con hợp lệ, cross-link không bị hiểu nhầm thành phân cấp, breadcrumb phản ánh đúng đường dẫn, back navigation không làm mất trạng thái quan trọng.

`node build/cli/verify-navigation-tree.cjs`

Kiểm tra cấp cấu hình cây điều hướng: màn con không được là điểm vào cấp chính, không có vòng lặp parentScreen, cha phải tồn tại, navigationRelationship=hierarchy phải đi kèm parentScreen, màn thiếu metadata điều hướng được đánh dấu cần review.
