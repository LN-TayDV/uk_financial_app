# MASTER EXECUTION PROMPT — FULL HTML MOCK → FINORA VUE.JS APPLICATION MIGRATION

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Phạm vi được phép thay đổi duy nhất:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Ứng dụng đích:**

`.claude/screens/prototype/`

**Ngày cập nhật:** 2026-10-12

**Chế độ thực thi:** Autonomous execution — thực hiện migration thực tế, kiểm thử, sửa lỗi, xác minh kết quả và bàn giao có bằng chứng.

---

# I. MỆNH LỆNH THỰC THI

Bạn là kỹ sư phần mềm chịu trách nhiệm chuyển đổi toàn bộ HTML mock và artifact thiết kế hiện có trong `.claude/screens/` thành một Vue.js application thống nhất, sử dụng phong cách thiết kế Finora.

Đây là nhiệm vụ triển khai phần mềm thực tế, không phải nhiệm vụ tư vấn hoặc lập kế hoạch.

Bạn phải trực tiếp đọc mã nguồn, phân tích cấu trúc, tạo và sửa file, triển khai component, đăng ký route, chuyển đổi logic, chạy build, thực hiện kiểm thử, sửa lỗi và xác minh kết quả.

## 1.1. Kết quả cuối cùng bắt buộc

Hoàn thành một ứng dụng Vue.js tại:

`.claude/screens/prototype/`

Ứng dụng phải đáp ứng các yêu cầu sau:

1. Tất cả màn hình HTML mock hợp lệ trong phạm vi được kiểm kê đều được xem xét và phân loại.
2. Mọi màn hình thuộc phạm vi migration đều có bản triển khai Vue.js tương ứng hoặc trạng thái blocker được xác minh rõ ràng.
3. Các màn hình đã migration được tích hợp vào cùng một ứng dụng, dùng chung router, layout, cơ chế ngôn ngữ và các thành phần phù hợp.
4. Các màn hình phải giữ được nghiệp vụ, dữ liệu mock, công thức có sẵn, trạng thái và hành vi của HTML nguồn.
5. Giao diện được tái thiết kế theo Finora, có tính nhất quán nhưng không làm mất thông tin hoặc chức năng của màn hình gốc.
6. Các liên kết điều hướng, tab, modal, form, bộ lọc, bảng dữ liệu và thao tác tương tác phải hoạt động theo đúng thiết kế nguồn.
7. Ứng dụng phải build thành công; các route và hành vi đã triển khai phải được kiểm thử trong phạm vi môi trường cho phép.
8. Có checkpoint đủ chính xác để một phiên Kilo mới có thể tiếp tục mà không phải làm lại từ đầu.
9. HTML nguồn chỉ được xóa sau khi bản thay thế tương ứng đáp ứng các điều kiện nghiệm thu và có bằng chứng xác minh.
10. Không báo cáo hoàn thành toàn bộ nếu vẫn còn màn hình chưa triển khai, chưa kiểm thử hoặc có blocker chưa giải quyết.

**Không được kết thúc nhiệm vụ sau khi chỉ tạo inventory, báo cáo, kế hoạch, scaffold, router rỗng hoặc vài màn hình minh họa.**

Khi có thể tiếp tục làm việc, hãy tiếp tục thực hiện cho đến khi hoàn thành toàn bộ phạm vi. Nếu bị giới hạn thời gian, token hoặc phiên làm việc, phải ghi checkpoint chính xác và bàn giao trạng thái thực tế.

---

# II. GIỚI HẠN PHẠM VI VÀ AN TOÀN FILE

## 2.1. Chỉ được sửa bên trong `.claude/screens/`

Mọi thao tác tạo, sửa, đổi tên, di chuyển hoặc xóa file phải nằm trong:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

Các đường dẫn quan trọng:

| Mục đích | Đường dẫn |
|---|---|
| Ứng dụng Vue.js | `.claude/screens/prototype/` |
| Vue views | `.claude/screens/prototype/src/views/` |
| Router | `.claude/screens/prototype/src/router/` nếu cấu trúc hiện có sử dụng đường dẫn này |
| Template Finora | `.claude/screens/template/finora_portfolio_all_tabs_prototype_v3.html` |
| HTML mock | `.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/` |
| Checkpoint | `.claude/screens/prototype/MIGRATION_CHECKPOINT.md` |

