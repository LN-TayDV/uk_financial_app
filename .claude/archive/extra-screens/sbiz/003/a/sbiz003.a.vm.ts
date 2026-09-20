/**
 * SBIZ 003 — A02: Đơn vị đo & Danh mục (Unit of Measure & Category Settings)
 *
 * Lookup lists that A04 (Material master) and SBIZ001A (Product master) reference. Pure master
 * data — no cost/price fields. Split out from the original combined sbiz/002/a slice to match
 * SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md's authoritative numbering (see
 * SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md for the reasoning).
 */
import {Bean, createTGridOptions, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, reactive} from 'vue';
import {
    deleteCategory,
    deleteUnit,
    fetchCategories,
    fetchUnits,
    formatSbizError,
    saveCategory,
    saveUnit,
    type SbizCategory,
    type SbizUnit,
} from '../../sbiz-api';

const REG = defineScreenRegistration({
    path: 'sbiz/003/a',
    layout: {screenTitle: 'SBIZ — Đơn vị & Danh mục'},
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
export class Sbiz003A extends ScreenModel {
    readonly units = reactive<SbizUnit[]>([]);
    readonly categories = reactive<SbizCategory[]>([]);

    loading = true;
    errorMessage = '';

    readonly unitsGrid = computed(() => {
        const rows = this.units;
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz003-units',
            height: deskH(rows.length),
            /* T-033 B4: 5 cột — cố định 2 cột định danh (mã + tên đơn vị), H-scroll phần còn lại. */
            fixIdentityKeys: ['code', 'label'],
            columns: [
                {key: 'code', headerText: 'Mã đơn vị', width: 100, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editUnit(String(rowId), 'code', value)},
                {key: 'label', headerText: 'Tên đơn vị', width: 160, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editUnit(String(rowId), 'label', value)},
                {key: 'category', headerText: 'Nhóm quy đổi', width: 130, ntsControl: 'nameEditor',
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

    readonly categoriesGrid = computed(() => {
        const rows = this.categories;
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz003-categories',
            height: deskH(rows.length),
            columns: [
                {key: 'code', headerText: 'Mã danh mục', width: 140, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editCategory(String(rowId), 'code', value)},
                {key: 'label', headerText: 'Tên danh mục', width: 200, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editCategory(String(rowId), 'label', value)},
                {key: 'provenance', headerText: 'Nguồn dữ liệu', width: 150,
                    formatter: (v: unknown) => (v === 'SEED_DEMO' ? 'SEED_DEMO' : 'Đã nhập (USER_OBSERVED)')},
            ],
            ntsControls: [
                {name: 'nameEditor', controlType: 'TextBox'},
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
            const [units, cats] = await Promise.all([fetchUnits(), fetchCategories()]);
            this.units.splice(0, this.units.length, ...units);
            this.categories.splice(0, this.categories.length, ...cats);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        } finally {
            this.loading = false;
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

    async editCategory(id: string, field: 'code' | 'label', rawValue: unknown): Promise<void> {
        const row = this.categories.find((c) => c.id === id);
        if (!row) return;
        try {
            const updated = await saveCategory({id, [field]: String(rawValue ?? '')});
            Object.assign(row, updated);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async addCategory(): Promise<void> {
        try {
            const created = await saveCategory({code: 'moi', label: 'Danh mục mới'});
            this.categories.push(created);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async removeCategory(id: string): Promise<void> {
        try {
            await deleteCategory(id);
            const idx = this.categories.findIndex((c) => c.id === id);
            if (idx >= 0) this.categories.splice(idx, 1);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }
}
