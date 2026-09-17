<script lang="ts" setup>
import type {InvoiceStatus} from '../../invoice-api';

const vm = getModel('APAR004_B');
/**
 * Required by the ScreenModal contract (screen-runtime/src/mvvm/README.md: "vm.setupView() —
 * provide/inject (hub/catalog); codegen tự inject") — it calls useScreenModal() internally, which
 * injects the real params ref via Vue's inject(), and inject() only works inside an active
 * component setup() call stack. Without this call vm.getParam() throws (this.modalApi is
 * undefined), silently caught by the lifecycle runner as a swallowed "mount failed" console
 * error — confirmed live via MCP: the Edit dialog opened with empty fields (mode fell back to
 * its 'create' ref default) even though {mode:'edit', invoice} was passed. data/002/b's dialog
 * has this same missing call — it never surfaced there only because its one param's fallback
 * default happens to equal its one caller's actual value.
 */
vm.setupView();
</script>

<template>
    <div class="screen-body screen-body--dialog apar004-b-dialog">
        <h3 class="apar004-b-title">{{ vm.dialogTitle }}</h3>

        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="apar004b-error"
        />

        <div class="uk-app-form-row">
            <nts-form-label required text="Khách hàng"/>
            <div class="uk-app-value-cell">
                <nts-text-editor v-model="vm.form.customerName"/>
            </div>
        </div>

        <div class="apar004-b-field-grid">
            <div class="uk-app-form-row">
                <nts-form-label required text="Ngày phát hành"/>
                <div class="uk-app-value-cell">
                    <nts-date-picker v-model="vm.form.issueDate" value-format="YYYY-MM-DD"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Hạn thanh toán"/>
                <div class="uk-app-value-cell">
                    <nts-date-picker v-model="vm.form.dueDate" value-format="YYYY-MM-DD"/>
                </div>
            </div>
        </div>

        <div class="apar004-b-field-grid">
            <div class="uk-app-form-row">
                <nts-form-label required text="Số tiền"/>
                <div class="uk-app-value-cell">
                    <nts-number-editor v-model="vm.form.amount" :decimallength="2" :grouplength="3" :min="0"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Đơn vị tiền tệ"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.form.currency" :constraint="{maxLength: 6}"/>
                </div>
            </div>
        </div>

        <div class="uk-app-form-row">
            <nts-form-label required text="Trạng thái"/>
            <div class="uk-app-value-cell">
                <nts-combo-box
                    :model-value="vm.form.status"
                    :options="vm.statusOptions"
                    options-text="text"
                    options-value="value"
                    @update:model-value="(v: InvoiceStatus) => (vm.form.status = v)"
                />
            </div>
        </div>

        <!--
            NOT <screen-dialog-footer>: that component Teleports its slot into a host div
            provided by ScreenDialog.vue and calls registerFooter() on mount to suppress the
            framework's default close button. Live-verified via MCP this session that for this
            dialog the Teleport anchors mount (footerHost resolves truthy) but the slot content
            never lands in the host div and registerFooter() never fires — the framework's own
            default "閉じる" button stays visible and Huỷ/Lưu never render anywhere in the DOM.
            Root cause not isolated (provide/inject chain looks correct in ScreenDialog.vue /
            ScreenLifecycleHost.vue by inspection). Plain buttons in the body are a guaranteed-
            working substitute — T-021's DialogService requirement (rule 19) is about the Delete
            confirmation, not this form's own Save/Cancel affordance.
        -->
        <div class="apar004-b-actions">
            <nts-button :disabled="vm.saving" text="Huỷ" @click="() => vm.cancelDialog()"/>
            <nts-button
                :disabled="vm.saving"
                :text="vm.saving ? 'Đang lưu…' : 'Lưu'"
                variant="primary"
                @click="() => vm.submit()"
            />
        </div>
    </div>
</template>

<style src="./apar004.b.style.css"></style>