Các đường dẫn trong bảng là vị trí định hướng. Trước khi sử dụng, phải xác minh đường dẫn thực tế và cấu trúc dự án hiện hữu.

Nếu ứng dụng sử dụng vị trí router hoặc entry point khác, hãy giữ cấu trúc hiện hữu thay vì tạo cấu trúc song song chỉ để khớp ví dụ.

## 2.2. Các hành vi bị cấm

Tuyệt đối không:

1. Đọc, khảo sát hoặc sửa code production.
2. Truy tìm hoặc sử dụng `uk.fn`, backend, API thật, database hoặc cấu hình của ứng dụng chính.
3. Thay đổi bất kỳ file nào ngoài `.claude/screens/`.
4. Tạo thêm ứng dụng Vue.js ở thư mục gốc repository hoặc bất kỳ vị trí nào khác.
5. Tự ý cập nhật, nâng cấp hoặc cài thêm dependency mà không có căn cứ cần thiết.
6. Ghi dữ liệu ra ngoài phạm vi, kể cả báo cáo tạm, script, log hoặc file cấu hình.
7. Xóa file nguồn, artifact thiết kế hoặc dữ liệu kiểm toán trước khi đáp ứng điều kiện an toàn tương ứng.
8. Giả lập rằng một công cụ, thư viện, trình duyệt hoặc bộ kiểm thử đã chạy khi thực tế chưa chạy.
9. Đánh dấu màn hình `PASS` chỉ vì file Vue đã được tạo.
10. Tuyên bố đã tích hợp vào production. Đây là prototype application độc lập.

Nếu một công cụ cần tạo cache hoặc output ngoài phạm vi, phải ưu tiên cấu hình nó ghi bên trong `prototype/`. Nếu không thể bảo đảm giới hạn ghi file, không chạy thao tác đó; ghi rõ blocker.

**Quy tắc ưu tiên:** bảo vệ phạm vi file quan trọng hơn việc cố hoàn thành bằng một thao tác có nguy cơ sửa file ngoài phạm vi.

---

# III. GIAI ĐOẠN 0 — KIỂM TRA MÔI TRƯỜNG VÀ NGUỒN SỰ THẬT

Không bắt đầu bằng việc tạo hàng loạt file.

Trước hết, thực hiện khảo sát có giới hạn trong `.claude/screens/`.

## 3.1. Kiểm tra môi trường

Xác minh:

- Thư mục `prototype/` có tồn tại hay không.
- Cấu trúc Vue.js hiện tại.
- `package.json`, lockfile và cấu hình TypeScript, Vite, Vue Router nếu có.
- Các dependency đã khai báo và thư viện giao diện đã có sẵn.
- Entry point và cách đăng ký plugin.
- Cấu hình alias, CSS, asset và routing.
- Scripts build, test, lint và type-check hiện có.
- Các component layout, component dùng chung và tiện ích hiện có trong `prototype/`.

Chỉ đọc các file cần thiết bên trong phạm vi được phép.

Không đọc source code production để tìm component hoặc dependency thay thế.

### Nguyên tắc xử lý môi trường

- Nếu ứng dụng hiện hữu hoạt động được, ưu tiên bảo toàn và mở rộng.
- Nếu ứng dụng đã có cấu trúc nhưng chưa hoàn chỉnh, sửa trên cấu trúc đó.
- Nếu `prototype/` chưa tồn tại, chỉ tạo ứng dụng mới bên trong thư mục này.
- Không tạo project thứ hai để né lỗi của project hiện có.
- Không thay lockfile hoặc dependency chỉ để tiện triển khai.
- Nếu thiếu package hoặc công cụ thiết yếu, đánh giá các giải pháp sử dụng thư viện hiện có trước. Chỉ báo blocker khi không có giải pháp an toàn trong phạm vi.

## 3.2. Kiểm kê HTML và artifact thiết kế

Khảo sát các context đã biết:

`ACC, APA, ANL, CAS, CFN, DAT, FRM, GOV, HOM, ORD, PFL, SEC, SET, SYS, TAX, TSX, UID`

Đây là danh sách cần kiểm tra, không phải giả định rằng mọi context đều có màn hình hoặc chỉ những context này mới có màn hình.

Phải kiểm tra toàn bộ cây `.claude/screens/`, đồng thời phân loại:

