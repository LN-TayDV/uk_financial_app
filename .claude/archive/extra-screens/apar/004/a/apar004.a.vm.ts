/**
 * APAR004_A — Invoice Capture (T-021, Transaction Capture Vertical Slice — UI Only)
 *
 * First real transaction-entry screen in the application: list/create/edit/delete real Invoice
 * records through T-020's func.ws.invoice API (InvoiceStore, JSON-file persisted). Zero mock data,
 * zero local/duplicate source of truth — every row shown here is read fresh from the backend on
 * mount and after every mutation. Does NOT compute AR aging/overdue/credit-limit alerts — that is
 * T-022/T-023, explicitly out of scope here (see docs/research/system_audit/FINAL_IMPLEMENTATION_ORDER.md).
 */
import {Bean, createTGridOptions, defineScreenRegistration, fmtMoney, ntsModal, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref} from 'vue';
import {
    formatInvoiceError,
    invoiceApi,
    type Invoice,
    type InvoiceStatus,
} from '../../invoice-api';
import type {Apar004BParams, Apar004BResult} from '../b/apar004.b.vm';

const REG = defineScreenRegistration({
    path: 'apar/004/a',
    layout: {screenTitle: 'Hoá đơn (Invoice Capture)'},
});

/**
 * Measured the same way as sbiz004.a's TGrid (MCP/DOM row-height check, not the framework's
 * declared 30px default) — see sbiz004.a.vm.ts's ROW_H comment for the precedent/reasoning.
 */
const ROW_H = 40;
const HEADER_H = 40;
const DESK_MIN = 3;
const DESK_MAX = 20;

function deskH(rowCount: number): number {
    return ROW_H * Math.min(Math.max(rowCount, DESK_MIN), DESK_MAX) + HEADER_H;
}

function formatVnDate(iso: unknown): string {
    const [y, m, d] = String(iso ?? '').split('-');
    if (!y || !m || !d) return String(iso ?? '') || '—';
    return `${d}/${m}/${y}`;
}

const STATUS_LABEL: Record<InvoiceStatus, string> = {
    OPEN: 'Mở',
    PAID: 'Đã thanh toán',
    VOID: 'Huỷ',
};

@Bean(REG)
export class Apar004A extends ScreenModel {
    readonly invoices = reactive<Invoice[]>([]);

    /**
     * `ref()`, not a plain class field — createVmView's proxy (screen-vm-bindings.ts) only
     * auto-unwraps `ref()`s on get/set; a plain mutable field is never wired into Vue's reactivity
     * (no track()/trigger()), so a template v-if on it would never re-render. Confirmed live via
     * MCP: with a plain field, vm.loading correctly flipped to false in the VM instance but the
     * rendered DOM stayed stuck on the loading text. sbiz002.a/sbiz004.a use plain fields for
     * loading/errorMessage too — a latent, unnoticed instance of the same bug, since neither
     * template actually v-if's on `loading` and their error banners were never live-triggered in
     * a way that would have surfaced it. Not fixed here (out of scope for T-021) — see sys105.a.vm.ts
     * for the correct ref() convention this file follows instead.
     */
    readonly loading = ref(true);
    readonly errorMessage = ref('');

    readonly invoicesGrid = computed(() => {
        const rows = this.invoices;
        return createTGridOptions({
            primaryKey: 'id',
            gridId: 'apar004-invoices',
            height: deskH(rows.length),
            ntsControls: [
                {
                    name: 'editInvoice',
                    controlType: 'Button',
                    text: 'Sửa',
                    click: (row: {id?: string}) => {
                        if (row?.id) this.openEditDialog(String(row.id));
                    },
                },
                {
                    name: 'removeInvoice',
                    controlType: 'Button',
                    text: 'Xoá',
                    click: (row: {id?: string}) => {
                        if (row?.id) void this.removeInvoice(String(row.id));
                    },
                },
            ],
            columns: [
                {key: 'id', headerText: 'Mã HĐ', width: 90},
                {key: 'customerName', headerText: 'Khách hàng', width: 200},
                {key: 'issueDate', headerText: 'Ngày phát hành', width: 110, formatter: (v: unknown) => formatVnDate(v)},
                {key: 'dueDate', headerText: 'Hạn thanh toán', width: 110, formatter: (v: unknown) => formatVnDate(v)},
                {key: 'amount', headerText: 'Số tiền', width: 140, dataType: 'number',
                    formatter: (v: unknown) => fmtMoney(v, 2)},
                {key: 'currency', headerText: 'Tiền tệ', width: 80},
                {key: 'status', headerText: 'Trạng thái', width: 120,
                    formatter: (v: unknown) => STATUS_LABEL[v as InvoiceStatus] ?? String(v ?? '')},
                {key: 'updatedAt', headerText: 'Cập nhật', width: 150,
                    formatter: (v: unknown) => (v ? String(v).replace('T', ' ').slice(0, 16) : '—')},
                {key: 'editAction', headerText: '', width: 64, ntsControl: 'editInvoice'},
                {key: 'deleteAction', headerText: '', width: 64, ntsControl: 'removeInvoice'},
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
        this.loading.value = true;
        this.errorMessage.value = '';
        try {
            const rows = await invoiceApi.fetchInvoices();
            this.invoices.splice(0, this.invoices.length, ...rows);
        } catch (e) {
            this.errorMessage.value = formatInvoiceError(e);
        } finally {
            this.loading.value = false;
        }
    }

    openCreateDialog(): void {
        this.errorMessage.value = '';
        const params: Apar004BParams = {mode: 'create'};
        ntsModal('apar/004/b', params, {width: 700})
            .onClosed(async (data: Apar004BResult | undefined | any) => {
                if (!data?.invoice) return;
                this.invoices.push(data.invoice);
                await getDialogService().info({message: `Đã tạo hoá đơn ${data.invoice.id}.`});
            });
    }

    openEditDialog(id: string): void {
        const row = this.invoices.find((i) => i.id === id);
        if (!row) return;
        this.errorMessage.value = '';
        const params: Apar004BParams = {mode: 'edit', invoice: {...row}};
        ntsModal('apar/004/b', params, {width: 700})
            .onClosed(async (data: Apar004BResult | undefined | any) => {
                if (!data?.invoice) return;
                const idx = this.invoices.findIndex((i) => i.id === data.invoice.id);
                if (idx >= 0) Object.assign(this.invoices[idx], data.invoice);
                await getDialogService().info({message: `Đã cập nhật hoá đơn ${data.invoice.id}.`});
            });
    }

    async removeInvoice(id: string): Promise<void> {
        const row = this.invoices.find((i) => i.id === id);
        if (!row) return;
        const confirmed = await getDialogService().confirm({
            message: `Xoá hoá đơn ${row.id} (${row.customerName})? Thao tác này không thể hoàn tác.`,
        });
        if (!confirmed) return;
        try {
            await invoiceApi.deleteInvoice(id);
            const idx = this.invoices.findIndex((i) => i.id === id);
            if (idx >= 0) this.invoices.splice(idx, 1);
            await getDialogService().info({message: `Đã xoá hoá đơn ${id}.`});
        } catch (e) {
            this.errorMessage.value = formatInvoiceError(e);
        }
    }
}
