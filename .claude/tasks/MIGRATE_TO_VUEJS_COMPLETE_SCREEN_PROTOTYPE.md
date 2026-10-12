# KILO MASTER TASK — HOÀN THIỆN VUE.JS PROTOTYPE CHO TOÀN BỘ MÀN HÌNH TÀI CHÍNH

## 1. PHẠM VI VÀ QUY TẮC BẮT BUỘC

**Thư mục làm việc duy nhất:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

Mọi file được tạo, sửa, xóa, đổi tên, kiểm thử hoặc dùng làm checkpoint đều phải nằm trong thư mục này.

- Không đọc, khảo sát hoặc chỉnh sửa code production.
- Không truy tìm `uk.fn`, backend, API thật, database hoặc cấu hình của ứng dụng chính.
- Không sửa `package.json`, lockfile, cấu hình hay bất kỳ file nào bên ngoài thư mục được phép.
- Không tạo dự án ở thư mục gốc repository hoặc nơi khác.
- Không để thiếu backend, API hoặc dependency trở thành lý do dừng triển khai UI. Hãy tận dụng công cụ hiện có và mock data.
- Không tuyên bố đã tích hợp vào ứng dụng chính. Kết quả của task là **Vue.js prototype nằm trong `.claude\screens`**.

Danh sách Screen ID phải dựa trên `MATRIX.md` đã được cung cấp hoặc bản sao, mapping hiện có bên trong `.claude\screens`. Không tự ý tạo, xóa hoặc suy đoán Screen ID. Nếu không thể xác minh đầy đủ danh sách, ghi rõ giới hạn thay vì tự tìm kiếm code production.

## 2. QUY TẮC ĐẶT TÊN FILE VUE — KHÔNG ĐƯỢC VI PHẠM

Trước khi tạo code, kiểm tra các file và quy ước đặt tên hiện có **bên trong `.claude\screens`**.

Phải giữ đúng cấu trúc tên file theo Screen ID và phần tương ứng, ví dụ:

- `acc.001.a.vue`
- `acc.001.b.vue`
- `acc.001.c.vue`

Các ví dụ trên minh họa quy tắc, không thay thế việc xác minh quy ước thực tế của dự án.

**Cấm tự ý đổi sang tên khác**, chẳng hạn `Acc001.vue`, `ACC-001.vue`, `acc001.vue` hoặc dùng `index.vue` để thay thế file có mã định danh riêng.

Không gộp, đổi tên hoặc di chuyển file làm mất cấu trúc hiện có. Registry, routing và import phải tham chiếu đúng đường dẫn thực tế. Trước khi nghiệm thu, kiểm tra toàn bộ file Vue mới và các mapping liên quan.

## 3. QUY TẮC TYPESCRIPT — PHẢI KHAI BÁO KIỂU DỮ LIỆU

Với toàn bộ code TypeScript, bao gồm file `.ts`, `.tsx` và `<script lang="ts">` trong Vue:

- Khai báo kiểu cho biến, tham số, giá trị trả về, props, emits, state, event handlers, mock data, services, adapter và dữ liệu nghiệp vụ.
- Ưu tiên kiểu cụ thể; tạo `type` hoặc `interface` khi dữ liệu có cấu trúc rõ ràng.
- Nếu không xác định được kiểu phù hợp, sử dụng `any` tường minh. Không bỏ khai báo kiểu chỉ vì chưa biết kiểu chính xác.
- Không dùng `@ts-ignore` hoặc thủ thuật tương đương để che giấu lỗi.
- Không dùng `any` tùy tiện khi đã biết kiểu chính xác.

Ví dụ:

```ts
interface Account {
  id: string;
  name: string;
  balance: number;
  status: string;
}

const accounts: Account[] = [];
const externalData: any = {};
const handleChange = (value: any): void => {
  // Xử lý theo nhu cầu prototype.
};
```

Chạy kiểm tra TypeScript khi môi trường cho phép. Không thể kiểm tra thì báo `NOT TESTED`, không tự tuyên bố đạt.

## 4. MOCK DATA FIRST — KHÔNG TRUY TÌM BACKEND

Prototype phải sử dụng **fake/mock data**, không phụ thuộc dữ liệu production.

