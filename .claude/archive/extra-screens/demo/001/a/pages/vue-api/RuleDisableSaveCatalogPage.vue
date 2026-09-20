<script lang="ts" setup>
/** sample/rule/disable-save.xhtml — suppress save when errors.hasError */
import {computed, ref} from 'vue';
import {errors as errorsApi} from 'nts.uk.vue.web';

defineOptions({name: 'RuleDisableSaveCatalogPage'});

const field = ref('');
const fieldRef = ref<{ getInputElement?: () => HTMLElement | null } | null>(null);
const saveLog = ref('—');

const canSave = computed(() => !errorsApi.hasError());

const addError = (): void => {
    const el = fieldRef.value?.getInputElement?.() ?? null;
    if (!el) return;
    errorsApi.add({
        errorCode: 'Msg_3',
        message: 'inputError available',
        $control: el,
    });
};

const clearErrors = (): void => {
    errorsApi.clearAll();
};

const trySave = (): void => {
    if (!canSave.value) {
        saveLog.value = 'Save skipped (errors.hasError() === true)';
        return;
    }
    saveLog.value = `SaveRun: ${field.value || '(empty)'}`;
};
</script>

<template>
    <div class="catalog-page-body">
        <h2>Lỗi khi không được lưu</h2>
        <p class="hint">
            UK rule: Register button disabled when <code>errors.hasError()</code> is true.
            Use the Vue <code>nts.uk.ui.errors</code> API the same way.
        </p>

        <nts-form-label text="SampleField"/>
        <nts-text-editor ref="fieldRef" v-model="field" constraint="BusinessCode" name="Field"/>

        <div class="demo-row">
            <button class="demo-btn" type="button" @click="addError">errors.add</button>
            <button class="demo-btn" type="button" @click="clearErrors">clearAll</button>
            <button
                :disabled="!canSave"
                class="demo-btn proceed"
                type="button"
                @click="trySave"
            >
                Register (hasError disabled)
            </button>
        </div>

        <code>hasError: {{ !canSave }} / log: {{ saveLog }}</code>
    </div>
</template>
