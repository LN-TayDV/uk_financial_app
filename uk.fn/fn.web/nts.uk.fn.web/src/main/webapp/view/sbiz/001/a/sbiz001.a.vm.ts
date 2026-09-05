/**
 * SBIZ 001 — A: Sản phẩm & chi phí (product cost inputs)
 *
 * Phase A (settings) of SMALL_BUSINESS_IMPLEMENTATION_PLAN.md's recommended first slice: the
 * minimal 3-number-per-product entry (fixed cost, price, variable cost) a break-even screen
 * (sbiz/009/a) needs — not the full Material/Recipe/BOM model (deferred, per the plan's explicit
 * "what must NOT be assumed" section). No backend/DB exists for this module yet
 * (SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md §8) — persists to localStorage via
 * sbiz-products.ts, following the cbm/101/a precedent. Every field is provenance-tagged
 * (SMALL_BUSINESS_DATA_PROVENANCE.md): ships SEED_DEMO, flips to USER_OBSERVED the moment a user
 * edits it — never silently presented as real data.
 */
import {Bean, createTGridOptions, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, reactive} from 'vue';
import {
    isSeedDemo,
    loadProducts,
    newProduct,
    saveProducts,
    type SbizProduct,
    type SbizProductField,
} from '../../sbiz-products';

const REG = defineScreenRegistration({
    path: 'sbiz/001/a',
    layout: {screenTitle: 'SBIZ — Sản phẩm & chi phí'},
});

/**
 * NOTE: the framework's declared TGrid theme default (`getDefaultBodyRowHeight()`) is 30px, but the
 * actually-rendered row height for this grid (mixed editable/read-only columns) measured 39px via
 * MCP/DOM inspection (found while reviewing sbiz/003-005/a, which copied this constant) — 40 is a
 * safe rounded ceiling above the measured value, not the framework default. With only 1 seeded row
 * this under-sizing was never visibly cramped here, but it will clip the last row once more
 * products are added.
 */
const ROW_H = 40;
const HEADER_H = 40;
const MAX_ROWS = 15;

@Bean(REG)
export class Sbiz001A extends ScreenModel {
    readonly products = reactive<SbizProduct[]>(loadProducts());

    readonly grid = computed(() => {
        const rows = this.products.map((p) => ({...p, _demo: isSeedDemo(p)}));
        const visibleRows = Math.min(Math.max(rows.length, 1), MAX_ROWS);
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz001-products',
            height: ROW_H * visibleRows + HEADER_H,
            /* T-033 B4: 5 cột — cố định cột định danh "Sản phẩm", H-scroll phần còn lại. */
            fixIdentityKeys: ['name'],
            columns: [
                {
                    key: 'name',
                    headerText: 'Sản phẩm',
                    width: 220,
                    ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editField(String(rowId), 'name', value),
                },
                {
                    key: 'fixedCost',
                    headerText: 'Chi phí cố định (₫/kỳ)',
                    width: 160,
                    dataType: 'number' as const,
                    ntsControl: 'numEditor',
                    formatter: (v: unknown) => Number(v).toLocaleString('vi-VN'),
                    onChange: async (_k, rowId, value) => this.editField(String(rowId), 'fixedCost', value),
                },
                {
                    key: 'price',
                    headerText: 'Giá bán (₫/sp)',
                    width: 140,
                    dataType: 'number' as const,
                    ntsControl: 'numEditor',
                    formatter: (v: unknown) => Number(v).toLocaleString('vi-VN'),
                    onChange: async (_k, rowId, value) => this.editField(String(rowId), 'price', value),
                },
                {
                    key: 'variableCost',
                    headerText: 'Chi phí biến đổi (₫/sp)',
                    width: 160,
                    dataType: 'number' as const,
                    ntsControl: 'numEditor',
                    formatter: (v: unknown) => Number(v).toLocaleString('vi-VN'),
                    onChange: async (_k, rowId, value) => this.editField(String(rowId), 'variableCost', value),
                },
                {
                    key: '_demo',
                    headerText: 'Nguồn dữ liệu',
                    width: 130,
                    formatter: (v: unknown) => (v ? 'SEED_DEMO' : 'Đã nhập (USER_OBSERVED)'),
                },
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

    mount(): void {
    }

    destroy(): void {
    }

    editField(id: string, field: SbizProductField, rawValue: unknown): void {
        const p = this.products.find((x) => x.id === id);
        if (!p) return;
        if (field === 'name') {
            p.name = String(rawValue ?? '');
        } else {
            const n = Number(rawValue);
            if (!Number.isFinite(n)) return;
            p[field] = n;
        }
        p.provenance[field] = 'USER_OBSERVED';
        saveProducts(this.products);
    }

    addProduct(): void {
        this.products.push(newProduct());
        saveProducts(this.products);
    }

    removeProduct(id: string): void {
        const idx = this.products.findIndex((p) => p.id === id);
        if (idx < 0) return;
        this.products.splice(idx, 1);
        saveProducts(this.products);
    }
}