- Ưu tiên tái sử dụng mock data và fixtures đã có trong `.claude\screens`.
- Nếu thiếu, chủ động tạo mock data mới trong thư mục này.
- Dữ liệu mock phải có cấu trúc rõ ràng, được đánh dấu `MOCK` và không giả vờ là dữ liệu thật.
- Tách dữ liệu và xử lý mock khỏi UI component khi phù hợp; dùng adapter/service để thuận lợi cho việc thay bằng API sau này.
- Dữ liệu và state phải nhất quán giữa những màn hình có quan hệ nghiệp vụ.
- Mô phỏng các hành vi xem, tìm kiếm, lọc, sắp xếp, phân trang, tạo, sửa, lưu, hủy và chuyển trạng thái theo chức năng màn hình.
- Bổ sung loading, empty, error và validation states khi phù hợp.

Không liên tục tìm kiếm dữ liệu thật, lần theo `uk.fn`, mở backend hoặc truy vết API để hoàn thiện prototype. Nếu chưa biết chi tiết nghiệp vụ, dùng giả định mock hợp lý, ghi rõ giả định và không trình bày nó như quy tắc đã xác minh.

## 5. FINORA DESIGN SYSTEM VÀ KIẾN TRÚC CHUNG

Phân tích trực tiếp template nằm trong thư mục được phép:

`template\finora_portfolio_all_tabs_prototype_v3.html`

Tái sử dụng hợp lý giao diện, CSS, design tokens, typography, spacing, màu sắc, bảng, biểu đồ, biểu mẫu, modal, drawer và các tương tác hiện có. Không sao chép máy móc khiến mọi màn hình trở nên giống nhau.

Xây dựng prototype Vue.js thống nhất với các thành phần chính:

- Application Shell.
- Tree Navigation theo nhóm nghiệp vụ.
- Workspace Tabs quản lý nhiều màn hình đang mở.
- In-page Tabs cho các phần nội dung của một màn hình.
- Screen Registry và routing.
- Shared UI components.
- State management.
- Mock services/data adapters.
- i18n Việt/Anh.

Phải phân biệt rõ ba lớp điều hướng: Tree Navigation dùng để tìm và mở chức năng; Workspace Tabs để chuyển đổi các màn hình đang mở; In-page Tabs để chuyển đổi nội dung bên trong màn hình.

Hỗ trợ mở màn hình, chuyển tab, đóng tab, giữ ngữ cảnh cần thiết, cảnh báo dữ liệu chưa lưu khi phù hợp và điều hướng giữa các màn hình liên quan.

Không tạo kiến trúc trùng lặp, không nhồi toàn bộ logic vào một component và không tạo hàng loạt màn hình chỉ thay tiêu đề hoặc dữ liệu.

Ưu tiên Vue 3 và công nghệ đã được sử dụng hoặc hiện có thể chạy trong phạm vi prototype. Không cập nhật dependency hoặc sửa cấu hình bên ngoài thư mục cho phép.

## 6. TRIỂN KHAI TOÀN BỘ MÀN HÌNH

Với từng Screen ID xác định được, triển khai đầy đủ trong khả năng của prototype:

1. Xác định mục đích và nội dung màn hình từ các artifact có sẵn trong `.claude\screens`.
2. Xác định vai trò, điểm truy cập và presentation mode phù hợp: page, tab, modal, drawer, wizard hoặc component con.
3. Bảo toàn mã Screen ID và quy tắc đặt tên file.
4. Xây dựng giao diện theo Finora, đồng thời giữ đặc thù riêng của màn hình.
5. Bổ sung mock data, state, tương tác và validation.
6. Tích hợp vào Tree Navigation, Workspace Tabs, registry và routing khi phù hợp.
7. Kết nối với màn hình liên quan bằng dữ liệu và ngữ cảnh nhất quán.
8. Hoàn thiện tiếng Việt có dấu và tiếng Anh; không để thiếu key i18n hoặc hiển thị key nội bộ.
9. Kiểm tra lại code, import, mapping, kiểu dữ liệu và hành vi đã triển khai.

Không mặc định một Screen ID phải tương ứng một route hoặc một file Vue. Tuy nhiên, mọi màn hình chính thức phải có thể truy vết và kiểm chứng, kể cả khi được triển khai dưới dạng tab hoặc component con.

Ưu tiên hoàn thành một vertical slice có thể thao tác được, sau đó triển khai lần lượt các màn hình còn lại. Không dừng ở kế hoạch, wireframe hoặc báo cáo.

