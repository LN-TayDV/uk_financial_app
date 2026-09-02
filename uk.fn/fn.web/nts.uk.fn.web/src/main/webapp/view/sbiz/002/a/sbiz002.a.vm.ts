/**
 * SBIZ 002 — A: Cài đặt doanh nghiệp, nguyên liệu & đơn vị đo (master data, không có chi phí giao dịch)
 *
 * Phase B (Settings) của MASTER IMPLEMENTATION PROMPT: Business/Material/Unit là master data thuần
 * — không đưa cost/price giao dịch vào đây (đã nằm ở sbiz/001/a, thuộc phạm vi Input Data). Toàn bộ
 * đọc/ghi qua sbiz-api.ts -> func.ws.sbiz (SbizStore, JSON-file persisted ở backend Python) — không
 * còn localStorage như sbiz/001/a's Phase-0 posture. Product master + Recipe/BOM (phần còn lại của
 * SBIZ002A trong SMALL_BUSINESS_SCREEN_MAPPING.md) là slice kế tiếp, chưa có trong bản này.
 */
import {Bean, createTGridOptions, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, reactive} from 'vue';
import {
    deleteMaterial,
    deleteUnit,
    fetchBusiness,
    fetchMaterials,
    fetchUnits,
    formatSbizError,
    saveBusiness,
    saveMaterial,
    saveUnit,
    type SbizBusiness,
    type SbizMaterial,
    type SbizUnit,
} from '../../sbiz-api';

const REG = defineScreenRegistration({
    path: 'sbiz/002/a',
    layout: {screenTitle: 'SBIZ — Cài đặt: Doanh nghiệp, Nguyên liệu & Đơn vị'},
});

const ROW_H = 30;
const HEADER_H = 40;

@Bean(REG)
export class Sbiz002A extends ScreenModel {
    readonly business = reactive<SbizBusiness>({
        name: '',
        type: '',
        currency: '',
        openedDate: '',
        provenance: 'SEED_DEMO',
        updatedAt: '',
    });
    readonly materials = reactive<SbizMaterial[]>([]);
    readonly units = reactive<SbizUnit[]>([]);

    loading = true;
    errorMessage = '';