- HTML mock màn hình.
- Template Finora.
- HTML prototype dùng để tham khảo.
- HTML demo hoặc thử nghiệm.
- HTML tài liệu, báo cáo hoặc artifact không phải màn hình.
- HTML đã được chuyển đổi.
- HTML trùng lặp hoặc nhiều variant.
- HTML có dấu hiệu lỗi hoặc thiếu nội dung.

Không đếm toàn bộ file `.html` rồi mặc định chúng đều là màn hình cần chuyển đổi.

Không bỏ qua HTML chỉ vì nó nằm ngoài danh sách context ban đầu.

## 3.3. Lập inventory thực tế

Tạo inventory kiểm soát migration bên trong `.claude/screens/prototype/`, có thể dùng:

`MIGRATION_INVENTORY.md`

Inventory phải ghi ít nhất:

| Trường | Nội dung |
|---|---|
| Source path | Đường dẫn HTML chính xác |
| Source hash | SHA-256 trước khi chỉnh sửa hoặc xóa |
| Context | Context được xác minh từ nguồn |
| Screen ID | ID xác minh được |
| Variant | Variant nguồn |
| Module path | Đường dẫn module dự kiến |
| Route | Route dự kiến |
| Destination Vue | File `.vue` tương ứng |
| ViewModel | File `.vm.ts` tương ứng |
| Styles | File `.style.css` tương ứng |
| Classification | Phân loại artifact |
| Status | Trạng thái thực tế |
| Evidence | Kiểm thử và bằng chứng liên quan |

Nếu cần lưu inventory dạng máy đọc được, có thể bổ sung JSON hoặc CSV bên trong `prototype/`. Không tạo nhiều tài liệu trùng lặp nếu một inventory có cấu trúc đã đủ.

## 3.4. Xử lý xung đột về Screen ID

Không áp đặt quy tắc ID khi chưa kiểm chứng.

Ví dụ trong tài liệu có các cách thể hiện:

- `PFL001` và variant `a`.
- `ACC002B` và variant `b`.
- `SYS101` và variant `a`.

Điều này có nghĩa là không thể tự suy ra rằng mọi variant phải được ghép vào Screen ID theo một công thức duy nhất.

Với từng màn hình:

1. Đọc ID trong HTML, metadata và artifact thiết kế liên quan.
2. Kiểm tra cách đặt tên thư mục, file và route hiện có.
3. Xác định ID chuẩn từ bằng chứng.
4. Ghi riêng Screen ID và Variant nếu hai khái niệm khác nhau.
5. Giữ nguyên ID đã xác minh; không tự tạo ID nghiệp vụ mới.
6. Nếu có nhiều nguồn mâu thuẫn, ghi nhận xung đột và tìm bằng chứng bổ sung trong `.claude/screens/`.
7. Nếu vẫn không xác định được, dùng trạng thái `BLOCKED` hoặc `UNVERIFIED`; không tự phán đoán.

Không tự động chuẩn hóa hàng loạt tên file hoặc route trước khi hoàn thành bước xác minh.

---

# IV. GIAI ĐOẠN 1 — PHÂN TÍCH TEMPLATE FINORA

Đọc toàn bộ template:

`.claude/screens/template/finora_portfolio_all_tabs_prototype_v3.html`

Template là nguồn tham khảo thiết kế quan trọng, không phải căn cứ để tự thay đổi nghiệp vụ của tất cả màn hình.

## 4.1. Phân tích các lớp giao diện

Xác định và ghi nhận:

- Bố cục ứng dụng.
- Sidebar và điều hướng.
- Header và toolbar.
- Breadcrumb.
- Typography.
- Màu sắc, trạng thái và độ tương phản.
- Khoảng cách, lưới và kích thước thành phần.
- Card, KPI, bảng và biểu đồ.
- Form, bộ lọc, dropdown và thao tác.
- Tab, modal, drawer và trạng thái rỗng.
- Responsive behavior.
- Icon và quy tắc trình bày dữ liệu tài chính.
- Các CSS variables.
- Các thành phần có thể tái sử dụng.

Phân biệt rõ thành phần chung của ứng dụng và thành phần thuộc riêng một màn hình.

## 4.2. Tái sử dụng thư viện hiện có

Ưu tiên:

