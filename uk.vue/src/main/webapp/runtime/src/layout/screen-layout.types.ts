/** Dùng cho shell ScreenLayout — API cấp thấp. Màn hình nghiệp vụ dùng title / shell của @Bean */
export type ScreenLayoutOptions = {
    /** Tên màn hình trên header. false để ẩn */
    screenTitle?: string | boolean;
    /** Từ session (không khai báo trong Bean) */
    userName?: string;
    /** Từ session (không khai báo trong Bean) */
    companyName?: string;
    /** Nút lỗi trên function-bar — click mở error dialog (vị trí legacy) */
    showErrorButton?: boolean;
    /** Chế độ chiều cao cố định cho ui-contents */
    fixedHeight?: boolean;
};
