<script lang="ts" setup>
/**
 * widget-title classic (pattern KTG / sample ccg-widget-1)
 * Portal cpg-000-* dùng widget-header-title ềEcomponent riêng
 */
defineOptions({name: 'NtsWidgetTitle'});

defineProps<{
    text: string;
}>();
</script>

<template>
    <div class="widget-title">
        <table style="width: 100%">
            <colgroup>
                <col width="auto"/>
            </colgroup>
            <thead>
            <tr>
                <th>
                    <div class="form-label">
                        <span class="text">{{ text }}</span>
                    </div>
                </th>
            </tr>
            </thead>
        </table>
    </div>
</template>
