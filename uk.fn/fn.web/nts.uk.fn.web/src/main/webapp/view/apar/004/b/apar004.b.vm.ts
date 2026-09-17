/**
 * APAR004_B — Invoice Capture form dialog (T-021, Pattern G — see data/002/b precedent).
 *
 * Unlike data002.b's import dialog (which only collects a filename and lets the parent screen do
 * the real work), this dialog performs the real T-020 create/update call itself — that is the only
 * way to surface a save failure inline (re-open with the entered data intact) without the parent
 * having to reopen a dialog it doesn't own the fields of. On success it closes with the persisted
 * Invoice; the parent (apar004.a.vm.ts) is responsible for success feedback + list refresh, exactly
 * as data002.a owns feedback for its own dialog's result.
 */
import {Bean, ScreenModal} from '@common/screen';
import {computed, reactive, ref} from 'vue';
import {
    formatInvoiceError,
    invoiceApi,
    type Invoice,
    type InvoiceStatus,
} from '../../invoice-api';

export type Apar004BParams = {
    mode: 'create' | 'edit';
    invoice?: Invoice;
};

export type Apar004BResult = {
    invoice: Invoice;
};

interface FormState {
    customerName: string;
    issueDate: string | null;
    dueDate: string | null;
    amount: number | null;
    currency: string;
    status: InvoiceStatus;
}

export const STATUS_OPTIONS: {value: InvoiceStatus; text: string}[] = [
    {value: 'OPEN', text: 'Mở (OPEN)'},
    {value: 'PAID', text: 'Đã thanh toán (PAID)'},
    {value: 'VOID', text: 'Huỷ (VOID)'},
];

function isValidIsoDate(s: string | null): boolean {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d = new Date(`${s}T00:00:00`);
    return !Number.isNaN(d.getTime());
}

@Bean({
    screenId: 'APAR004_B',
    path: 'apar/004/b',
    layout: {screenTitle: 'Hoá đơn'},
    registerOnly: true,
})
export class Apar004B extends ScreenModal<Apar004BParams, Apar004BResult> {
    readonly form = reactive<FormState>({
        customerName: '',
        issueDate: null,
        dueDate: null,
        amount: null,
        currency: 'VND',
        status: 'OPEN',
    });

    readonly statusOptions = STATUS_OPTIONS;
    readonly mode = ref<'create' | 'edit'>('create');
    readonly saving = ref(false);
    readonly errorMessage = ref('');
    private readonly invoiceId = ref('');

    /**
     * `computed()`, not a plain getter — a plain `get isEdit()` accessor read through
     * createVmView's proxy (screen-vm-bindings.ts) executes with `this` bound to whatever
     * `receiver` the proxy's own `get` trap was invoked with, and empirically (confirmed live
     * via MCP, reproduced on a clean page load) that made `this.mode` inside the getter resolve
     * inconsistently with a direct `vm.mode` read in the same tick — `vm.mode` correctly read
     * "edit" while `vm.isEdit` computed `false` from what should have been the same value.
     * `computed()` is unwrapped by the same proxy the same way `ref()` is and doesn't have this
     * failure mode. Root cause not fully isolated; see apar004.a.vm.ts's loading/errorMessage
     * comment for the same "plain field/getter on ScreenModel isn't safely reactive" class of gap.
     */
    readonly isEdit = computed(() => this.mode.value === 'edit');
    readonly dialogTitle = computed(() =>
        this.isEdit.value ? `Sửa hoá đơn ${this.invoiceId.value}` : 'Hoá đơn mới',
    );

    /**
     * Populate from params here, not in mount(). ScreenModal.setupView() calls
     * useScreenModal() (wires `this.modalApi` via Vue's inject()) and THEN
     * onModalViewSetup() — that ordering is guaranteed. mount() fires later, via a
     * separate onMounted() lifecycle hook (screen-lifecycle/use-screen-lifecycle.ts)
     * whose timing relative to setupView's synchronous inject is NOT guaranteed for a
     * registerOnly modal — confirmed live via MCP: getParam('mode')/('invoice') read
     * from mount() consistently returned the create-mode default even though the exact
     * same calls made immediately afterward (e.g. from a devtools console query)
     * returned the correct 'edit' + full invoice payload. Not a T-020/T-021 domain bug —
     * a pre-existing ScreenModal/ScreenDialog timing gap this screen works around rather
     * than silently accepting (T-021 rule 28's Edit test would otherwise never pass).
     */
    protected onModalViewSetup(): void {
        const mode = this.getParam('mode') ?? 'create';
        this.mode.value = mode;
        const invoice = this.getParam('invoice');
        if (mode === 'edit' && invoice) {
            this.invoiceId.value = invoice.id;
            this.form.customerName = invoice.customerName;
            this.form.issueDate = invoice.issueDate;
            this.form.dueDate = invoice.dueDate;
            this.form.amount = invoice.amount;
            this.form.currency = invoice.currency;
            this.form.status = invoice.status;
        }
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** Mirrors T-020's own Invoice invariants exactly (invoice.py __post_init__) — same rules,
     * client-side, so a submission that violates them never reaches the network. */
    validate(): string | null {
        if (!this.form.customerName.trim()) return 'Khách hàng là bắt buộc.';
        if (!isValidIsoDate(this.form.issueDate)) return 'Ngày phát hành không hợp lệ.';
        if (!isValidIsoDate(this.form.dueDate)) return 'Hạn thanh toán không hợp lệ.';
        if (this.form.issueDate && this.form.dueDate && this.form.dueDate < this.form.issueDate) {
            return 'Hạn thanh toán không được trước ngày phát hành.';
        }
        if (this.form.amount == null || !Number.isFinite(this.form.amount) || this.form.amount <= 0) {
            return 'Số tiền phải là số dương.';
        }
        if (!this.form.currency.trim()) return 'Đơn vị tiền tệ là bắt buộc.';
        return null;
    }

    async submit(): Promise<void> {
        const err = this.validate();
        if (err) {
            this.errorMessage.value = err;
            return;
        }
        this.errorMessage.value = '';
        this.saving.value = true;
        try {
            const payload = {
                customerName: this.form.customerName.trim(),
                issueDate: this.form.issueDate as string,
                dueDate: this.form.dueDate as string,
                amount: this.form.amount as number,
                currency: this.form.currency.trim(),
                status: this.form.status,
            };
            const saved = this.isEdit.value
                ? await invoiceApi.updateInvoice({id: this.invoiceId.value, ...payload})
                : await invoiceApi.saveInvoice(payload);
            this.closeWith({invoice: saved});
        } catch (e) {
            this.errorMessage.value = formatInvoiceError(e);
        } finally {
            this.saving.value = false;
        }
    }

    cancelDialog(): void {
        this.cancelModal();
    }
}
