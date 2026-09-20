<script lang="ts" setup>
/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng btn-functional */
import {nextTick, onMounted, onUnmounted, ref} from 'vue';
import NtsDropdownContent from './NtsDropdownContent.vue';

defineOptions({name: 'NtsButtonFunctional'});

const props = withDefaults(
    defineProps<{
        items?: string[];
    }>(),
    {items: () => []},
);

const emit = defineEmits<{
    select: [key: string];
}>();

const btnRef = ref<any>(null);
const dropdownRef = ref<any>(null);
const show = ref(false);
const selectedIndex = ref(-1);

/** Teleport + fixed â€EcÄƒn ngay dÆ°á»›i trigger ká»Ecáº£ scroll lá»“ng (.catalog-content v.v.) */
const positionDropdown = () => {
    const btn = btnRef.value;
    const dd = dropdownRef.value;
    if (!btn || !dd) return;
    const bound = btn.getBoundingClientRect();
    const gap = 10;
    const ddWidth = dd.offsetWidth || dd.getBoundingClientRect().width;
    let left = bound.left + bound.width + 3 - ddWidth;
    const maxLeft = window.innerWidth - ddWidth - 8;
    left = Math.max(8, Math.min(left, maxLeft));

    dd.style.position = 'fixed';
    dd.style.top = `${bound.bottom + gap}px`;
    dd.style.left = `${left}px`;
};

const open = async () => {
    show.value = true;
    await nextTick();
    requestAnimationFrame(() => {
        positionDropdown();
        if (!dropdownRef.value?.offsetWidth) {
            requestAnimationFrame(positionDropdown);
        }
    });
};

const onReposition = () => {
    if (show.value) positionDropdown();
};

const close = () => {
    show.value = false;
    selectedIndex.value = -1;
};

/** legacy: click element luÃ´n open + cáº­p nháº­t vá»EtrÃ­ */
const onButtonClick = () => {
    void open();
};

/** legacy: dr.click â€Eclick ngoÃ i nÃºt thÃ¬ close */
const onDocumentClick = (evt: MouseEvent) => {
    const t = evt.target as Node;
    if (btnRef.value?.contains(t) || dropdownRef.value?.contains(t)) return;
    close();
};

const onKeydown = (evt: KeyboardEvent) => {
    if (evt.key === 'Tab') {
        close();
        return;
    }
    const items = props.items;
    if (evt.key === 'ArrowUp') {
        selectedIndex.value = selectedIndex.value <= 0 ? items.length - 1 : selectedIndex.value - 1;
        evt.preventDefault();
    } else if (evt.key === 'ArrowDown') {
        selectedIndex.value = selectedIndex.value >= items.length - 1 ? 0 : selectedIndex.value + 1;
        evt.preventDefault();
    } else if (evt.key === 'Enter') {
        if (show.value && selectedIndex.value >= 0) {
            emit('select', items[selectedIndex.value] as any);
            close();
        } else {
            if (show.value) {
                close();
            } else {
                void open();
            }
        }
        evt.preventDefault();
    }
};

const selectItem = (key: string) => {
    emit('select', key as any);
    close();
};

onMounted(() => {
    document.addEventListener('click', onDocumentClick, true);
    window.addEventListener('resize', onReposition);
    window.addEventListener('scroll', onReposition, true);
});

onUnmounted(() => {
    document.removeEventListener('click', onDocumentClick, true);
    window.removeEventListener('resize', onReposition);
    window.removeEventListener('scroll', onReposition, true);
    close();
});
</script>

<template>
    <button
        ref="btnRef"
        class="functional transparent"
        type="button"
        @click="onButtonClick"
        @keydown="onKeydown"
    >
        <svg fill="none" height="15" viewBox="0 0 3 15" width="3" xmlns="http://www.w3.org/2000/svg">
            <rect fill="#008966" height="3" width="3"/>
            <rect fill="#008966" height="3" width="3" y="6"/>
            <rect fill="#008966" height="3" width="3" y="12"/>
        </svg>
    </button>
    <Teleport to="body">
        <div ref="dropdownRef" :class="{ show }" class="functional-dropdown">
            <NtsDropdownContent
                :items="items"
                :selected-index="selectedIndex"
                @select="selectItem"
            />
        </div>
    </Teleport>
</template>