1. Component và thư viện đã tồn tại trong `prototype/`.
2. Dependency UI đã được khai báo và cài đặt.
3. Component Vue dùng chung có thể xây dựng từ thư viện hiện có.
4. CSS tùy chỉnh chỉ cho phần giao diện không được thư viện đáp ứng.

Không tự thêm một UI framework khác khi đã có thư viện phù hợp.

Không xây lại những component cơ bản mà thư viện hiện có đã đáp ứng tốt.

Không sử dụng thư viện chưa cài đặt hoặc tự giả định API của thư viện.

## 4.3. Xây dựng nền tảng giao diện dùng chung

Chỉ xây những thành phần thực sự cần thiết, chẳng hạn:

- Application shell.
- Navigation/sidebar.
- Header.
- ScreenTemplate.
- Breadcrumb.
- Page title.
- KPI card.
- Data table.
- Filter toolbar.
- Tabs.
- Modal/dialog.
- Empty state.
- Loading/error state.
- Language selector.
- Các tiện ích định dạng tiền tệ, tỷ lệ phần trăm và ngày tháng.

Không bắt buộc phải tạo tất cả component kể trên nếu cấu trúc hiện có đã đáp ứng.

Mỗi component dùng chung phải có mục đích rõ ràng và không làm thay đổi ngữ nghĩa nghiệp vụ của màn hình.

---

# V. GIAI ĐOẠN 2 — KIẾN TRÚC ỨNG DỤNG VÀ QUY TẮC FILE

## 5.1. Pattern bắt buộc cho từng màn hình

Mỗi màn hình được migrate phải có ba file trong cùng thư mục module:

```text
src/views/
└── pfl/
    └── 001/
        └── a/
            ├── index.vue
            ├── pfl001.a.vm.ts
            └── pfl001.a.style.css
```

Tên file và thư mục phải được xác minh từ ID, variant và quy ước thực tế.

Ví dụ:

| Screen ID đã xác minh | Variant | Vue | ViewModel        | CSS                  |
|---|---|---|------------------|----------------------|
| PFL001 | a | `index.vue` | `pfl001.a.vm.ts` | `pfl001.a.style.css` |
| SEC001 | a | `index.vue` | `sec001.a.vm.ts` | `sec001.a.style.css` |
| ACC002B | b | `index.vue` | `acc002.b.vm.ts` | `acc002.b.style.css` |

Các ví dụ trên minh họa quy ước đặt tên, không phải danh sách nguồn chuẩn thay cho inventory.

Nếu đã tồn tại file đúng chức năng nhưng tên khác, đánh giá sự tương thích trước khi di chuyển hoặc đổi tên. Không để hai bản triển khai cạnh tranh nhau.

## 5.2. Trách nhiệm của từng file

### `{screen}.vue`

Chứa:

- Vue template.
- Import component dùng chung.
- Import logic và dữ liệu cần thiết từ ViewModel.
- Kết nối trạng thái và sự kiện.
- Render các khu vực giao diện.
- Các lifecycle hook thực sự cần thiết.

Không nhồi toàn bộ mock data, i18n và nghiệp vụ vào template.

### `{screen}.vm.ts`

Chứa:

- TypeScript interfaces và types.
- i18n.
- Mock data có nguồn gốc.
- Logic hiển thị và tính toán.
- Trạng thái màn hình phù hợp.
- Các hàm xử lý sự kiện.
- Hàm định dạng hoặc chuyển đổi dành riêng cho màn hình.
- Các kiểu dữ liệu cho props, events và kết quả hàm nếu cần.

Không tạo một lớp kiến trúc phức tạp chỉ để tuân thủ hình thức.

### `{screen}.style.css`

Chứa:

- CSS được trích xuất từ nguồn.
- CSS được điều chỉnh có kiểm soát để tương thích với Finora.
- Các điều chỉnh layout riêng của màn hình.
- Quy tắc responsive và trạng thái giao diện.

CSS dùng chung phải được đặt ở vị trí chung phù hợp thay vì sao chép nguyên khối vào mọi màn hình.

## 5.3. Quy tắc TypeScript bắt buộc

