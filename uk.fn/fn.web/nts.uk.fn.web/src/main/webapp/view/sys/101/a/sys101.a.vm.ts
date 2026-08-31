/**
 * SYS 101 — A: Doanh nghiệp & chế độ BCTC (SET-SYS-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-sys-101/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/sys/company` thật. Đổi `CheDoKeToan` phải hiện modal
 * cảnh báo remap (text tĩnh, không navigate thật vì SET-DATA-02 chưa bootstrap).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export type CheDoKeToan = 'TT200' | 'TT133' | 'TT99';

export interface Sys101CompanyInfo {
    tenDoanhNghiep: string;
    maSoThue: string;
    diaChiTruSo: string;
    nganhNghe: string;
    loaiHinhDN: string;
    cheDoKeToan: CheDoKeToan;
    namTaiChinhBatDau: number;
}

const SYS101_A_REG = defineScreenRegistration({
    path: 'sys/101/a',
    layout: {screenTitle: 'Doanh nghiệp & chế độ BCTC'},
});

// TODO BE: nạp từ API GET /settings/sys/company khi có backend — hiện mock cố định
const MOCK_COMPANY: Sys101CompanyInfo = {
    tenDoanhNghiep: 'Công ty TNHH Demo ABC',
    maSoThue: '0301234567',
    diaChiTruSo: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    nganhNghe: 'Sản xuất & thương mại',
    loaiHinhDN: 'VUA',
    cheDoKeToan: 'TT200',
    namTaiChinhBatDau: 1,
};

@Bean(SYS101_A_REG)
export class Sys101A extends ScreenModel {
    readonly form = ref<Sys101CompanyInfo>({...MOCK_COMPANY});
    readonly errorMessage = ref<string | null>(null);
    private savedSnapshot: Sys101CompanyInfo = {...MOCK_COMPANY};
    private cheDoKeToanTruocKhiDoi: CheDoKeToan = MOCK_COMPANY.cheDoKeToan;

    readonly loaiHinhOptions = [
        {value: 'LON', text: 'Doanh nghiệp lớn'},
        {value: 'VUA', text: 'Doanh nghiệp vừa'},
        {value: 'NHO', text: 'Doanh nghiệp nhỏ'},
        {value: 'SIEU_NHO', text: 'Doanh nghiệp siêu nhỏ'},
    ];

    readonly cheDoKeToanOptions: {value: CheDoKeToan; text: string}[] = [
        {value: 'TT200', text: 'TT200/2014/TT-BTC'},
        {value: 'TT133', text: 'TT133/2016/TT-BTC'},
        {value: 'TT99', text: 'TT99/2014/TT-BTC'},
    ];

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** OP-02: đổi Thông tư → hiện modal cảnh báo remap (text tĩnh, không link thật) */
    async onChangeCheDoKeToan(raw: string | number | boolean | null): Promise<void> {
        const value = raw as CheDoKeToan;
        this.form.value.cheDoKeToan = value;
        if (value !== this.cheDoKeToanTruocKhiDoi) {
            await getDialogService().info({
                message:
                    'Đổi thông tư sẽ cần rà soát lại ánh xạ dữ liệu — vui lòng kiểm tra Cấu hình dữ liệu sau khi lưu.',
            });
        }
    }

    /** OP-03: NamTaiChinhBatDau chỉ chấp nhận 1–12 (native input type=number theo BA §5 checklist) */
    updateNamTaiChinhBatDau(value: number): void {
        this.form.value.namTaiChinhBatDau = value;
    }

    /** OP-01: validate đủ field bắt buộc trước khi Lưu */
    async saveCompanyInfo(): Promise<void> {
        const form = this.form.value;
        if (!form.tenDoanhNghiep || !form.maSoThue || !form.diaChiTruSo || !form.loaiHinhDN || !form.cheDoKeToan) {
            this.errorMessage.value = 'Vui lòng nhập đủ Tên DN, MST, Địa chỉ, Loại hình và Thông tư.';
            return;
        }
        if (
            !Number.isInteger(form.namTaiChinhBatDau) ||
            form.namTaiChinhBatDau < 1 ||
            form.namTaiChinhBatDau > 12
        ) {
            this.errorMessage.value = 'Tháng bắt đầu năm tài chính phải trong khoảng 1–12.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/sys/company thật thay vì lưu vào snapshot cục bộ
        this.savedSnapshot = {...form};
        this.cheDoKeToanTruocKhiDoi = form.cheDoKeToan;
        await getDialogService().info({message: 'Đã lưu thông tin doanh nghiệp.'});
    }

    cancelEdit(): void {
        this.form.value = {...this.savedSnapshot};
        this.cheDoKeToanTruocKhiDoi = this.savedSnapshot.cheDoKeToan;
        this.errorMessage.value = null;
    }
}
