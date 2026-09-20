<script lang="ts" setup>
/**
 * TÆ°Æ¡ng Ä‘Æ°Æ¡ng ui-header â€Ecáº¥u trÃºc DOM c-header.ts
 * Chi tiáº¿t menu/Ajax v.v. port tá»«ng bÆ°á»›c
 */
import {computed, ref, useSlots} from 'vue';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'UiHeader'});

const props = withDefaults(
    defineProps<{
        userName?: string;
        companyName?: string;
        pgName?: string;
        visible?: boolean;
        /** Hiá»ƒn thá»Emenu hamburger */
        hamburger?: boolean;
        /** Preview lá»“ng khÃ´ng gáº¯n #header */
        preview?: boolean;
    }>(),
    {visible: true, hamburger: true, preview: false},
);

const slots = useSlots();

/** TÃªn mÃ n hÃ¬nh â€Eheader pg-area nhÆ° demo (chá»Ehiá»‡n khi cÃ³ pgName) */
const showPgArea = computed(
    () => !!(props.pgName && props.pgName.trim()) || !!slots['pg-name'],
);

const menuOpen = ref(false);
const userMenuOpen = ref(false);

const onHamburgerMouseLeave = (event: MouseEvent): void => {
    const related = event.relatedTarget;
    if (related instanceof Node) {
        const menu = document.getElementById('uk-header-hamburger-menu');
        if (menu?.contains(related)) {
            return;
        }
    }
    menuOpen.value = false;
};

const emit = defineEmits<{
    logout: [];
    'go-top': [];
}>();
</script>

<template>
    <div
        :id="preview ? undefined : 'header'"
        :class="{ hidden: !visible, 'header-with-pg': showPgArea }"
        class="header"
    >
        <div class="header-navbar">
            <div
                v-if="hamburger"
                :class="{ hover: menuOpen, 'disabled-pointer': !hamburger }"
                class="hamberger"
                @click="menuOpen = !menuOpen"
                @mouseleave="onHamburgerMouseLeave"
            >
                <svg fill="none" viewBox="0 0 16 14" xmlns="http://www.w3.org/2000/svg">
                    <rect fill="white" height="2" rx="1" width="16"/>
                    <rect fill="white" height="2" rx="1" width="16" y="6"/>
                    <rect fill="white" height="2" rx="1" width="16" y="12"/>
                </svg>
                <div id="uk-header-hamburger-menu">
                    <slot name="menu"/>
                </div>
            </div>

            <div :class="{ 'logo-option1': !hamburger }" class="logo-area">
                <slot name="logo">
                    <i id="logo" aria-hidden="true" class="img-icon"/>
                </slot>
            </div>

            <div id="uk-header-menu-set" class="menu-set-groups">
                <slot name="menu-set">
                    <div class="menu-groups menu-groups-hamburger-menu">
                        <div class="item-group slide-item">
                            <span class="bar-item-title"/>
                        </div>
                    </div>
                </slot>
            </div>

            <div class="user-info">
                <div class="next-slider-area"/>
                <div class="menu-groups">
                    <div class="item-group" style="margin-right: 10px">
                        <slot name="avatar"/>
                    </div>
                    <div v-if="companyName" class="item-group">
                        <span class="bar-item-title company">{{ companyName }}</span>
                    </div>
                    <span v-if="companyName && userName" class="divider"/>
                    <div
                        v-if="userName"
                        :class="{ hover: userMenuOpen }"
                        class="item-group"
                        @mouseenter="userMenuOpen = true"
                        @mouseleave="userMenuOpen = false"
                    >
                        <span class="bar-item-title user-name">{{ userName }}</span>
                        <div class="menu-dropdown menu-item">
                            <div class="menu-column">
                                <div class="menu-items">
                                    <div class="item" @click="emit('logout')">{{ viLocale.common.logout }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="notice-msg" class="avatar notification"/>
            </div>
        </div>

        <div v-if="showPgArea" class="pg-area">
            <div class="pg-name">
                <span id="pg-disp-name">{{ pgName }}</span>
                <slot name="pg-name"/>
            </div>
        </div>
    </div>
</template>
