# Đăng ký ProgramsManager — bắt buộc để màn hiện trên menu

> **Dễ bỏ sót:** tạo `@Bean` + `index.vue`/`*.vm.ts` chỉ đủ để màn **route được** (gõ URL
> trực tiếp / mở qua `ntsModal`). Để màn **xuất hiện trên menu điều hướng** (header mega
> menu), phải đăng ký thêm ở lớp Java `ProgramsManager` — 4 file, đều nằm trong
> `uk.fn.web` (SSOT chung cho mọi webapp fn/com/at — chuyển từ `uk.com.web` sang `uk.fn.web`
> ngày 2026-07-27 khi gộp uk.com/uk.at vào uk.fn), **không phải** trong webapp chứa màn đó
> (trừ trường hợp màn đó chính là fn).

## SSOT — 4 file, đúng thứ tự phụ thuộc

```
ProgramIdConsts.java   → hằng số String programId, vd. "FRP001A"
        ↓
ProgramsManager.java   → Program(webAppId, programId, tên hiển thị, path) — 1 dòng/màn
        ↓
ProgramSubGroup.java   → gom nhiều Program cùng 1 "num" (vd. FRP001A+B+C) thành 1 mục menu con
        ↓
ProgramGroup.java      → gom nhiều SubGroup thành 1 nhóm menu (vd. GROUP_FRP)
        ↓
ProgramMaster.java     → gắn Group vào 1 webapp master (FN/COM/AT) — bắt buộc nếu Group mới
```

Cả 4 file ở: `uk.fn/fn.web/nts.uk.fn.web/src/main/java/application/web/navigation/`
(`ProgramIdConsts`/`ProgramsManager` nằm trong subfolder `programs/`).

**Vì sao SSOT chung nằm trong `uk.fn.web`?** File có comment sẵn:
> "Program registry — SSOT trên FN (nts.uk.fn.web). Màn thuộc fn / at / com đều đăng ký
> tại đây; webapp khác gọi menu qua `POST /webapi/navigation/tree`."

## Khi nào bắt buộc đăng ký

| Tình huống | Cần ProgramsManager? |
|---|---|
| Màn chính (`a`), cần vào trực tiếp từ menu | ✅ Bắt buộc |
| Màn Setting (`b`/`c`) muốn test độc lập qua menu (chưa có nút "Cài đặt" liên kết từ màn `a`) | ✅ (cách đang dùng cho 32 màn `fov/frp/frs/fst/fse` — xem ghi chú dưới) |
| Modal `registerOnly: true` (mở qua `ntsModal(path, params)` từ màn cha, như `ffr001/b`) | ❌ Không — modal không cần mục menu riêng |

## Mẫu 1 màn (copy đúng thứ tự, không bỏ file nào)

**1. `programs/ProgramIdConsts.java`**
```java
public static final String FRP001A = "FRP001A";
```

**2. `programs/ProgramsManager.java`** — `pName` là **text hiển thị thật** (không phải
resource key phải resolve — `NavigationTreeBuilder.toLink()` truyền thẳng `pName` vào
`NavigationLinkDto.label`, FE hiển thị nguyên văn). Dùng đúng `layout.screenTitle` đã đặt
trong `*.vm.ts` của màn đó để tên trên menu khớp tiêu đề trong màn.
```java
public static final Program FRP001A = new Program(WebAppId.fn, ProgramIdConsts.FRP001A,
        "Báo cáo tài chính",
        "/view/frp/001/a");
```

**3. `ProgramSubGroup.java`** — 1 subgroup gom các biến thể cùng "num":
```java
SUB_GROUP_FRP_001(5, "Báo cáo tài chính", List.of(
        ProgramsManager.FRP001A,
        ProgramsManager.FRP001B,
        ProgramsManager.FRP001C
)),
```
`value` (số đầu) phải **duy nhất** trong toàn enum — lấy số tiếp theo sau giá trị lớn nhất
hiện có, không đổi số của entry cũ.

**4. `ProgramGroup.java`** — gom các subgroup cùng nhóm nghiệp vụ:
```java
GROUP_FRP(4, "Báo cáo & Dòng tiền", List.of(
        ProgramSubGroup.SUB_GROUP_FRP_001,
        ProgramSubGroup.SUB_GROUP_FRP_002,
        ProgramSubGroup.SUB_GROUP_FRP_003
)),
```

**5. `ProgramMaster.java`** — chỉ sửa nếu Group là **mới** (Group đã có sẵn trong
`FN.groups` thì bỏ qua bước này):
```java
FN(0, "Financial (FN)", List.of(
        ProgramGroup.GROUP_FFR,
        ProgramGroup.GROUP_FRP   // ← thêm group mới vào đây
)),
```

## Verify sau khi đăng ký

```bash
./gradlew :nts.uk.fn.web:compileJava
```
Compile lỗi thường gặp: quên thêm Group mới vào `ProgramMaster.FN.groups` (Group tồn tại
nhưng "mồ côi", không lỗi compile nhưng **không hiện trên menu** — kiểm tra bằng mắt, không
chỉ compile pass).

## Trạng thái hiện tại (32 màn fn đã đăng ký — 2026-07-13)

`fov`(1 num) + `frp`(3) + `frs`(4) + `fst`(4) + `fse`(2) = 14 `ProgramSubGroup`, gom vào 5
`ProgramGroup` mới (`GROUP_FOV/FRP/FRS/FST/FSE`), gắn vào `ProgramMaster.FN`. Toàn bộ 32
biến thể `a`/`b`/`c` đều có mục menu riêng — **kể cả màn Setting**, vì scaffold hiện chưa
nối nút "Cài đặt" từ màn `a` sang `b`/`c` (BE pending, chưa cần điều hướng qua lại). Khi
làm sâu một màn (Phase 2 Coder thật), có thể đổi Setting sang `registerOnly: true` +
`ntsModal` như mẫu `ffr001/b`, và bỏ mục menu riêng của nó nếu không còn cần truy cập trực
tiếp.
