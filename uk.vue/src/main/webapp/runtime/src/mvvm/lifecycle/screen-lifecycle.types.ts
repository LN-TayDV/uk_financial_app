/**
 * Hợp đồng lifecycle màn hình cho Modal–View–ViewModel.
 *
 * Màn hình nghiệp vụ kế thừa `ScreenModel` và override init / mount / destroy.
 * useScreenLifecycle là API cấp thấp — product code dùng ScreenModel + mountScreen pipeline.
 *
 * | Phase     | Thời điểm                          | Ví dụ dùng                          |
 * |-------------|-------------------------------------|---------------------------------|
 * | init        | Ngay sau setup (trước DOM)                | Khởi tạo state · đăng ký ràng buộc            |
 * | mount       | Sau khi mount DOM                      | Gọi API · khởi tạo grid        |
 * | unmounted   | Ngay trước gỡ DOM (tùy chọn)                | Dừng watcher · đóng dialog  |
 * | destroy     | Sau khi gỡ DOM (bắt buộc override)         | Hủy popup/grid rõ ràng           |
 */
export type ScreenLifecyclePhase = 'init' | 'mount' | 'unmounted' | 'destroy';

export type ScreenLifecycleHook = () => void | Promise<void>;

/** Ba phase bắt buộc trong ScreenModel / *.vm.ts entry (có thể để rỗng) */
export type ScreenMainLifecycle = {
    init: ScreenLifecycleHook;
    mount: ScreenLifecycleHook;
    destroy: ScreenLifecycleHook;
    unmounted?: ScreenLifecycleHook;
};

export interface ScreenLifecycle {
    /** Trước khi mount DOM — chạy ngay trong setup */
    init?: ScreenLifecycleHook;
    /** Sau khi mount DOM */
    mount?: ScreenLifecycleHook;
    /** Ngay trước khi gỡ DOM */
    unmounted?: ScreenLifecycleHook;
    /** Sau khi gỡ DOM — giải phóng tài nguyên (khuyến nghị · tối thiểu chỉ cần phase này) */
    destroy?: ScreenLifecycleHook;
}
