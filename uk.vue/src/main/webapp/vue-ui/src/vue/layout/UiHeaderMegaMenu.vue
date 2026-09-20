<script lang="ts" setup>
/**
 * Header mega menu â€” master (function-panel) / group (tab) / subGroup (cá»™t) / link
 */
import {computed, nextTick, onBeforeUnmount, onMounted, ref, watch} from 'vue';
import {viLocale} from '@/locale/vi';
import NtsFunctionPanel from '../controls/misc/NtsFunctionPanel.vue';
import NtsTabRounded from '../controls/layout/NtsTabRounded.vue';
import {getHeaderHamburgerElement, isNodeInsideHeaderHamburger} from './header-hamburger';
import {
    MEGA_MENU_LINKS_PER_SUB_GROUP,
    resolveMegaMenuSheetWidthPx,
    subGroupNeedsScroll,
} from './header-mega-menu-layout';
import {computeMegaMenuSheetLayout, eventDomElement} from './header-mega-menu-position';

defineOptions({name: 'UiHeaderMegaMenu'});

type NavMaster = { id: string; title: string };
type NavGroup = { id: string; masterId: string; title: string };
type NavSubGroup = { id: string; groupId: string; title: string };
type NavLink = { id: string; label: string; path?: string; badge?: string };
type NavTree = {
    masters: NavMaster[];
    groups: NavGroup[];
    subGroups: NavSubGroup[];
    links: NavLink[];
    linksBySubGroup: Record<string, string[]>;
};

const props = defineProps<{
    tree: NavTree;
    activeMasterId: string;
    activeLinkId?: string;
}>();

const emit = defineEmits<{
    'update:activeMasterId': [id: string];
    navigate: [link: NavLink];
}>();

const headerReady = ref(false);
const masterPanelOpen = ref(false);
const openGroupId = ref<string | null>(null);
const sheetTopPx = ref(64);
const sheetLeftPx = ref(12);
const bridgeTopPx = ref(0);
const bridgeHeightPx = ref(8);

/** tab â†Esheet ã®ãƒ›ãƒãƒ¼æ©‹ï¼Exï¿½Eï¿½E*/
/** navbar ä¸‹ç«¯ã¨ sheetï¿½Eï¿½Exï¿½Eï¿½E*/
const LINKS_PER_SUB_GROUP = MEGA_MENU_LINKS_PER_SUB_GROUP;


let closeTimer: ReturnType<typeof setTimeout> | null = null;
let masterCloseTimer: ReturnType<typeof setTimeout> | null = null;
let hamburgerEl: HTMLElement | null = null;
let onHamburgerClick: (() => void) | null = null;
let onHamburgerLeave: ((event: MouseEvent) => void) | null = null;

const linkById = computed(() => {
    const map = new Map<string, NavLink>();
    for (const link of props.tree.links) {
        map.set(link.id, link);
    }
    return map;
});

const groupsForMaster = computed(() =>
    props.tree.groups.filter((g) => g.masterId === props.activeMasterId),
);

const activeMasterTitle = computed(
    () =>
        props.tree.masters.find((m) => m.id === props.activeMasterId)?.title ??
        viLocale.navigation.defaultMenu,
);

const masterPanelItems = computed(() =>
    props.tree.masters.map((master) => ({
        text: master.title,
        enable: true,
        action: () => selectMaster(master),
    })),
);

const groupTabs = computed(() =>
    groupsForMaster.value.map((group) => ({
        id: group.id,
        title: group.title,
    })),
);

const activeGroupTab = computed({
    get: () => openGroupId.value ?? '',
    set: (id: string) => {
        cancelSheetClose();
        openGroupId.value = id || null;
    },
});

const subGroupsForGroup = (groupId: string): NavSubGroup[] =>
    props.tree.subGroups.filter((sg) => sg.groupId === groupId);

const linksForSubGroup = (subGroupId: string): NavLink[] => {
    const ids = props.tree.linksBySubGroup[subGroupId] ?? [];
    return ids
        .map((id) => linkById.value.get(id))
        .filter((link): link is NavLink => !!link);
};

const openGroup = computed(
    () => groupsForMaster.value.find((g) => g.id === openGroupId.value) ?? null,
);

const openSubGroups = computed((): NavSubGroup[] => {
    if (!openGroup.value) {
        return [];
    }
    return subGroupsForGroup(openGroup.value.id);
});

/** subGroup æ•° ÃEåˆ—å¹Eï¿½ï¿½E åˆEâ‰E20 linkï¿½Eï¿½E*/
const sheetWidthPx = computed((): number =>
    resolveMegaMenuSheetWidthPx(
        Math.max(1, openSubGroups.value.length),
        typeof window !== 'undefined' ? window.innerWidth : undefined,
    ),
);

const sheetStyle = computed(() => ({
    top: `${sheetTopPx.value}px`,
    left: `${sheetLeftPx.value}px`,
    width: `${sheetWidthPx.value}px`,
}));

