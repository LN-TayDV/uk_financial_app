/**
 * DATA 102 — A: Mapping chỉ tiêu & quy tắc validate (SET-DATA-02)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-102/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). BA §9: 2 tab thật (Bảng map BCTC +
 * Pack field rules), grid + form edit — không gộp 1 tab. Mock đủ 16 field bắt buộc theo
 * đúng code/nhãn ở `ba-prototype/mock/IMPORT-SCHEMAS.md` §2.1: 10 field gốc Dupont+Z (DT, LNST,
 * EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC) + 2 field TON_KHO/GVHB bổ sung cho pack
 * WC-Inventory (fn-apar-003, 2026-08) + 4 field TSCD_NG/TSCD_HMLK/CAPEX/KHAU_HAO cho pack
 * CAPEX-PPE (fn-cfo-010, 2026-08) — không tự bịa mã dòng thông tư.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export interface Data102MapRow {
    id: string;
    maNoiBo: string;
    nhan: string;
    cotFile: string;
    maDongTT: string;
    batBuocPack: string[];
}

export interface Data102PackRule {
    packId: string;
    label: string;
    requiredFields: string[];
}

const DATA102_A_REG = defineScreenRegistration({
    path: 'data/102/a',
    layout: {screenTitle: 'Mapping chỉ tiêu & quy tắc validate'},
});

// TODO BE: nạp thật từ GET /settings/data/mapping?regime= khi có backend
// Nguồn code/nhãn: ba-prototype/mock/IMPORT-SCHEMAS.md §2.1 — canonical field cho Dupont+Z
function buildMapRows(): Data102MapRow[] {
    return [
        {
            id: 'DT',
            maNoiBo: 'DT',
            nhan: 'Doanh thu thuần',
            cotFile: 'col_A',
            maDongTT: 'B01-010',
            batBuocPack: ['Dupont', 'Z-Score']
        },
        {
            id: 'LNST',
            maNoiBo: 'LNST',
            nhan: 'Lợi nhuận sau thuế',
            cotFile: 'col_B',
            maDongTT: 'B01-020',
            batBuocPack: ['Dupont']
        },
        {
            id: 'EBIT',
            maNoiBo: 'EBIT',
            nhan: 'EBIT / LN trước lãi thuế',
            cotFile: 'col_C',
            maDongTT: 'B01-030',
            batBuocPack: ['Z-Score']
        },
        {
            id: 'TS',
            maNoiBo: 'TS',
            nhan: 'Tổng tài sản',
            cotFile: 'col_D',
            maDongTT: 'B01-100',
            batBuocPack: ['Dupont', 'Z-Score']
        },
        {
            id: 'VCSH',
            maNoiBo: 'VCSH',
            nhan: 'Vốn chủ sở hữu',
            cotFile: 'col_E',
            maDongTT: 'B01-400',
            batBuocPack: ['Dupont', 'Z-Score']
        },
        {
            id: 'NO',
            maNoiBo: 'NO',
            nhan: 'Tổng nợ phải trả',
            cotFile: 'col_F',
            maDongTT: 'B01-300',
            batBuocPack: ['Z-Score']
        },
        {
            id: 'TS_NHANH',
            maNoiBo: 'TS_NHANH',
            nhan: 'Tài sản ngắn hạn',
            cotFile: 'col_G',
            maDongTT: 'B01-110',
            batBuocPack: ['TS RANGE']
        },
        {
            id: 'NO_NHANH',
            maNoiBo: 'NO_NHANH',
            nhan: 'Nợ ngắn hạn',
            cotFile: 'col_H',
            maDongTT: 'B01-310',
            batBuocPack: ['TS RANGE']
        },
        {
            id: 'LN_GIU_LAI',
            maNoiBo: 'LN_GIU_LAI',
            nhan: 'LN giữ lại',
            cotFile: 'col_I',
            maDongTT: 'B01-420',
            batBuocPack: ['Z-Score']
        },
        {
            id: 'WC',
            maNoiBo: 'WC',
            nhan: 'Vốn lưu động ròng',
            cotFile: 'col_J',
            maDongTT: '(derive TS_NHANH−NO_NHANH)',
            batBuocPack: ['Z-Score', 'CF-02']
        },
        // fn-apar-003 (2026-08): thêm 2 dòng mapping Tồn kho/GVHB — đồng bộ field phẳng mới ở
        // data002.a.vm.ts (TON_KHO/GVHB), tránh field "mồ côi" không có dòng mapping.
        {
            id: 'TON_KHO',
            maNoiBo: 'TON_KHO',
            nhan: 'Hàng tồn kho',
            cotFile: 'col_K',
            maDongTT: 'B01-140',
            batBuocPack: ['WC-Inventory']
        },
        {
            id: 'GVHB',
            maNoiBo: 'GVHB',
            nhan: 'Giá vốn hàng bán',
            cotFile: 'col_L',
            maDongTT: 'B02-011',
            batBuocPack: ['WC-Inventory']
        },
        // fn-cfo-010 (2026-08): thêm 4 dòng mapping TSCĐ — đồng bộ field phẳng mới ở data002.a.vm.ts
        // (TSCD_NG/TSCD_HMLK/CAPEX/KHAU_HAO), tránh field "mồ côi" không có dòng mapping.
        {
            id: 'TSCD_NG',
            maNoiBo: 'TSCD_NG',
            nhan: 'TSCĐ — Nguyên giá',
            cotFile: 'col_M',
            maDongTT: 'B01-220',
            batBuocPack: ['CAPEX-PPE']
        },
        {
            id: 'TSCD_HMLK',
            maNoiBo: 'TSCD_HMLK',
            nhan: 'TSCĐ — Hao mòn lũy kế',
            cotFile: 'col_N',
            maDongTT: 'B01-221',
            batBuocPack: ['CAPEX-PPE']
        },
        {
            id: 'CAPEX',
            maNoiBo: 'CAPEX',
            nhan: 'CAPEX kỳ (mua sắm TSCĐ)',
            cotFile: 'col_O',
            maDongTT: 'B03-021',
            batBuocPack: ['CAPEX-PPE']
        },
        {
            id: 'KHAU_HAO',
            maNoiBo: 'KHAU_HAO',
            nhan: 'Khấu hao TSCĐ kỳ',
            cotFile: 'col_P',
            maDongTT: 'B02-015',
            batBuocPack: ['CAPEX-PPE']
        },
    ];
}

function emptyRow(): Data102MapRow {
    return {id: '', maNoiBo: '', nhan: '', cotFile: '', maDongTT: '', batBuocPack: []};
}

const PACK_OPTIONS = ['Dupont', 'Z-Score', 'TS RANGE', 'CF-02', 'WC-Inventory', 'CAPEX-PPE'];

@Bean(DATA102_A_REG)
export class Data102A extends ScreenModel {
    readonly cheDoKeToan = 'TT99/2025/TT-BTC'; // TODO BE: readonly từ SET-SYS-01 khi có API
    readonly activeTab = ref<'map' | 'rules'>('map');
    readonly tabs: { id: string; title: string }[] = [
        {id: 'map', title: 'Bảng map BCTC'},
        {id: 'rules', title: 'Pack field rules'},
    ];

    readonly mapRows = ref<Data102MapRow[]>(buildMapRows());
    readonly selectedId = ref<string | null>(null);
    readonly form = ref<Data102MapRow>(emptyRow());
    readonly isNew = ref(false);
    readonly choPhepTinhWCTuCA_CL = ref(true);
    readonly errorMessage = ref<string | null>(null);

    readonly packOptions = PACK_OPTIONS;

    /** SPEC §4 tab "Pack field rules" — copy ma trận từ bảng map hiện tại (đồng bộ DATA-01 §2 theo BA §2.2 rule 2) */
    readonly packRules = computed<Data102PackRule[]>(() =>
        PACK_OPTIONS.map((packId) => ({
            packId,
            label: packId,
            requiredFields: this.mapRows.value.filter((r) => r.batBuocPack.includes(packId)).map((r) => r.maNoiBo),
        })),
    );

    readonly hasNoMapping = computed(() => this.mapRows.value.length === 0);

    /** SPEC §8 rule 1: Mã nội bộ unique per TT (kiểm tra khi lưu) */
    readonly duplicateColumnWarning = computed(() => {
        const seen = new Set<string>();
        for (const r of this.mapRows.value) {
            if (seen.has(r.cotFile)) return true;
            seen.add(r.cotFile);
        }
        return false;
    });

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    editRow(id: string): void {
        const row = this.mapRows.value.find((r) => r.id === id);
        if (!row) return;
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...row, batBuocPack: [...row.batBuocPack]};
        this.errorMessage.value = null;
    }

    cancelEdit(): void {
        this.selectedId.value = null;
        this.isNew.value = false;
        this.form.value = emptyRow();
        this.errorMessage.value = null;
    }

    togglePack(pack: string): void {
        const list = this.form.value.batBuocPack;
        const idx = list.indexOf(pack);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(pack);
    }

    /** SPEC §8 rule 1: Mã nội bộ unique per TT; rule 3: đổi TT không xóa map cũ tự động (giữ nguyên khi Lưu) */
    async saveMapping(): Promise<void> {
        const form = this.form.value;
        if (!form.maNoiBo || !form.cotFile) {
            this.errorMessage.value = 'Vui lòng nhập đủ Mã nội bộ và Cột file.';
            return;
        }
        const duplicate = this.mapRows.value.some((r) => r.maNoiBo === form.maNoiBo && r.id !== this.selectedId.value);
        if (duplicate) {
            this.errorMessage.value = 'Hai mã trùng cột file.';
            return;
        }
        this.errorMessage.value = null;
        if (this.isNew.value) {
            this.mapRows.value.push({...form, id: form.maNoiBo});
        } else if (this.selectedId.value) {
            const idx = this.mapRows.value.findIndex((r) => r.id === this.selectedId.value);
            if (idx >= 0) this.mapRows.value[idx] = {...form, id: this.selectedId.value};
        }
        // TODO BE: gọi PUT /settings/data/mapping?regime= thật khi có backend
        await getDialogService().info({message: 'Đã lưu mapping.'});
        this.cancelEdit();
    }

    /** SPEC §7 "Import map" — upload map template TT200/133/99 (mock, không gọi API thật) */
    async importMap(): Promise<void> {
        // TODO BE: gọi API import map template thật khi có backend
        this.mapRows.value = buildMapRows();
        await getDialogService().info({message: `Đã import map mẫu theo ${this.cheDoKeToan} (mô phỏng).`});
    }
}
