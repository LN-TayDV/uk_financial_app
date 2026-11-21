<template>
    <nav aria-label="Breadcrumb" class="app-breadcrumb">
        <div class="breadcrumb__wrap">
            <template v-if="contextError" class="breadcrumb__error">
                <span class="breadcrumb__error-icon">⚠</span>
                <span class="breadcrumb__error-text">{{ contextError }}</span>
            </template>

            <ol class="breadcrumb__list">
                <li
                    v-for="(item, idx) in breadcrumb"
                    :key="item.screenId + '-' + idx"
                    :class="{ 'breadcrumb__item--current': idx === breadcrumb.length - 1 }"
                    class="breadcrumb__item"
                >
                    <RouterLink
                        v-if="idx < breadcrumb.length - 1"
                        :aria-current="idx === breadcrumb.length - 1 ? 'page' : false"
                        :to="item.path"
                        class="breadcrumb__link"
                    >{{ labelFor(item.screenId) }}
                    </RouterLink
                    >
                    <span v-else class="breadcrumb__current">{{ labelFor(item.screenId) }}</span>
                    <span v-if="idx < breadcrumb.length - 1" class="breadcrumb__separator">/</span>
                </li>
            </ol>
        </div>
    </nav>
</template>

<script lang="ts" setup>
import {useNavigationContext} from '@/composables/useNavigationContext'
import {screenLabel} from '@/navigation/screen-labels'
import {currentLang} from '@/composables/useLanguage'

const {breadcrumb, contextError} = useNavigationContext()

// Nhãn hiển thị theo ngôn ngữ hiện tại (mã màn hình chỉ là fallback).
function labelFor(screenId: string): string {
    return screenLabel(screenId, currentLang.value)
}
</script>

<style scoped>
.app-breadcrumb {
    padding: var(--space-sm) 0;
    font-size: var(--font-size-sm);
}

.breadcrumb__wrap {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    flex-wrap: wrap;
}

.breadcrumb__list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.breadcrumb__item {
    display: flex;
    align-items: center;
}

.breadcrumb__link {
    color: var(--text-muted);
    text-decoration: none;
    cursor: pointer;
}

.breadcrumb__link:hover {
    color: var(--primary);
    text-decoration: underline;
}

.breadcrumb__link[aria-current='page'] {
    color: var(--text);
    font-weight: 600;
}

.breadcrumb__current {
    color: var(--text);
    font-weight: 600;
}

.breadcrumb__separator {
    color: var(--text-muted);
    margin: 0 4px;
}

.breadcrumb__error {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    color: var(--error);
    font-size: var(--font-size-sm);
    margin-bottom: var(--space-xs);
}

.breadcrumb__error-icon {
    font-size: var(--font-size-md);
}
</style>