const bridgeStyle = computed(() => ({
    top: `${bridgeTopPx.value}px`,
    left: `${sheetLeftPx.value}px`,
    width: `${sheetWidthPx.value}px`,
    height: `${bridgeHeightPx.value}px`,
}));

/** tab / bridge / sheet é–“ï¿½Eç§»å‹•ã§ã¯é–‰ã˜ãªãE*/
const isMegaMenuNode = (target: EventTarget | null): boolean => {
    const node = eventDomElement(target) ?? (target instanceof Node ? target : null);
    if (!node) {
        return false;
    }
    const groups = document.querySelector('.uk-header-mega-menu__groups');
    const bridge = document.querySelector('.uk-header-mega-menu__bridge');
    const sheet = document.querySelector('.uk-header-mega-menu__sheet');
    return !!(
        groups?.contains(node) ||
        bridge?.contains(node) ||
        sheet?.contains(node)
    );
};

/** hamburger â†Emaster panel é–“ï¿½Eç§»å‹•ã§ã¯é–‰ã˜ãªãE*/
const isMasterPanelNode = (target: EventTarget | null): boolean => {
    const node = eventDomElement(target) ?? (target instanceof Node ? target : null);
    if (!node) {
        return false;
    }
    const bridge = document.querySelector('.uk-header-mega-menu__master-bridge');
    const panel = document.querySelector('.uk-header-mega-menu__master-panel');
    return !!(
        isNodeInsideHeaderHamburger(node) ||
        bridge?.contains(node) ||
        panel?.contains(node)
    );
};

const syncSheetPosition = (): void => {
    const activeTab = document.querySelector(
        '#header .uk-header-mega-menu__tab-rounded .tab-list li.active',
    ) as HTMLElement | null;
    const navbar = document.querySelector('#header .header-navbar') as HTMLElement | null;
    const menuSet = document.getElementById('uk-header-menu-set');

    const layout = computeMegaMenuSheetLayout(
        {
            navbarBottom: navbar?.getBoundingClientRect().bottom,
            activeTabBottom: activeTab?.getBoundingClientRect().bottom,
            activeTabLeft: activeTab?.getBoundingClientRect().left,
            menuSetLeft: menuSet?.getBoundingClientRect().left,
        },
        sheetWidthPx.value,
        window.innerWidth,
    );

    sheetTopPx.value = layout.sheetTopPx;
    sheetLeftPx.value = layout.sheetLeftPx;
    bridgeTopPx.value = layout.bridgeTopPx;
    bridgeHeightPx.value = layout.bridgeHeightPx;
};

const setHeaderSheetOpen = (open: boolean): void => {
    document.getElementById('header')?.classList.toggle('uk-header-mega-menu--sheet-open', open);
};

const selectMaster = (master: NavMaster): void => {
    cancelSheetClose();
    cancelMasterPanelClose();
    emit('update:activeMasterId', master.id);
    openGroupId.value = null;
    masterPanelOpen.value = false;
};

const bindHamburger = (): void => {
    unbindHamburger();
    hamburgerEl = getHeaderHamburgerElement();
    if (!hamburgerEl) {
        return;
    }
    onHamburgerClick = () => {
        cancelMasterPanelClose();
        masterPanelOpen.value = !masterPanelOpen.value;
    };
    onHamburgerLeave = (event: MouseEvent) => {
        if (isMasterPanelNode(event.relatedTarget)) {
            return;
        }
        scheduleMasterPanelClose();
    };
    hamburgerEl.addEventListener('click', onHamburgerClick);
    hamburgerEl.addEventListener('mouseleave', onHamburgerLeave);
};

const unbindHamburger = (): void => {
    if (hamburgerEl && onHamburgerClick) {
        hamburgerEl.removeEventListener('click', onHamburgerClick);
    }
    if (hamburgerEl && onHamburgerLeave) {
        hamburgerEl.removeEventListener('mouseleave', onHamburgerLeave);
    }
    hamburgerEl = null;
    onHamburgerClick = null;
    onHamburgerLeave = null;
};

const onGroupLeave = (event: MouseEvent): void => {
    if (isMegaMenuNode(event.relatedTarget)) {
        return;
    }
    scheduleSheetClose();
};

const cancelSheetClose = (): void => {
    if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
    }
};

/** tab â†Esheet é–“ï¿½Eéš™é–“ã§ mouseleave ãŒé€£æ‰“ã•ã‚ŒãªãEï¿½ï¿½ãEï¿½ï¿½å»¶é–‰ã˜ */
const scheduleSheetClose = (): void => {
    cancelSheetClose();
    closeTimer = setTimeout(() => {
        openGroupId.value = null;
        closeTimer = null;
    }, 180);
};

const onNavigate = (link: NavLink): void => {
    openGroupId.value = null;
    emit('navigate', link);
};

const cancelMasterPanelClose = (): void => {
    if (masterCloseTimer) {
        clearTimeout(masterCloseTimer);
        masterCloseTimer = null;
    }
};

