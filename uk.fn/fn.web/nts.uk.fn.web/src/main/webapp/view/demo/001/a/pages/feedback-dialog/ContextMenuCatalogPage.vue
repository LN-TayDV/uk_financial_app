<script lang="ts" setup>
/** context-menu — UniversalK context-menu.xhtml based on (openPopup API) */
import {onUnmounted, ref} from 'vue';
import {openPopup} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ContextMenuCatalogPage'});

type MenuItem = { key: string; label: string; disabled?: boolean };

const dataList = ref(
    Array.from({length: 11}, (_, i) => ({id: i, name: `Item ${i}`})),
);
const enableMenu = ref(true);
const enableCut = ref(true);
const visibleCopy = ref(true);
const log = ref('—');

let closeMenu: (() => void) | undefined;

const baseItems = (): MenuItem[] => [
    {key: 'cut', label: 'Cut'},
    {key: 'copy', label: 'Copy'},
    {key: 'paste', label: 'Paste'},
    {key: 'divider', label: '—'},
    {key: 'delete', label: 'Delete', disabled: true},
];

const extraItems = ref<MenuItem[]>([]);

const visibleItems = (): MenuItem[] => {
    const items = [...baseItems(), ...extraItems.value];
    return items.filter((item) => item.key !== 'copy' || visibleCopy.value);
};

const vueUsage = `import { onUnmounted } from 'vue';
import { openPopup } from 'nts.uk.vue.web';

let closeMenu: (() => void) | undefined;

const onContextMenu = (event: MouseEvent) => {
 event.preventDefault();
 if (!enableMenu) return;
 const menu = document.createElement('ul');
 // ... items
 closeMenu = openPopup(menu, {
 anchor: event.currentTarget as HTMLElement,
 modal: false,
 width: 180,
 position: { my: 'left top', at: 'left bottom', collision: 'flipfit' },
 });
};

onUnmounted(() => closeMenu?.());`;

const buildMenu = (
    items: MenuItem[],
    onPick: (action: string) => void,
): HTMLUListElement => {
    const menu = document.createElement('ul');
    menu.className = 'demo-vue-context-menu';
    for (const item of items) {
        if (item.key === 'divider') {
            const hr = document.createElement('li');
            hr.className = 'divider';
            menu.appendChild(hr);
            continue;
        }
        const li = document.createElement('li');
        li.textContent = item.label;
        const cutLike = item.key === 'cut' || item.key === 'copy';
        if (item.disabled || (cutLike && !enableCut.value)) {
            li.className = 'disabled';
        } else {
            li.addEventListener('click', () => onPick(item.label));
        }
        menu.appendChild(li);
    }
    return menu;
};

const openContextMenu = (event: MouseEvent, label: string): void => {
    event.preventDefault();
    if (!enableMenu.value) {
        log.value = 'menu disabled';
        return;
    }
    closeMenu?.();
    const anchor = event.currentTarget as HTMLElement | null;
    if (!anchor) return;
    const menu = buildMenu(visibleItems(), (action) => {
        log.value = `${label}: ${action}`;
        closeMenu?.();
        closeMenu = undefined;
    });
    closeMenu = openPopup(menu, {
        title: '',
        width: 180,
        modal: false,
        anchor,
        position: {my: 'left top', at: 'left bottom', collision: 'flipfit'},
        onClose: () => {
            closeMenu = undefined;
        },
    });
    log.value = `${label}: openPopup`;
};

const addItem = (): void => {
    extraItems.value = [...extraItems.value, {key: `love-${extraItems.value.length}`, label: 'Yêu thích'}];
    log.value = 'addItem()';
};

const removeItem = (): void => {
    if (extraItems.value.length === 0) return;
    extraItems.value = extraItems.value.slice(0, -1);
    log.value = 'removeItem()';
};

onUnmounted(() => {
    closeMenu?.();
});
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                Tương đương class UniversalK <code>ContextMenu</code> — <code>openPopup</code> + tái tạo DOM menu.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Điều khiển</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-options-grid">
                        <button class="demo-btn" type="button" @click="addItem">Thêm mục</button>
                        <button class="demo-btn" type="button" @click="removeItem">Xóa mục</button>
                        <nts-checkbox v-model="enableMenu" text="Bật menu (Enable Menu)"/>
                        <nts-checkbox v-model="enableCut" text="Bật Cut/Copy"/>
                        <nts-checkbox v-model="visibleCopy" text="Hiện Copy"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Menu 1 — multipleButton</h3>
                        <span class="catalog-i18n-card__desc">menu chuột phải</span>
                    </header>
                    <div class="catalog-ts-api-card__body demo-context-menu-list">
                        <button
                            v-for="row in dataList"
                            :key="row.id"
                            :data-test="row.id"
                            class="demo-btn context-menu-target"
                            type="button"
                            @contextmenu="openContextMenu($event, row.name)"
                        >
                            {{ row.name }}
                        </button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Menu 2 — singleButton</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <button
                            class="demo-btn context-menu-target"
                            data-test="menu 2"
                            type="button"
                            @contextmenu="openContextMenu($event, 'menu 2')"
                        >
                            menu
                        </button>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult
                :rows="[
 { label: 'last action', value: log },
 { label: 'enableMenu', value: String(enableMenu) },
 { label: 'enableCut', value: String(enableCut) },
 { label: 'visibleCopy', value: String(visibleCopy) },
 { label: 'extra items', value: String(extraItems.length) },
 ]"
            />
        </template>
    </CatalogPageLayout>
</template>

<style scoped>
.demo-context-menu-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

:deep(.demo-vue-context-menu) {
    list-style: none;
    margin: 0;
    padding: 4px 0;
}

:deep(.demo-vue-context-menu li) {
    padding: 6px 12px;
    cursor: pointer;
}

:deep(.demo-vue-context-menu li.divider) {
    height: 1px;
    margin: 4px 0;
    padding: 0;
    background: #e2e8f0;
    cursor: default;
}

:deep(.demo-vue-context-menu li:hover:not(.disabled):not(.divider)) {
    background: #e8f0fe;
}

:deep(.demo-vue-context-menu li.disabled) {
    color: #999;
    cursor: default;
}
</style>
