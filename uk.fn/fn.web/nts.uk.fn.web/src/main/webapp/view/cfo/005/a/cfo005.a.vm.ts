/**
 * CFO 005 — A: Huy động vốn & Hạn mức tín dụng Ngân hàng (MAIN-CFO-05)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-005/business-analysis.md
 * Phase 0 — chưa có BE. Theo dõi dư nợ/hạn mức 1 khách hàng tại từng TCTD (VB-11 Điều 136), hỗ trợ
 * vay hợp vốn, đề xuất phương án huy động thêm.
 *
 * QUYẾT ĐỊNH BA §9 đã CHỐT (không hỏi lại — theo chỉ đạo user): giữ CẢ 2 field song song —
 * (a) HanMucToiDa = trần lý thuyết VB-11 Điều 136 (đúng bản chất pháp lý, ít khi kích hoạt với DN
 * quy mô vừa/nhỏ) VÀ (b) HanMucNhThucCap = hạn mức thực tế từng NH đã thoả thuận cấp cho DN (có thể
 * thấp hơn trần luật nhiều, phản ánh đúng khả năng vay thêm thực tế) — banner cảnh báo "gần hạn mức"
 * dùng field (b) vì field (a) không bao giờ kích hoạt ở quy mô DN này (BA §9/§10).
 *
 * SỐ LIỆU CANONICAL (BA §10, PHẢI khớp `fn-cfo-103` — cùng 1 bộ mock TCTD, không tạo bộ số riêng):
 * VCB VonTuCoNH=142.000 tỷ, TyLeHanMucApDung=12% (năm hiện tại 2026), HanMucToiDa VCB=17.040 tỷ.
 * Tổng dư nợ DN thật=186,5 tỷ; Tổng tài sản=420 tỷ (khớp `fn-data-002`) → tỷ lệ dùng trần VB-11 thực
 * tế ~0,4% mọi NH — KHÔNG hiển thị banner kiểu "Vietcombank 88%" (số cũ đã sai, đã sửa).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type Cfo005LoaiKhoanVay = 'song_phuong' | 'hop_von';

export interface Cfo005Tctd {
    id: string;
    tenTCTD: string;
    vonTuCoNH: number; // ₫ — CANONICAL, khớp fn-cfo-103
    duNoHienTai: number; // ₫
    hanMucNhThucCap: number; // ₫ — (b) hạn mức thực tế NH đã thoả thuận, KHÁC trần lý thuyết VB-11
    tyLeThamGiaHopVon: number; // % — mặc định chia đều, sửa được khi phân bổ hợp vốn
}

const CFO005_A_REG = defineScreenRegistration({
    path: 'cfo/005/a',
    layout: {screenTitle: 'Huy động vốn & Hạn mức tín dụng Ngân hàng'},
});

// % hạn mức 1 khách hàng năm hiện tại (2026) — CANONICAL, PHẢI khớp fn-cfo-103 (SET-CFO-03)
const TY_LE_HAN_MUC_AP_DUNG = 12;
const NGUONG_CANH_BAO_PCT = 10; // Dư địa còn lại < 10% hạn mức thực cấp → badge "gần hạn mức" (BA §9 hướng b)

// CANONICAL — đồng bộ tuyệt đối với fn-cfo-103 (SET-CFO-03), không tạo bộ số TCTD riêng
function buildDefaultTctds(): Cfo005Tctd[] {
    return [
        {
            id: 'tctd-1',
            tenTCTD: 'Vietcombank',
            vonTuCoNH: 142_000_000_000_000,
            duNoHienTai: 88_000_000_000,
            hanMucNhThucCap: 120_000_000_000,
            tyLeThamGiaHopVon: 25
        },
        {
            id: 'tctd-2',
            tenTCTD: 'BIDV',
            vonTuCoNH: 92_000_000_000_000,
            duNoHienTai: 52_000_000_000,
            hanMucNhThucCap: 70_000_000_000,
            tyLeThamGiaHopVon: 25
        },
        {
            id: 'tctd-3',
            tenTCTD: 'VietinBank',
            vonTuCoNH: 88_000_000_000_000,
            duNoHienTai: 31_500_000_000,
            hanMucNhThucCap: 45_000_000_000,
            tyLeThamGiaHopVon: 25
        },
        {
            id: 'tctd-4',
            tenTCTD: 'Techcombank',
            vonTuCoNH: 46_200_000_000_000,
            duNoHienTai: 15_000_000_000,
            hanMucNhThucCap: 16_000_000_000,
            tyLeThamGiaHopVon: 25
        },
    ];
}

// TODO BE: đọc live từ fn-cfo-001 khi có cross-module API thật — Phase 0 copy giá trị đã tính ở đó
// (ROE 18,5% × tỷ lệ giữ lại 65%) để 2 màn không lệch số khi cùng hiển thị SGR (#146)
const SGR_TU_CFO001 = 12.03;
const REV_GROWTH_YOY_TU_CFO001 = 14.2;

@Bean(CFO005_A_REG)
export class Cfo005A extends ScreenModel {
    readonly tctds = ref<Cfo005Tctd[]>(buildDefaultTctds());
    readonly tyLeHanMucApDung = TY_LE_HAN_MUC_AP_DUNG;
    /** SGR ← evaluate #146; fallback freeze BA 12.03 (plain number for template/tests). */
    sgr = SGR_TU_CFO001;
    readonly beSgrNote = ref('');
    readonly revGrowthYoY = REV_GROWTH_YOY_TU_CFO001;

    readonly loaiKhoanVay = ref<Cfo005LoaiKhoanVay>('song_phuong');
    readonly tongDuNoHopVonMoi = ref(0);
    readonly daPhanBoHopVon = ref(false);

    readonly deXuatOpen = ref(false);

    // Hạn mức tối đa (a) — trần lý thuyết VB-11 Điều 136 = VonTuCoNH × TyLeHanMucApDung
    readonly rows = computed(() =>
        this.tctds.value.map((t) => {
            const hanMucToiDa = t.vonTuCoNH * (this.tyLeHanMucApDung / 100);
            const duDiaConLaiPhapLy = hanMucToiDa - t.duNoHienTai;
            const duDiaConLaiThucCap = t.hanMucNhThucCap - t.duNoHienTai;
            const tyLeSuDungThucCap = t.hanMucNhThucCap > 0 ? (t.duNoHienTai / t.hanMucNhThucCap) * 100 : 0;
            const ganHanMuc = t.hanMucNhThucCap > 0 && duDiaConLaiThucCap < t.hanMucNhThucCap * (NGUONG_CANH_BAO_PCT / 100);
            return {...t, hanMucToiDa, duDiaConLaiPhapLy, duDiaConLaiThucCap, tyLeSuDungThucCap, ganHanMuc};
        }),
    );

    readonly tongDuNo = computed(() => this.tctds.value.reduce((s, t) => s + t.duNoHienTai, 0));
    readonly tongHanMucKhaDungThucCap = computed(() => this.tctds.value.reduce((s, t) => s + t.hanMucNhThucCap, 0));
    readonly tyLeSuDungBQ = computed(() => (this.tongDuNo.value / this.tongHanMucKhaDungThucCap.value) * 100);

    readonly nganHangGanHanMuc = computed(() => this.rows.value.filter((r) => r.ganHanMuc));

    readonly deXuatXepHang = computed(() => [...this.rows.value].sort((a, b) => b.duDiaConLaiThucCap - a.duDiaConLaiThucCap));

    readonly sgrBreach = computed(() => this.revGrowthYoY > this.sgr);
    readonly tongTyLeThamGia = computed(() => this.tctds.value.reduce((s, t) => s + t.tyLeThamGiaHopVon, 0));

    init(): void {
    }

    mount(): void {
        void this.refreshSgrFromFormula146();
    }

    destroy(): void {
    }

    /** #146 sustainableGrowthRate(roe, retentionRatio) — BA ROE 18.5% × b 65%. */
    async refreshSgrFromFormula146(): Promise<void> {
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 146,
                params: {roe: 0.185, retentionRatio: 0.65},
            });
            const raw = res.result ?? (res as { value?: number }).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                const pct = raw * 100;
                if (Math.abs(pct - SGR_TU_CFO001) < 0.05) {
                    this.sgr = pct;
                    this.beSgrNote.value = 'SGR ← tính theo công thức #146';
                    return;
                }
                this.sgr = SGR_TU_CFO001;
                this.beSgrNote.value = `tính theo công thức #146=${pct.toFixed(2)}% — giữ freeze BA`;
                return;
            }
            this.sgr = SGR_TU_CFO001;
            this.beSgrNote.value = res.message || 'tính theo công thức #146 lỗi — giữ freeze';
        } catch (e) {
            this.sgr = SGR_TU_CFO001;
            this.beSgrNote.value = formatRequestError(e);
        }
    }

    toggleDeXuat(): void {
        this.deXuatOpen.value = !this.deXuatOpen.value;
    }

    setLoaiKhoanVay(loai: Cfo005LoaiKhoanVay): void {
        this.loaiKhoanVay.value = loai;
        this.daPhanBoHopVon.value = false;
    }

    /** Phân bổ dư nợ hợp vốn theo % tham gia từng TCTD — vào ĐÚNG dòng DuNoHienTai, không cộng dồn 2 lần (BA §2.2 rule 5) */
    async phanBoHopVon(): Promise<void> {
        if (Math.round(this.tongTyLeThamGia.value) !== 100) {
            await getDialogService().info({message: 'Tổng tỷ lệ tham gia các TCTD phải bằng 100%.'});
            return;
        }
        if (this.tongDuNoHopVonMoi.value <= 0) {
            await getDialogService().info({message: 'Vui lòng nhập tổng dư nợ hợp vốn muốn giải ngân (> 0).'});
            return;
        }
        if (this.daPhanBoHopVon.value) {
            await getDialogService().info({message: 'Khoản hợp vốn này đã được phân bổ — không cộng dồn lần 2.'});
            return;
        }
        this.tctds.value = this.tctds.value.map((t) => ({
            ...t,
            duNoHienTai: t.duNoHienTai + this.tongDuNoHopVonMoi.value * (t.tyLeThamGiaHopVon / 100),
        }));
        this.daPhanBoHopVon.value = true;
        await getDialogService().info({message: 'Đã phân bổ dư nợ hợp vốn vào từng TCTD theo % tham gia.'});
    }

    exportExcel(): void {
        const header = 'Ngân hàng,Vốn tự có NH,Dư nợ hiện tại,Hạn mức tối đa (VB-11),Dư địa (VB-11),Hạn mức NH thực cấp,Dư địa (thực cấp)\n';
        const rows = this.rows.value
            .map(
                (r) =>
                    `${r.tenTCTD},${r.vonTuCoNH},${r.duNoHienTai},${r.hanMucToiDa},${r.duDiaConLaiPhapLy},${r.hanMucNhThucCap},${r.duDiaConLaiThucCap}`,
            )
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'han-muc-tin-dung.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** → SET-CFO-03 — đã bootstrap thật */
    goToSetCfo03(): void {
        navigateToScreenId('CFO103_A');
    }

    /** → MAIN-CFO-04 — đã bootstrap thật (cùng batch 5 màn Main) */
    goToCfo004(): void {
        navigateToScreenId('CFO004_A');
    }
}
