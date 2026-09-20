<script lang="ts" setup>
/** sample/utilities/setdatainasynctask — nts.uk.request.asyncTask */
import {ref} from 'vue';
import {getLegacyRequestApi} from 'nts.uk.vue.web';

defineOptions({name: 'UtilAsyncCatalogPage'});

const taskId = ref('demo-task-id');
const log = ref('—');
const loading = ref(false);

const pollTask = async (): Promise<void> => {
    loading.value = true;
    log.value = 'polling...';
    try {
        const api = getLegacyRequestApi();
        const res = await api.asyncTask.getInfo(taskId.value);
        log.value = `getInfo OK: ${JSON.stringify(res)}`;
    } catch (e) {
        log.value = `getInfo (demo — API not connected): ${String(e)}`;
    } finally {
        loading.value = false;
    }
};
</script>

<template>
    <div class="catalog-page-body">
        <h2>Tác vụ bất đồng bộ</h2>
        <p class="hint">
            Long-running server async task ID is issued,
            then poll progress with <code>nts.uk.request.asyncTask.getInfo(taskId)</code>.
            Vue calls the same API via <code>getLegacyRequestApi()</code>.
        </p>

        <nts-form-label text="taskId"/>
        <nts-text-editor v-model="taskId"/>

        <button :disabled="loading" class="demo-btn" type="button" @click="pollTask">
            asyncTask.getInfo
        </button>
        <code>{{ log }}</code>
    </div>
</template>
