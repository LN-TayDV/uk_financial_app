/**
 * CFO 103 — A: Danh sách TCTD & Hạn mức tín dụng (SET-CFO-03)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-103/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/cfo/credit-limit-params` thật. Grid lộ trình 2024-2029
 * (chỉ dòng năm hiện tại 2026 có ô nhập, giữ nguyên — bảng riêng, không thuộc CRUD danh sách TCTD)
 * + danh sách TCTD với CRUD đầy đủ: "Sửa" nạp đủ Tên TCTD/Vốn tự có/Ghi chú vào form (không chỉ 1
 * ô), "Thêm TCTD" thêm hàng mới, "Xóa" có modal xác nhận. HanMucToiDa tính live theo % hạn mức năm
 * hiện tại. Layout Pattern B: master = `nts-grid-list` danh sách TCTD, detail = `app-form-layout`.
 *
 * SỐ LIỆU CANONICAL — PHẢI khớp `fn-cfo-005` khi màn đó build (BA §10): VCB VonTuCoNH = 142.000
 * tỷ ₫, TyLeHanMuc1KH năm hiện tại (2026) = 12%, HanMucToiDa VCB = 142.000 × 12% = 17.040 tỷ ₫.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export interface Cfo103RoadmapRow {
    year: number;
    tyLeHanMuc1KH: number; // % hạn mức 1 khách hàng
    tyLeHanMucNhomLienQuan: number; // % hạn mức nhóm khách hàng liên quan
    readonly: boolean;
}

export interface Cfo103Tctd {
    id: string;
    tenTCTD: string;
    vonTuCoNH: number; // ₫ — vốn tự có của ngân hàng
    ghiChu: string;
}

const CFO103_A_REG = defineScreenRegistration({
    path: 'cfo/103/a',
    layout: {screenTitle: 'Danh sách TCTD & Hạn mức tín dụng'},
});

// Neo theo kỳ phân tích hiện tại của công ty demo (2026-Q2) — lộ trình VB-11 Điều 136 cố định theo năm dương lịch
const CURRENT_YEAR = 2026;

// Lộ trình % hạn mức 2024→2029 (giảm dần theo VB-11 Điều 136) — chỉ dòng năm hiện tại sửa được
function buildDefaultRoadmap(): Cfo103RoadmapRow[] {
    return [
        {year: 2024, tyLeHanMuc1KH: 14, tyLeHanMucNhomLienQuan: 23, readonly: true},
        {year: 2025, tyLeHanMuc1KH: 13, tyLeHanMucNhomLienQuan: 21, readonly: true},
        {year: 2026, tyLeHanMuc1KH: 12, tyLeHanMucNhomLienQuan: 19, readonly: false},
        {year: 2027, tyLeHanMuc1KH: 11, tyLeHanMucNhomLienQuan: 17, readonly: true},
        {year: 2028, tyLeHanMuc1KH: 10, tyLeHanMucNhomLienQuan: 16, readonly: true},
        {year: 2029, tyLeHanMuc1KH: 10, tyLeHanMucNhomLienQuan: 15, readonly: true},
    ];
}

// CANONICAL — khớp fn-cfo-005 (MAIN-CFO-05): tổng Vốn tự có 368.200 tỷ × 12% = 44.184 tỷ hạn mức
function buildDefaultTctds(): Cfo103Tctd[] {
    return [
        {id: 'tctd-1', tenTCTD: 'Vietcombank', vonTuCoNH: 142_000_000_000_000, ghiChu: 'Ngân hàng chính'},
        {id: 'tctd-2', tenTCTD: 'BIDV', vonTuCoNH: 92_000_000_000_000, ghiChu: ''},
        {id: 'tctd-3', tenTCTD: 'VietinBank', vonTuCoNH: 88_000_000_000_000, ghiChu: ''},
        {id: 'tctd-4', tenTCTD: 'Techcombank', vonTuCoNH: 46_200_000_000_000, ghiChu: ''},
    ];
}

function emptyTctdForm(): Cfo103Tctd {
    return {id: '', tenTCTD: '', vonTuCoNH: 0, ghiChu: ''};
}

@Bean(CFO103_A_REG)
export class Cfo103A extends ScreenModel {
    readonly roadmap = ref<Cfo103RoadmapRow[]>(buildDefaultRoadmap());
    readonly tctds = ref<Cfo103Tctd[]>(buildDefaultTctds());
    readonly errorMessage = ref<string | null>(null);

    // CRUD TCTD (Sửa đầy đủ field / Thêm / Xóa) — dùng chung 1 form, giống pattern cfo102 (BA §1.2)
    readonly selectedTctdId = ref<string | null>(null);
    readonly isNewTctd = ref(false);
    readonly tctdForm = ref<Cfo103Tctd>(emptyTctdForm());

    private savedRoadmap: Cfo103RoadmapRow[] = buildDefaultRoadmap();

    readonly currentYear = CURRENT_YEAR;

    // % hạn mức 1 khách hàng năm hiện tại — đọc từ dòng năm hiện tại trong lộ trình (BA §2.1)
    readonly tyLeHanMuc1KH = computed(() => this.roadmap.value.find((r) => r.year === CURRENT_YEAR)?.tyLeHanMuc1KH ?? 0);
    readonly tyLeHanMucNhomLienQuan = computed(
        () => this.roadmap.value.find((r) => r.year === CURRENT_YEAR)?.tyLeHanMucNhomLienQuan ?? 0,
    );

    // Hạn mức tối đa xem trước trong form thêm/sửa TCTD — tính live theo % hạn mức năm hiện tại
    readonly hanMucToiDaForm = computed(() => this.hanMucToiDa(this.tctdForm.value.vonTuCoNH));

    // Danh sách TCTD kèm HanMucToiDa tính sẵn — feed cột grid master (nts-grid-list không tự tính field dẫn xuất)
    readonly tctdRows = computed(() =>
        this.tctds.value.map((t) => ({...t, hanMucToiDa: this.hanMucToiDa(t.vonTuCoNH)})),
    );

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** HanMucToiDa = VonTuCoNH × TyLeHanMuc1KH năm hiện tại — tính live khi đổi % lộ trình (BA §1.2) */
    hanMucToiDa(vonTuCoNH: number): number {
        return vonTuCoNH * (this.tyLeHanMuc1KH.value / 100);
    }

    /** Chỉ dòng năm hiện tại được sửa (SPEC §8.4) — bảng lộ trình riêng, không thuộc CRUD danh sách TCTD */
    updateRoadmap(field: 'tyLeHanMuc1KH' | 'tyLeHanMucNhomLienQuan', value: number): void {
        const row = this.roadmap.value.find((r) => r.year === CURRENT_YEAR);
        if (!row || row.readonly) return;
        row[field] = value;
    }

    /** "Thêm TCTD" — xoá trắng form cho hàng mới */
    startAddTctd(): void {
        this.selectedTctdId.value = null;
        this.isNewTctd.value = true;
        this.tctdForm.value = emptyTctdForm();
        this.errorMessage.value = null;
    }

    /** "Sửa" 1 hàng TCTD — nạp đủ Tên TCTD/Vốn tự có/Ghi chú vào form (không chỉ 1 ô) */
    editTctd(id: string): void {
        const item = this.tctds.value.find((t) => t.id === id);
        if (!item) return;
        this.selectedTctdId.value = id;
        this.isNewTctd.value = false;
        this.tctdForm.value = {...item};
        this.errorMessage.value = null;
    }

    cancelEditTctd(): void {
        this.selectedTctdId.value = null;
        this.isNewTctd.value = false;
        this.tctdForm.value = emptyTctdForm();
        this.errorMessage.value = null;
    }

    /** "Lưu" trong panel detail — thêm mới hoặc ghi đè đúng hàng TCTD đang sửa */
    saveTctdForm(): void {
        const form = this.tctdForm.value;
        if (!form.tenTCTD || form.vonTuCoNH <= 0) {
            this.errorMessage.value = 'Vui lòng nhập đủ Tên ngân hàng và Vốn tự có > 0.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/cfo/credit-limit-params thật thay vì lưu vào state cục bộ
        if (this.isNewTctd.value) {
            this.tctds.value.push({...form, id: `tctd-${Date.now()}`});
        } else if (this.selectedTctdId.value) {
            const idx = this.tctds.value.findIndex((t) => t.id === this.selectedTctdId.value);
            if (idx >= 0) this.tctds.value[idx] = {...form, id: this.selectedTctdId.value};
        }
        this.cancelEditTctd();
    }

    /** "Xóa" TCTD — modal xác nhận trước khi xoá khỏi danh sách */
    async deleteTctd(id: string): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Xóa tổ chức tín dụng này khỏi danh sách?'});
        if (!ok) return;
        this.tctds.value = this.tctds.value.filter((t) => t.id !== id);
        if (this.selectedTctdId.value === id) this.cancelEditTctd();
    }

    /** SPEC §8.1: cảnh báo nếu % hạn mức 1 KH ngoài dải lộ trình hợp lệ 10–14% — chỉ áp dụng cho lộ trình (bảng riêng) */
    async save(): Promise<void> {
        const rate = this.tyLeHanMuc1KH.value;
        if (rate < 10 || rate > 14) {
            const ok = await getDialogService().confirm({
                message: `% hạn mức 1 khách hàng (${rate}%) nằm ngoài dải lộ trình khuyến nghị 10–14% — vẫn lưu?`,
            });
            if (!ok) return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/cfo/credit-limit-params thật khi có backend
        this.savedRoadmap = this.roadmap.value.map((r) => ({...r}));
        await getDialogService().info({message: 'Đã lưu tham số hạn mức tín dụng.'});
    }

    cancel(): void {
        this.roadmap.value = this.savedRoadmap.map((r) => ({...r}));
        this.cancelEditTctd();
        this.errorMessage.value = null;
    }

    /** "→ Xem MAIN-CFO-05" — fn-cfo-005 đã fe-built (SPEC §7 deep-link) */
    goToMainCfo05(): void {
        navigateToScreenId('CFO005_A');
    }
}
