<script lang="ts" setup>
/** panel-ko-ext ntsPanel (panel thu gá»n) */
import {computed, ref} from 'vue';

defineOptions({name: 'NtsPanel'});

const props = withDefaults(
    defineProps<{
        direction?: 'top' | 'bottom' | 'left' | 'right';
        showIcon?: boolean;
        visible?: boolean;
        width?: number | string;
        height?: number | string;
        collapsed?: boolean;
    }>(),
    {direction: 'right', showIcon: true, visible: true, collapsed: false},
);

const isCollapsed = ref(props.collapsed);

const panelClass = computed(() => {
    const base = 'panel ntsPanel caret-background';
    const dir = props.direction;
    return dir ? `${base} caret-${dir} direction-${dir}` : base;
});

const style = computed(() => ({
    width: props.width != null ? `${props.width}px`.replace(/pxpx/, 'px') : undefined,
    height: props.height != null ? `${props.height}px`.replace(/pxpx/, 'px') : undefined,
}));

const toggle = () => {
    isCollapsed.value = !isCollapsed.value;
};
</script>

<template>
    <div v-show="visible !== false" :class="panelClass" :style="style">
        <i v-if="showIcon" class="icon icon-searchbox" @click="toggle"/>
        <template v-if="!isCollapsed">
            <slot/>
        </template>
    </div>
</template>
