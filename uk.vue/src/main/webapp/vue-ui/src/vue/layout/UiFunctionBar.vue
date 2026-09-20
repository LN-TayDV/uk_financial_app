<script lang="ts" setup>
/**
 * v-layout ui-function-bar â€E#functions-area / #functions-area-bottom
 * KO sample/layout/old: pg-name â†Efloating â†Ebutton (khÃ´ng .button-group)
 */
import NtsErrorButton from '../feedback/NtsErrorButton.vue';
import NtsSvgIcon from '../feedback/NtsSvgIcon.vue';
import type {ErrorScope} from '../errors/error-scope';

defineOptions({name: 'UiFunctionBar'});

const props = withDefaults(
    defineProps<{
        position?: 'top' | 'bottom';
        title?: string | boolean;
        back?: string;
        sidebar?: boolean;
        /** Khi true cÄƒn pháº£i báº±ng .button-group (ngay sau pg-name) */
        buttonGroup?: boolean;
        showErrorButton?: boolean;
        /** c-error ã®æ‰€å±Eâ€Edialog footer ã¯ modal */
        errorScope?: ErrorScope;
        preview?: boolean;
    }>(),
    {
        position: 'top',
        title: true,
        buttonGroup: false,
        showErrorButton: true,
        preview: false,
    },
);

const emit = defineEmits<{ back: [] }>();

const areaId = () => {
    if (props.preview || props.errorScope === 'modal') return undefined;
    return props.position === 'bottom' ? 'functions-area-bottom' : 'functions-area';
};

const onTitleClick = () => {
    if (props.back) emit('back');
};
</script>

<template>
    <div
        :id="areaId()"
        :class="{
            'sidebar-content-header': sidebar,
            'functions-area-bottom': position === 'bottom',
            'functions-area--modal': errorScope === 'modal',
        }"
        class="functions-area"
    >
        <NtsErrorButton
            v-if="showErrorButton && position === 'bottom'"
            :scope="errorScope"
            class="btn-error small danger"
        />
        <NtsErrorButton
            v-if="showErrorButton && position === 'top'"
            :scope="errorScope"
            class="btn-error small danger"
        />
        <div
            v-if="title !== false"
            :class="{ navigator: !!back }"
            class="pg-name"
            @click="onTitleClick"
        >
            <NtsSvgIcon v-if="back" :height="20" :width="20" name="ARROW_LEFT_SQUARE"/>
            <slot name="title">
                <span v-if="typeof title === 'string'">{{ title }}</span>
            </slot>
        </div>
        <!-- floating: giá»¯a pg-name vÃ  nÃºt thÆ°á»ng (sample/layout/old) -->
        <slot name="floating"/>
        <div v-if="buttonGroup && $slots.default" class="button-group">
            <slot/>
        </div>
        <slot v-else/>
    </div>
</template>
