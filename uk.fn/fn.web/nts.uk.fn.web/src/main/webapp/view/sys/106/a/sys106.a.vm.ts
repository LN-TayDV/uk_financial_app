/**
 * SYS 106 — A: Ngôn ngữ & định dạng (SET-SYS-07)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-sys-106/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/sys/locale` thật. 3 field `NgonNgu`/`DinhDangNgay`/
 * `DinhDangTien` là label readonly MVP-lock — KHÔNG dựng thành input cho sửa (SPEC §8 mục 1).
 * Chỉ `DonViTienMacDinh` chỉnh được.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

const SYS106_A_REG = defineScreenRegistration({
    path: 'sys/106/a',
    layout: {screenTitle: 'Ngôn ngữ & định dạng'},
});

// MVP lock — không cho đổi sang kiểu Mỹ / EN UI (SPEC §8 mục 1)
export const NGON_NGU_MVP = 'Tiếng Việt';
export const DINH_DANG_NGAY_MVP = 'dd/MM/yyyy';
export const DINH_DANG_TIEN_MVP = '#.### ₫';

@Bean(SYS106_A_REG)
export class Sys106A extends ScreenModel {
    readonly ngonNgu = NGON_NGU_MVP;
    readonly dinhDangNgay = DINH_DANG_NGAY_MVP;
    readonly dinhDangTien = DINH_DANG_TIEN_MVP;

    readonly donViTienMacDinh = ref('VND');
    private savedDonViTienMacDinh = 'VND';

    readonly donViTienOptions = [
        {value: 'VND', text: 'VND — Đồng Việt Nam'},
        {value: 'USD', text: 'USD — Đô la Mỹ'},
        {value: 'EUR', text: 'EUR — Euro'},
    ];

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    selectCurrency(code: string): void {
        this.donViTienMacDinh.value = code;
    }

    async saveLocale(): Promise<void> {
        // TODO BE: gọi API PUT /settings/sys/locale thật thay vì lưu vào snapshot cục bộ
        this.savedDonViTienMacDinh = this.donViTienMacDinh.value;
        await getDialogService().info({message: 'Đã lưu cài đặt ngôn ngữ & định dạng.'});
    }

    cancelEdit(): void {
        this.donViTienMacDinh.value = this.savedDonViTienMacDinh;
    }
}
