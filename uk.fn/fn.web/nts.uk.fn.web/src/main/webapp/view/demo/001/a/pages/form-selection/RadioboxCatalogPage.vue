<script lang="ts" setup>
/** sample/component/radiobox/radiobox.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'RadioboxCatalogPage'});

const selected = ref('r1');
const enable = ref(true);
const readonly = ref(false);

const vueUsage = `import { ref } from 'vue';

const selected = ref('r1');
const enable = ref(true);

<div class="radio-wrappers nts-input">
 <nts-radio-box v-model="selected" name="grp" value="r1" text="Tùy chọn 1" :enable="enable" />
 <nts-radio-box v-model="selected" name="grp" value="r2" text="Tùy chọn 2" :enable="enable" />
 <nts-radio-box v-model="selected" name="grp" value="r3" text="Tùy chọn 3" :enable="enable" />
</div>`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value)},
    {label: 'enable', value: String(enable.value)},
    {label: 'readonly', value: String(readonly.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Radio 3 lựa chọn</h3>
                        <span class="catalog-i18n-card__desc">Cùng name — chỉ chọn một</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="radio-wrappers nts-input">
                            <nts-radio-box
                                v-model="selected"
                                :enable="enable"
                                :readonly="readonly"
                                name="demoRadio"
                                text="Tùy chọn 1"
                                value="r1"
                            />
                            <nts-radio-box
                                v-model="selected"
                                :enable="enable"
                                :readonly="readonly"
                                name="demoRadio"
                                text="Tùy chọn 2"
                                value="r2"
                            />
                            <nts-radio-box
                                v-model="selected"
                                :enable="enable"
                                :readonly="readonly"
                                name="demoRadio"
                                text="Tùy chọn 3"
                                value="r3"
                            />
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="enable" text="bật"/>
                <nts-checkbox v-model="readonly" text="chỉ đọc"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