## 7. CHẤT LƯỢNG VÀ KIỂM THỬ

Kiểm tra các nhóm sau trong giới hạn của môi trường:

- **Structure:** tên file, import, registry, mapping và routing.
- **Functional:** điều hướng, tab, biểu mẫu, nút, modal, validation và thao tác.
- **Data/State:** mock data có cấu trúc và trạng thái được duy trì nhất quán.
- **I18n:** tiếng Việt, tiếng Anh và chuyển đổi ngôn ngữ.
- **Visual:** bố cục Finora, responsive, bảng rộng, nội dung dài và trạng thái giao diện.
- **Domain:** không tự trình bày giả định mock thành nghiệp vụ đã xác minh.
- **Integration:** các màn hình và luồng thao tác hoạt động cùng nhau.
- **Regression:** không làm hỏng shared components hoặc màn hình đã hoàn thiện.
- **Scope:** không có file nào bị thay đổi bên ngoài `.claude\screens`.

Nút phải có hành vi; không dùng giao diện tĩnh để giả lập chức năng đã hoàn thành. Không dùng `alert()` thay thế luồng xử lý cần thiết.

Chỉ sử dụng công cụ kiểm thử hiện có. Nếu thiếu khả năng chạy build, browser hoặc screenshot, ghi rõ phần chưa kiểm tra; không được tuyên bố thành công khi chưa có bằng chứng.

## 8. QUY TRÌNH THỰC THI

Thực hiện tuần tự:

`KIỂM TRA SCOPE → KHẢO SÁT FILE TRONG SCREENS → KIỂM TRA TEMPLATE → XÁC ĐỊNH SCREEN ID → XÂY DỰNG SHELL VÀ ROUTING → HOÀN THÀNH VERTICAL SLICE → KIỂM THỬ → TRIỂN KHAI CÁC MÀN HÌNH CÒN LẠI → KẾT NỐI LUỒNG → REGRESSION TEST → KIỂM TRA TOÀN BỘ FILE`

Nguyên tắc:

- Không quét repository hoặc đọc production code.
- Không audit lặp lại khi không có lý do.
- Không tạo tài liệu dài dòng hoặc nhiều checkpoint trùng nhau.
- Có thể dùng script hỗ trợ kiểm tra, nhưng mọi script phải nằm trong `.claude\screens`.
- Đọc lại file sau khi sửa và xác minh các import/reference liên quan.
- Cập nhật trạng thái tiến độ ngắn gọn trong checkpoint thuộc `.claude\screens` khi cần tiếp tục công việc.
- Khi gặp blocker, hoàn thiện phần độc lập có thể làm bằng mock data và ghi rõ phần bị giới hạn.

## 9. NGHIỆM THU VÀ BÁO CÁO

Trạng thái của từng màn hình và kiểm thử phải phân biệt rõ:

- `PASS`: có bằng chứng đạt tiêu chí.
- `FAIL`: đã kiểm tra và phát hiện lỗi.
- `BLOCKED`: không thể tiếp tục do blocker xác định được.
- `NOT TESTED`: chưa thực hiện được kiểm tra tương ứng.

Báo cáo cuối phải ngắn gọn, có bằng chứng và nêu rõ:

1. Tổng Screen ID xác minh được; số đã triển khai, PASS, FAIL, BLOCKED và NOT TESTED.
2. Trạng thái Tree Navigation, Workspace Tabs, routing và các luồng nghiệp vụ.
3. Kết quả build, TypeScript, i18n và runtime nếu đã thực sự kiểm tra.
4. Những lỗi hoặc giới hạn còn lại.
5. Đường dẫn checkpoint nếu có.
6. Xác nhận mọi thay đổi chỉ nằm trong `.claude\screens`.
7. Xác nhận dữ liệu sử dụng là mock data và prototype chưa tích hợp vào ứng dụng chính.

**LỆNH THỰC THI:** Bắt đầu làm việc trực tiếp trong `.claude\screens`, ưu tiên hoàn thiện sản phẩm prototype có thể tương tác, sau đó triển khai và kiểm tra toàn bộ màn hình có thể xác minh. Không chỉ lập kế hoạch; không truy tìm backend; không sửa code production; không vi phạm quy tắc đặt tên Vue hoặc khai báo kiểu TypeScript.