    readonly materialsGrid = computed(() => {
        const rows = this.materials;
        const visibleRows = Math.min(Math.max(rows.length, 1), 15);
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz002-materials',
            height: ROW_H * visibleRows + HEADER_H,
            columns: [
                {key: 'name', headerText: 'Nguyên liệu', width: 200, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editMaterial(String(rowId), 'name', value)},
                {key: 'unitCode', headerText: 'Đơn vị', width: 100, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editMaterial(String(rowId), 'unitCode', value)},
                {key: 'unitCost', headerText: 'Đơn giá (₫)', width: 140, dataType: 'number' as const,
                    ntsControl: 'numEditor',
                    formatter: (v: unknown) => Number(v).toLocaleString('vi-VN'),
                    onChange: async (_k, rowId, value) => this.editMaterial(String(rowId), 'unitCost', value)},
                {key: 'supplier', headerText: 'Nhà cung cấp', width: 160, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editMaterial(String(rowId), 'supplier', value)},
                {key: 'provenance', headerText: 'Nguồn dữ liệu', width: 150,
                    formatter: (v: unknown) => (v === 'SEED_DEMO' ? 'SEED_DEMO' : 'Đã nhập (USER_OBSERVED)')},
            ],
            ntsControls: [
                {name: 'nameEditor', controlType: 'TextBox'},
                {name: 'numEditor', controlType: 'TextBox'},
            ],
            dataSource: rows,
        });
    });

    readonly unitsGrid = computed(() => {
        const rows = this.units;
        const visibleRows = Math.min(Math.max(rows.length, 1), 15);
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz002-units',
            height: ROW_H * visibleRows + HEADER_H,
            columns: [
                {key: 'code', headerText: 'Mã đơn vị', width: 100, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editUnit(String(rowId), 'code', value)},
                {key: 'label', headerText: 'Tên đơn vị', width: 160, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editUnit(String(rowId), 'label', value)},
                {key: 'category', headerText: 'Nhóm', width: 120, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editUnit(String(rowId), 'category', value)},
                {key: 'factorToBase', headerText: 'Hệ số quy đổi', width: 130, dataType: 'number' as const,
                    ntsControl: 'numEditor',
                    onChange: async (_k, rowId, value) => this.editUnit(String(rowId), 'factorToBase', value)},
                {key: 'provenance', headerText: 'Nguồn dữ liệu', width: 150,
                    formatter: (v: unknown) => (v === 'SEED_DEMO' ? 'SEED_DEMO' : 'Đã nhập (USER_OBSERVED)')},
            ],
            ntsControls: [
                {name: 'nameEditor', controlType: 'TextBox'},
                {name: 'numEditor', controlType: 'TextBox'},
            ],
            dataSource: rows,
        });
    });

    init(): void {
    }

    async mount(): Promise<void> {
        await this.reload();
    }

    destroy(): void {
    }

    async reload(): Promise<void> {
        this.loading = true;
        this.errorMessage = '';
        try {
            const [biz, mats, units] = await Promise.all([fetchBusiness(), fetchMaterials(), fetchUnits()]);
            Object.assign(this.business, biz);
            this.materials.splice(0, this.materials.length, ...mats);
            this.units.splice(0, this.units.length, ...units);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        } finally {
            this.loading = false;
        }
    }

    async saveBusinessProfile(): Promise<void> {
        try {
            const updated = await saveBusiness({
                name: this.business.name,
                type: this.business.type,
                currency: this.business.currency,
                openedDate: this.business.openedDate,
            });
            Object.assign(this.business, updated);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async editMaterial(id: string, field: 'name' | 'unitCode' | 'unitCost' | 'supplier', rawValue: unknown): Promise<void> {
        const row = this.materials.find((m) => m.id === id);
        if (!row) return;
        const patch: Partial<SbizMaterial> = {id};
        if (field === 'unitCost') {
            const n = Number(rawValue);
            if (!Number.isFinite(n)) return;
            patch.unitCost = n;
        } else {
            (patch as Record<string, unknown>)[field] = String(rawValue ?? '');
        }
        try {
            const updated = await saveMaterial(patch);
            Object.assign(row, updated);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async editUnit(id: string, field: 'code' | 'label' | 'category' | 'factorToBase', rawValue: unknown): Promise<void> {
        const row = this.units.find((u) => u.id === id);
        if (!row) return;
        const patch: Partial<SbizUnit> = {id};
        if (field === 'factorToBase') {
            const n = Number(rawValue);
            if (!Number.isFinite(n) || n <= 0) return;
            patch.factorToBase = n;
        } else {
            (patch as Record<string, unknown>)[field] = String(rawValue ?? '');
        }
        try {
            const updated = await saveUnit(patch);
            Object.assign(row, updated);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async addMaterial(): Promise<void> {
        try {
            const created = await saveMaterial({name: 'Nguyên liệu mới', unitCode: this.units[0]?.code ?? '', unitCost: 0, supplier: '', active: true});
            this.materials.push(created);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async removeMaterial(id: string): Promise<void> {
        try {
            await deleteMaterial(id);
            const idx = this.materials.findIndex((m) => m.id === id);
            if (idx >= 0) this.materials.splice(idx, 1);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async addUnit(): Promise<void> {
        try {
            const created = await saveUnit({code: 'moi', label: 'Đơn vị mới', category: 'count', factorToBase: 1});
            this.units.push(created);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async removeUnit(id: string): Promise<void> {
        try {
            await deleteUnit(id);
            const idx = this.units.findIndex((u) => u.id === id);
            if (idx >= 0) this.units.splice(idx, 1);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }
}
