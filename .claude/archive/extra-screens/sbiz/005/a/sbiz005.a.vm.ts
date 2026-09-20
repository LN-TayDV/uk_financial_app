/**
 * SBIZ 005 — A05: Nhà cung cấp & Kênh bán hàng (Supplier / Channel Settings)
 *
 * Supplier directory feeds M02's cost-minimization sourcing options; Channel directory feeds
 * D01's sales-entry channel dropdown. Pure master data. Per
 * SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md's A05 entry.
 */
import {Bean, createTGridOptions, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, reactive} from 'vue';
import {
    deleteChannel,
    deleteSupplier,
    fetchChannels,
    fetchSuppliers,
    formatSbizError,
    saveChannel,
    saveSupplier,
    type SbizChannel,
    type SbizSupplier,
} from '../../sbiz-api';

const REG = defineScreenRegistration({
    path: 'sbiz/005/a',
    layout: {screenTitle: 'SBIZ — Nhà cung cấp & Kênh bán hàng'},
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
export class Sbiz005A extends ScreenModel {
    readonly suppliers = reactive<SbizSupplier[]>([]);
    readonly channels = reactive<SbizChannel[]>([]);

    loading = true;
    errorMessage = '';

    readonly suppliersGrid = computed(() => {
        const rows = this.suppliers;
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz005-suppliers',
            height: deskH(rows.length),
            columns: [
                {key: 'name', headerText: 'Nhà cung cấp', width: 220, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editSupplier(String(rowId), 'name', value)},
                {key: 'paymentTerms', headerText: 'Điều khoản thanh toán', width: 180, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editSupplier(String(rowId), 'paymentTerms', value)},
                {key: 'leadTimeDays', headerText: 'Thời gian giao (ngày)', width: 150, dataType: 'number' as const,
                    ntsControl: 'numEditor',
                    onChange: async (_k, rowId, value) => this.editSupplier(String(rowId), 'leadTimeDays', value)},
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

    readonly channelsGrid = computed(() => {
        const rows = this.channels;
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'sbiz005-channels',
            height: deskH(rows.length),
            columns: [
                {key: 'name', headerText: 'Kênh bán hàng', width: 200, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editChannel(String(rowId), 'name', value)},
                {key: 'type', headerText: 'Loại kênh', width: 160, ntsControl: 'nameEditor',
                    onChange: async (_k, rowId, value) => this.editChannel(String(rowId), 'type', value)},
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
            const [suppliers, channels] = await Promise.all([fetchSuppliers(), fetchChannels()]);
            this.suppliers.splice(0, this.suppliers.length, ...suppliers);
            this.channels.splice(0, this.channels.length, ...channels);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        } finally {
            this.loading = false;
        }
    }

    async editSupplier(id: string, field: 'name' | 'paymentTerms' | 'leadTimeDays', rawValue: unknown): Promise<void> {
        const row = this.suppliers.find((s) => s.id === id);
        if (!row) return;
        const patch: Partial<SbizSupplier> = {id};
        if (field === 'leadTimeDays') {
            const n = Number(rawValue);
            if (!Number.isFinite(n) || n < 0) return;
            patch.leadTimeDays = n;
        } else {
            (patch as Record<string, unknown>)[field] = String(rawValue ?? '');
        }
        try {
            const updated = await saveSupplier(patch);
            Object.assign(row, updated);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async addSupplier(): Promise<void> {
        try {
            const created = await saveSupplier({name: 'Nhà cung cấp mới', paymentTerms: '', leadTimeDays: 0});
            this.suppliers.push(created);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async removeSupplier(id: string): Promise<void> {
        try {
            await deleteSupplier(id);
            const idx = this.suppliers.findIndex((s) => s.id === id);
            if (idx >= 0) this.suppliers.splice(idx, 1);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async editChannel(id: string, field: 'name' | 'type', rawValue: unknown): Promise<void> {
        const row = this.channels.find((c) => c.id === id);
        if (!row) return;
        try {
            const updated = await saveChannel({id, [field]: String(rawValue ?? '')});
            Object.assign(row, updated);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async addChannel(): Promise<void> {
        try {
            const created = await saveChannel({name: 'Kênh mới', type: 'other'});
            this.channels.push(created);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }

    async removeChannel(id: string): Promise<void> {
        try {
            await deleteChannel(id);
            const idx = this.channels.findIndex((c) => c.id === id);
            if (idx >= 0) this.channels.splice(idx, 1);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }
}
