<script lang="ts" setup>
/** sample/utilities/optionalutility/optional.xhtml — sessionStorage Optional */
import {onMounted, ref} from 'vue';
import {getLegacyRequestApi} from 'nts.uk.vue.web';

defineOptions({name: 'UtilOptionalCatalogPage'});

const key = ref('catalog.optional.demo');
const value = ref('hello');
const log = ref('—');

type LegacyOptional = {
    isPresent: () => boolean;
    get: () => string;
    map: <T>(f: (v: string) => T) => { orElse: (d: T) => T };
};

const getStorage = (): { getItem: (k: string) => LegacyOptional } | undefined => {
    getLegacyRequestApi();
    const w = globalThis as typeof globalThis & {
        nts?: { uk?: { sessionStorage?: { getItem: (k: string) => LegacyOptional } } }
    };
    return w.nts?.uk?.sessionStorage;
};

const save = (): void => {
    sessionStorage.setItem(key.value, value.value);
    log.value = `setItem: ${key.value}=${value.value}`;
};

const readOptional = (): void => {
    const opt = getStorage()?.getItem(key.value);
    if (!opt) {
        log.value = 'sessionStorage API not wired';
        return;
    }
    log.value = opt.isPresent()
        ? `Present → ${opt.get()}`
        : 'Empty (keynone)';
};

const readMapped = (): void => {
    const opt = getStorage()?.getItem(key.value);
    if (!opt) return;
    const upper = opt.map((v) => v.toUpperCase()).orElse('(default)');
    log.value = `map → ${upper}`;
};

const remove = (): void => {
    sessionStorage.removeItem(key.value);
    log.value = 'removeItem complete';
};

onMounted(() => readOptional());
</script>

<template>
    <div class="catalog-page-body">
        <h2>Tiện ích Optional</h2>
        <p class="hint">
            UK <code>nts.uk.util.optional</code> equivalent
            <code>nts.uk.sessionStorage.getItem(key)</code>
            <code>isPresent / map / orElse</code> return Optional with helpers.
        </p>

        <nts-text-editor v-model="key"/>
        <nts-text-editor v-model="value"/>
        <div class="demo-row">
            <button class="demo-btn" type="button" @click="save">setItem</button>
            <button class="demo-btn" type="button" @click="readOptional">getItem</button>
            <button class="demo-btn" type="button" @click="readMapped">map + orElse</button>
            <button class="demo-btn" type="button" @click="remove">removeItem</button>
        </div>
        <code>{{ log }}</code>
    </div>
</template>
