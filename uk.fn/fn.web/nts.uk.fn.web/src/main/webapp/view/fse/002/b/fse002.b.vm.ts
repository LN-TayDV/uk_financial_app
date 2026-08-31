/**
 * FSE 002 — B: Bảo mật tài khoản
 * FE scaffold — dữ liệu tĩnh, chưa nối API (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

export interface AuditLogRow {
    id: string;
    time: string;
    user: string;
    action: string;
}

const FSE002_B_REG = defineScreenRegistration({
    path: 'fse/002/b',
    layout: {screenTitle: 'Bảo mật tài khoản'},
});

@Bean(FSE002_B_REG)
export class Fse002B extends ScreenModel {
    /** Bật/tắt xác thực 2 lớp (2FA) */
    readonly twoFactorEnabled = ref<boolean>(true);

    /** Thời gian hết hạn phiên đăng nhập (phút) */
    readonly sessionTimeoutMinutes = ref<number>(30);

    /** Nhật ký audit — placeholder, chờ BE (VB-03, VB-04) */
    readonly auditLog = ref<AuditLogRow[]>([
        {id: 'a1', time: '2026/07/12 09:15', user: 'Nguyễn Văn A', action: 'Đổi chế độ kế toán TT200'},
        {id: 'a2', time: '2026/07/11 16:40', user: 'Trần Thị B', action: 'Sửa ngưỡng D/E'},
    ]);

    readonly auditLogColumns = [
        {key: 'time', headerText: 'Thời gian', width: 160},
        {key: 'user', headerText: 'Người thực hiện', width: 180},
        {key: 'action', headerText: 'Hành động', width: 260},
    ];

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu cấu hình bảo mật tài khoản
    }
}
