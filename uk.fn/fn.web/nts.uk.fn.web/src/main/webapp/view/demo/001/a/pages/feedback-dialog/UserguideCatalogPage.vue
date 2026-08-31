<script lang="ts" setup>
/** sample/functionwrap/userguide/user-guide.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UserguideCatalogPage'});

const userGuideRef = ref<{ show: () => void; hide: () => void } | null>(null);
const log = ref('—');

const runShow = (): void => {
    userGuideRef.value?.show();
    log.value = 'show()';
};

const runHide = (): void => {
    userGuideRef.value?.hide();
    log.value = 'hide()';
};

const vueUsage = `<button id="help-target" type="button">Help</button>

<nts-user-guide ref="guideRef" target="#help-target" direction="bottom">
  <div class="userguide-box" data-direction="top" data-margin="16">
    Guide text here.
  </div>
</nts-user-guide>

guideRef?.show();
guideRef?.hide();`;

const resultRows = computed(() => [
    {label: 'log', value: String(log.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Userguide</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint"><code>nts-user-guide</code> — lớp phủ hướng dẫn người dùng (triển khai Vue)</p>

                        <button id="userguide-catalog-target" class="demo-btn proceed" type="button">Nút mục tiêu
                        </button>
                        <div class="demo-row">
                            <button class="demo-btn" type="button" @click="runShow">show</button>
                            <button class="demo-btn" type="button" @click="runHide">hide</button>
                        </div>

                        <nts-user-guide ref="userGuideRef" direction="bottom" target="#userguide-catalog-target">
                            <div class="userguide-box" data-direction="top" data-margin="16">
                                Văn bản hướng dẫn mẫu — tooltip hiển thị gần nút mục tiêu.
                            </div>
                        </nts-user-guide>

                        <code>Kết quả: {{ log }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
