<script lang="ts" setup>
/** sample/functionwrap/popup/popup.xhtml based on */
import {computed, onMounted, onUnmounted, ref} from 'vue';
import {hidePopup, initPopup, openPopup, showPopup, togglePopup} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'PopupCatalogPage'});

const triggerRef = ref<HTMLElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);
const log = ref('—');
let destroyPopup: (() => void) | undefined;
let closeModal: (() => void) | undefined;

onMounted(async () => {
    if (panelRef.value) {
        destroyPopup = await initPopup(panelRef.value, {
            trigger: triggerRef.value ?? undefined,
            dismissible: true,
            position: {
                my: 'left top',
                at: 'left bottom',
                of: triggerRef.value ?? undefined,
                collision: 'flipfit',
            },
        });
    }
});

onUnmounted(() => {
    destroyPopup?.();
    closeModal?.();
});

const runShow = async (): Promise<void> => {
    if (panelRef.value) {
        await showPopup(panelRef.value);
        log.value = 'showPopup()';
    }
};

const runHide = async (): Promise<void> => {
    if (panelRef.value) {
        await hidePopup(panelRef.value);
        log.value = 'hidePopup()';
    }
};

const runToggle = async (): Promise<void> => {
    if (panelRef.value) {
        await togglePopup(panelRef.value);
        log.value = 'togglePopup()';
    }
};

const runAnchored = (): void => {
    closeModal?.();
    const content = document.createElement('p');
    content.textContent = 'openPopup() — near trigger';
    const anchor = triggerRef.value;
    if (!anchor) return;
    closeModal = openPopup(content, {
        title: 'anchored popup',
        width: 280,
        modal: false,
        anchor,
        position: {my: 'left top', at: 'left bottom', collision: 'flipfit'},
        onClose: () => {
            log.value = 'openPopup anchored onClose';
            closeModal = undefined;
        },
    });
    log.value = 'openPopup(anchor)';
};

const runModal = (): void => {
    closeModal?.();
    const content = document.createElement('p');
    content.textContent = 'openPopup(modal) — screen center';
    closeModal = openPopup(content, {
        title: 'Modal popup',
        width: 320,
        modal: true,
        onClose: () => {
            log.value = 'openPopup modal onClose';
            closeModal = undefined;
        },
    });
    log.value = 'openPopup(modal)';
};

const runNonDismissible = (): void => {
    closeModal?.();
    const wrap = document.createElement('div');
    const msg = document.createElement('p');
    msg.textContent = 'dismissible: false — closeButton only';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'demo-btn';
    btn.textContent = 'close';
    btn.addEventListener('click', () => closeModal?.());
    wrap.appendChild(msg);
    wrap.appendChild(btn);
    closeModal = openPopup(wrap, {
        title: 'non-dismissible',
        width: 300,
        modal: true,
        dismissible: false,
        onClose: () => {
            log.value = 'non-dismissible onClose';
            closeModal = undefined;
        },
    });
    log.value = 'openPopup(non-dismissible)';
};

const vueUsage = `import { initPopup, showPopup, openPopup } from 'nts.uk.vue.web';

await initPopup(panelEl, { trigger: btnEl, dismissible: true });
await showPopup(panelEl);

close = openPopup(content, {
 anchor: btnEl,
 modal: false,
 position: { my: 'left top', at: 'left bottom' },
});

close = openPopup(content, { modal: true, dismissible: false });`;

const resultRows = computed(() => [{label: 'log', value: log.value}]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>initPopup</code> / <code>showPopup</code> / <code>openPopup</code> — thử dismissible và modal trên
                từng thẻ riêng.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">initPopup + trigger</h3>
                        <span class="catalog-i18n-card__desc">dismissible: true</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="demo-popup-host">
                            <button ref="triggerRef" class="show-popup demo-btn" type="button">Mở popup</button>
                            <div ref="panelRef" class="popup-panel">Nội dung mẫu</div>
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="runShow">show</button>
                            <button class="demo-btn" type="button" @click="runHide">hide</button>
                            <button class="demo-btn" type="button" @click="runToggle">toggle</button>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">openPopup (neo)</h3>
                        <span class="catalog-i18n-card__desc">modal: false</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <button class="demo-btn proceed" type="button" @click="runAnchored">openPopup (neo)</button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">openPopup (modal)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-demo-actions">
                            <button class="demo-btn proceed" type="button" @click="runModal">openPopup (modal)</button>
                            <button class="demo-btn" type="button" @click="runNonDismissible">non-dismissible</button>
                        </div>
                        <code class="catalog-ts-api-code">Kết quả: {{ log }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
