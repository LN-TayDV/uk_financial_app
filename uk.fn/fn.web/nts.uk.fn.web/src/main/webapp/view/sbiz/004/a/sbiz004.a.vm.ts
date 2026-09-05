/**
 * SBIZ 004 — A04: Danh mục nguyên liệu (Material Master)
 *
 * Raw-material catalog that B01/B02's future Recipe/BOM screens will consume. Pure master data —
 * unit cost is a current-reference price for costing, not a transaction log. Split out from the
 * original combined sbiz/002/a slice to match SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md's
 * authoritative numbering (see SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md for the reasoning).
 */
import {Bean, createTGridOptions, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, reactive} from 'vue';
import {
    deleteMaterial,
    fetchMaterials,
    fetchUnits,
    formatSbizError,
    saveMaterial,
    type SbizMaterial,
    type SbizUnit,
} from '../../sbiz-api';

const REG = defineScreenRegistration({
    path: 'sbiz/004/a',
    layout: {screenTitle: 'SBIZ — Danh mục nguyên liệu'},
});

/**
 * NOTE: the framework's declared TGrid theme default (`getDefaultBodyRowHeight()`) is 30px, but the
 * actually-rendered row height for this grid (mixed editable/read-only columns) measured 39px via
 * MCP/DOM inspection — using the declared default here under-allocates height and clips the last
 * row behind a scrollbar. 40 is a safe rounded ceiling above the measured value, not the framework
 * default.
 */
const ROW_H = 40;
const HEADER_H = 40;
const DESK_MIN = 3;
const DESK_MAX = 20;

function deskH(rowCount: number): number {
    return ROW_H * Math.min(Math.max(rowCount, DESK_MIN), DESK_MAX) + HEADER_H;
}

@Bean(REG)
export class Sbiz004A extends ScreenModel {
    readonly materials = reactive<SbizMaterial[]>([]);
    readonly units = reactive<SbizUnit[]>([]);

    loading = true;
    errorMessage = '';

    readonly materialsGrid = computed(() => {
        const rows = this.materials;
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz004-materials',
            height: deskH(rows.length),
            /* T-033 B4: 5 cột — cố định cột định danh "Nguyên liệu", H-scroll phần còn lại. */
            fixIdentityKeys: ['name'],
            columns: [
                {key: 'name', headerText: 'Nguyên liệu', width: 200, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editMaterial(String(rowId), 'name', value)},
                {key: 'unitCode', headerText: 'Đơn vị', width: 100, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editMaterial(String(rowId), 'unitCode', value)},
                {key: 'unitCost', headerText: 'Đơn giá (₫/đơn vị)', width: 150, dataType: 'number' as const,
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
            const [mats, units] = await Promise.all([fetchMaterials(), fetchUnits()]);
            this.materials.splice(0, this.materials.length, ...mats);
            this.units.splice(0, this.units.length, ...units);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        } finally {
            this.loading = false;
        }
    }

    async editMaterial(id: string, field: 'name' | 'unitCode' | 'unitCost' | 'supplier', rawValue: unknown): Promise<void> {
        const row = this.materials.find((m) => m.id === id);
        if (!row) return;
        const patch: Partial<SbizMaterial> = {id};
        if (field === 'unitCost') {
            const n = Number(rawValue);
            if (!Number.isFinite(n) || n < 0) return;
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
}
