<script lang="ts" setup>
/** sample/functionwrap/subwindow/subwindow.xhtml based on */
import {computed, onUnmounted, ref} from 'vue';
import {openPopup} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {MODAL_BEHAVIOR_NOTES, NTS_DIALOG_USAGE} from '@view/demo/001/a/catalog/shared/catalog-modal-usage';

defineOptions({name: 'SubwindowCatalogPage'});

const dialogOpen = ref(false);
const log = ref('—');
let closePopup: (() => void) | undefined;

onUnmounted(() => {
    closePopup?.();
});

const runModalDialog = (): void => {
    dialogOpen.value = true;
    log.value = 'nts-dialog (modal; parent action disabled)';
};

const runModelessPopup = (): void => {
    closePopup?.();
    const content = document.createElement('div');
    content.insideHTML = '<p>Modeless — màn cha vẫn tương tác được.</p>';
    closePopup = openPopup(content, {
        title: 'SubWindow (modeless)',
        width: 360,
        modal: false,
        onClose: () => {
            log.value = 'openPopup modeless onClose';
            closePopup = undefined;
        },
    });
    log.value = 'openPopup(modal: false)';
};

const runModalPopup = (): void => {
    closePopup?.();
    const content = document.createElement('div');
    content.insideHTML = '<p>Modal — màn cha bị chặn.</p>';
    closePopup = openPopup(content, {
        title: 'SubWindow (modal)',
        width: 360,
        modal: true,
        onClose: () => {
            log.value = 'openPopup modal onClose';
            closePopup = undefined;
        },
    });
    log.value = 'openPopup(modal: true)';
};

const vueUsage = `<nts-subwindow :src="url" :width="800" :height="480" />

<!-- Vue alternative (UK sub.modal not ported) -->
${NTS_DIALOG_USAGE}

${MODAL_BEHAVIOR_NOTES}`;

const resultRows = computed(() => [
    {label: 'dialogOpen', value: String(dialogOpen.value ?? '—')},
    {label: 'log', value: String(log.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Subwindow</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">
                            UK <code>nts.uk.ui.windows.sub.modal / modeless</code> chưa port.
                            Thay thế bằng Vue <code>nts-dialog</code> (modal) và <code>openPopup</code> (modeless).
                        </p>

                        <div class="demo-row">
                            <button class="demo-btn proceed" type="button" @click="runModalDialog">nts-dialog</button>
                            <button class="demo-btn" type="button" @click="runModalPopup">openPopup (modal)</button>
                            <button class="demo-btn" type="button" @click="runModelessPopup">openPopup (modeless)
                            </button>
                        </div>
                        <code>Kết quả: {{ log }}</code>

                        <nts-dialog v-model="dialogOpen" :close-on-overlay-click="false" title="Demo SubWindow">
                            <p>Tương đương modal UK <code>sub.modal</code>.</p>
                            <template #footer>
                                <button class="no large" type="button" @click="dialogOpen = false">đóng</button>
                            </template>
                        </nts-dialog>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