/** Háº¹n Ä‘Ã³ng master panel â€” trÃ¡nh Ä‘Ã³ng khi chuá»™t Ä‘i qua khe hamburgerâ†”panel */
const scheduleMasterPanelClose = (): void => {
    cancelMasterPanelClose();
    masterCloseTimer = setTimeout(() => {
        masterPanelOpen.value = false;
        masterCloseTimer = null;
    }, 180);
};

const closeMasterPanel = (): void => {
    cancelMasterPanelClose();
    masterPanelOpen.value = false;
};

const onMasterPanelLeave = (event: MouseEvent): void => {
    if (isMasterPanelNode(event.relatedTarget)) {
        return;
    }
    scheduleMasterPanelClose();
};

const onDocumentPointerDown = (event: PointerEvent): void => {
    if (masterPanelOpen.value && !isMasterPanelNode(event.target)) {
        closeMasterPanel();
    }
    if (!openGroupId.value) {
        return;
    }
    if (isMegaMenuNode(event.target)) {
        return;
    }
    closeSheet();
};

const closeSheet = (): void => {
    cancelSheetClose();
    openGroupId.value = null;
};

onMounted(() => {
    headerReady.value =
        !!document.getElementById('uk-header-menu-set') &&
        !!document.getElementById('uk-header-hamburger-menu');
    syncSheetPosition();
    bindHamburger();
    window.addEventListener('resize', syncSheetPosition);
    document.addEventListener('pointerdown', onDocumentPointerDown, true);
});

watch(openGroupId, (groupId) => {
    setHeaderSheetOpen(!!groupId);
    if (groupId) {
        cancelSheetClose();
        void nextTick(syncSheetPosition);
    }
});

watch(
    () => props.activeMasterId,
    () => {
        cancelSheetClose();
        openGroupId.value = null;
    },
);

watch(sheetWidthPx, () => {
    if (openGroupId.value) {
        void nextTick(syncSheetPosition);
    }
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', syncSheetPosition);
    document.removeEventListener('pointerdown', onDocumentPointerDown, true);
    unbindHamburger();
    cancelSheetClose();
    cancelMasterPanelClose();
    setHeaderSheetOpen(false);
});
</script>

<template>
    <Teleport v-if="headerReady" to="#uk-header-hamburger-menu">
        <div
            v-if="masterPanelOpen"
            class="uk-header-mega-menu__master-bridge"
            @mouseenter="cancelMasterPanelClose"
            @mouseleave="onMasterPanelLeave"
        />
        <nts-function-panel
            v-if="masterPanelItems.length"
            v-model:open="masterPanelOpen"
            :class="{'is-open': masterPanelOpen}"
            :header-text="activeMasterTitle"
            :items="masterPanelItems"
            :readonly="false"
            :width="220"
            class="uk-header-mega-menu__master-panel"
            @mouseenter="cancelMasterPanelClose"
            @mouseleave="onMasterPanelLeave"
        />
    </Teleport>

    <Teleport v-if="headerReady" to="#uk-header-menu-set">
        <div
            class="menu-groups uk-header-mega-menu__groups"
            @mouseenter="cancelSheetClose"
            @mouseleave="onGroupLeave"
            @pointerdown="cancelSheetClose"
        >
            <nts-tab-rounded
                v-if="groupTabs.length"
                v-model="activeGroupTab"
                :tabs="groupTabs"
                class="uk-header-mega-menu__tab-rounded"
                select-on-hover
            />
        </div>
    </Teleport>

    <Teleport to="body">
        <div
            v-if="openGroup"
            :style="bridgeStyle"
            class="uk-header-mega-menu__bridge"
            @mouseenter="cancelSheetClose"
            @mouseleave="onGroupLeave"
            @pointerdown="cancelSheetClose"
        />
        <div
            v-if="openGroup"
            :style="sheetStyle"
            class="uk-header-mega-menu__sheet"
            @mouseenter="cancelSheetClose"
            @mouseleave="onGroupLeave"
            @pointerdown="cancelSheetClose"
        >
            <div class="uk-header-mega-menu__columns">
                <div
                    v-for="sub in openSubGroups"
                    :key="sub.id"
                    class="uk-header-mega-menu__column"
                >
                    <div class="uk-header-mega-menu__column-head">{{ sub.title }}</div>
                    <ul
                        :class="{
                'uk-header-mega-menu__column-list--scroll':
                  subGroupNeedsScroll(linksForSubGroup(sub.id).length),
              }"
                        class="uk-header-mega-menu__column-list"
                    >
                        <li v-for="link in linksForSubGroup(sub.id)" :key="link.id">
                            <a
                                :class="{ 'is-active': activeLinkId === link.id }"
                                :title="link.label"
                                class="uk-header-mega-menu__link"
                                href="#"
                                @click.prevent="onNavigate(link)"
                            >
                                {{ link.label }}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </Teleport>
</template>
