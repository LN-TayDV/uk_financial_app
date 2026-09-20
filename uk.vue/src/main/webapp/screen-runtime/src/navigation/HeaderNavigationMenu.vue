<script setup lang="ts">
/**
 * Header mega menu â€” load navigation/tree API (cache dÃ¹ng chung qua useNavigationTree).
 */
import {onMounted} from 'vue';
import {navigateProgramLink} from '../url/routing-navigate';
import {useNavigationTree} from '../navigation/use-navigation-tree';

defineOptions({name: 'HeaderNavigationMenu'});

const {tree, activeMasterId, loadError, ensureLoaded} = useNavigationTree();

onMounted(() => {
    void ensureLoaded();
});
</script>

<template>
  <ui-header-mega-menu
      v-if="tree && tree.masters.length"
      :tree="tree"
      :active-master-id="activeMasterId"
      @update:active-master-id="(id) => (activeMasterId = id)"
      @navigate="navigateProgramLink"
  />
</template>
