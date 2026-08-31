<script lang="ts" setup>
/** sample/rule/default-value-reset.xhtml — Vue v-model baseline reset */
import {ref} from 'vue';

defineOptions({name: 'RuleResetCatalogPage'});

const baseline = {code: 'A01', memo: 'initial value'};
const code = ref(baseline.code);
const memo = ref(baseline.memo);
const log = ref('—');

const changeValues = (): void => {
    code.value = 'Z99';
    memo.value = 'changeafter';
    log.value = 'value change on';
};

const resetToBaseline = (): void => {
    code.value = baseline.code;
    memo.value = baseline.memo;
    log.value = 'v-model reset to baseline';
};
</script>

<template>
    <div class="catalog-page-body">
        <h2>Reset giá trị ban đầu</h2>
        <p class="hint">
            Legacy UK <code>util.value.reset</code> + <code>reset-element</code> class DOM event reset.
            Vue screens keep <strong>v-model baseline values</strong>; explicit assignment is recommended.
            (partial controls only get compatible <code>reset-element</code> CSS class)
        </p>

        <nts-form-label text="Code"/>
        <nts-text-editor v-model="code"/>
        <nts-form-label text="Ghi chú"/>
        <nts-multiline-editor v-model="memo" :rows="2"/>

        <div class="demo-row">
            <button class="demo-btn" type="button" @click="changeValues">value change</button>
            <button class="demo-btn proceed" type="button" @click="resetToBaseline">Reset to baseline</button>
        </div>

        <code>{{ log }} / code={{ code }}, memo={{ memo }}</code>
    </div>
</template>