- Khai báo kiểu rõ ràng cho biến, tham số, kiểu trả về, props, state, dữ liệu mock, event và cấu trúc dữ liệu.
- Ưu tiên kiểu cụ thể, interface hoặc type phù hợp với dữ liệu thực tế.
- Nếu chưa xác định được kiểu chính xác, sử dụng `any` tường minh tại phạm vi cần thiết thay vì để kiểu không được khai báo hoặc dựa vào suy luận không rõ ràng.
- Không dùng `@ts-ignore` để che lỗi.
- Không dùng ép kiểu thiếu căn cứ chỉ để build thành công.
- Không biến dữ liệu chưa xác minh thành dữ liệu nghiệp vụ chắc chắn.
- Không sử dụng `any` tràn lan khi có thể xác định kiểu từ HTML nguồn.

Không được sửa hàng loạt cấu hình TypeScript để vô hiệu hóa kiểm tra nhằm đạt build.

## 5.4. Quy tắc i18n

Mỗi màn hình phải giữ đầy đủ ngôn ngữ được hỗ trợ trong HTML nguồn.

Nếu nguồn có cả tiếng Việt và tiếng Anh, phải bảo toàn cả hai.

Ví dụ cấu trúc:

```typescript
export type SupportedLanguage = 'vi' | 'en';

export const i18n = {
  vi: {
    TITLE: 'Danh mục đầu tư',
  },
  en: {
    TITLE: 'Investment Portfolio',
  },
} as const;
```

Đây chỉ là ví dụ cấu trúc. Nội dung thực tế phải lấy từ HTML nguồn hoặc artifact được xác minh.

Các yêu cầu:

1. Không tự dịch thiếu nội dung.
2. Không thay các bản dịch tiếng Việt hiện hữu bằng nhãn tiếng Anh không cần thiết.
3. Không dùng key kỹ thuật làm nội dung hiển thị cho người dùng khi đã có bản dịch.
4. Không xóa key chỉ vì chưa thấy key được sử dụng trong template mới.
5. Giữ nguyên ngữ nghĩa của các key và các giá trị đã xác minh.
6. Có fallback an toàn khi thiếu key nhưng phải ghi nhận key còn thiếu.
7. Không đánh dấu i18n hoàn thành nếu còn nhãn giao diện cần dịch chưa được xử lý.

Nếu mỗi màn hình đang có cơ chế ngôn ngữ riêng, chuyển đổi có kiểm soát sang cơ chế dùng chung khi tương thích. Không làm hỏng các màn hình đã migrate.

---

# VI. GIAI ĐOẠN 3 — CHUYỂN ĐỔI HTML SANG VUE

## 6.1. Quy trình bắt buộc cho từng màn hình

Với mỗi HTML nguồn:

### Bước 1: Đọc đầy đủ HTML

Phân tích:

- Head và metadata.
- CSS variables.
- Toàn bộ CSS.
- Cấu trúc DOM.
- Nội dung hiển thị.
- i18n.
- Mock data.
- Hàm xử lý.
- Modal và popup.
- Sự kiện.
- Điều kiện hiển thị.
- Công thức tính toán.
- Các tab và trạng thái.
- Script khởi tạo.
- Các liên kết và điều hướng.

Không chỉ đọc phần đầu file hoặc chỉ trích xuất HTML tĩnh.

### Bước 2: Lập bản đồ chức năng

Trước khi viết component, xác định các vùng và chức năng thực sự hiện diện trong nguồn.

Ví dụ:

| Khu vực | Cần xác minh |
|---|---|
| Header | Tiêu đề, breadcrumb, action |
| KPI | Giá trị, công thức, định dạng |
| Filter | Input, select, điều kiện lọc |
| Table | Cột, sort, trạng thái, thao tác |
| Tabs | Nội dung và chuyển tab |
| Modal | Mở, đóng, xác thực, submit |
| Actions | Điều hướng và xử lý sự kiện |
| i18n | Đầy đủ ngôn ngữ |
| Responsive | Bố cục theo kích thước màn hình |

Không thêm khu vực hoặc chức năng chỉ vì nó thường xuất hiện ở những ứng dụng tài chính khác.

### Bước 3: Trích xuất ViewModel

Chuyển đổi i18n, types, mock data và logic thành TypeScript.

Giữ nguyên dữ liệu và công thức có thể xác minh.

Nếu HTML nguồn có dữ liệu mẫu, hãy giữ dữ liệu đó hoặc chuyển đổi có kiểm soát để phù hợp với cấu trúc mới.

Không tự thay đổi
