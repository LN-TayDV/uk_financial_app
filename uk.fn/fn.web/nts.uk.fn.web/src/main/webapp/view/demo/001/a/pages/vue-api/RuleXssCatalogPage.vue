<script lang="ts" setup>
/** sample/rule/XSS-prevent.xhtml — limitText + escaped display */
import {computed, ref} from 'vue';
import {limitText} from 'nts.uk.vue.web';

defineOptions({name: 'RuleXssCatalogPage'});

const raw = ref('<' + 'script>alert(1)</' + 'script>Sample');
const maxLen = ref(20);

const limited = computed(() => limitText(raw.value, maxLen.value));
</script>

<template>
    <div class="catalog-page-body">
        <h2>Phòng XSS</h2>
        <p class="hint">
            Vue: không truyền input người dùng vào <code>v-html</code> theo quy tắc cơ bản.
            Giới hạn độ dài chuỗi qua <code>limitText</code> / <code>constraint.max</code> của editor.
        </p>

        <nts-multiline-editor v-model="raw" :rows="3"/>
        <label class="demo-inline-label">
            tối đa (tương đương nửa độ rộng):
            <input v-model.number="maxLen" class="demo-input-narrow" max="80" min="4" type="number"/>
        </label>

        <section class="demo-field">
            <h3>SafeDisplay (escape mustache)</h3>
            <code>{{ limited }}</code>
        </section>

        <section class="demo-field">
            <h3>Kết quả limitText</h3>
            <code>limitText(..., {{ maxLen }}) → {{ limited }}</code>
        </section>

        <p class="hint warn">
            — demo: phần dưới cố ý dùng <code>v-html</code> (không dùng với input người dùng trên production)
        </p>
        <div class="demo-xss-unsafe" v-html="limited"/>
    </div>
</template>
