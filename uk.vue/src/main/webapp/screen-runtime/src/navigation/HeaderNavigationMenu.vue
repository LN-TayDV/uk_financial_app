<script setup lang="ts">
/**
 * Header mega menu — load navigation/tree API (cache dùng chung qua useNavigationTree).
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
