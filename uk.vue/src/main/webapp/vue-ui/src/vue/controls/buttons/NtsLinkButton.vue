<script lang="ts" setup>
/**
 * linkbutton-ko-ext / ntsLinkButton
 * KO: gắn .link-button lên element (không dùng thẻ button  Etránh base.css %btn-default)
 */
import {computed, useAttrs} from 'vue';
import {isNullOrEmpty} from '../../../util/object';

defineOptions({name: 'NtsLinkButton', inheritAttrs: false});

const props = defineProps<{
    jump?: { webId?: string; path?: string };
    action?: () => void;
    /** function-panel v.v.  Ekhông .link-button (legacy <a class="function-item">) */
    plain?: boolean;
}>();

const attrs = useAttrs();

const linkClass = computed(() => {
    const extra = attrs.class;
    if (props.plain) return extra;
    return ['link-button', extra].filter(Boolean);
});

const linkAttrs = computed(() => {
    const {class: _c, ...rest} = attrs;
    return rest;
});

const onClick = (e: MouseEvent) => {
    e.preventDefault();
    if (props.action) {
        props.action();
        return;
    }
    if (props.jump && !isNullOrEmpty(props.jump.path)) {
        const req = (nts.uk as { request?: { jump?: (w: string, p: string) => void } }).request;
        req?.jump?.(props.jump.webId ?? 'com', props.jump.path!);
    }
};
</script>

<template>
    <div class="ntsControl nts-link-button-host">
        <a :class="linkClass" href="#" v-bind="linkAttrs" @click.prevent="onClick">
            <slot/>
        </a>
    </div>
</template>
