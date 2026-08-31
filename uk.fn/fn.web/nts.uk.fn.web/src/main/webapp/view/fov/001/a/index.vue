<script setup lang="ts">
const vm = getModel('FOV001_A');
</script>

<template>
    <app-dashboard-layout :columns="3" :gap="16">
        <template #header>
            <div class="fov001-a-toolbar uk-app-criteria-strip">
                <div class="fov001-a-toolbar__field">
                    <nts-form-label text="Doanh nghiệp"/>
                    <nts-combo-box
                        v-model="vm.company"
                        :options="[{value: 'DN001', text: 'Công ty TNHH Mẫu 001'}]"
                        options-text="text"
                        options-value="value"
                    />
                </div>
                <div class="fov001-a-toolbar__field">
                    <nts-form-label text="Kỳ báo cáo"/>
                    <nts-date-picker v-model="vm.period" type="yearmonth"/>
                </div>
            </div>
        </template>

        <app-dashboard-tile title="5 đèn tín hiệu" :span="3">
            <app-metric-strip-layout :columns="5">
                <template #metrics>
                    <app-metric-card
                        v-for="s in vm.signals"
                        :key="s.id"
                        :label="s.label"
                        :value="s.value"
                        :delta="s.delta"
                        :tone="s.tone"
                    />
                </template>
            </app-metric-strip-layout>
        </app-dashboard-tile>

        <app-dashboard-tile title="Trung tâm thông báo" :span="3">
            <ul class="fov001-a-notifications">
                <li
                    v-for="n in vm.notifications"
                    :key="n.id"
                    :class="`fov001-a-notifications__item is-${n.level}`"
                >
                    {{ n.message }}
                </li>
            </ul>
        </app-dashboard-tile>
    </app-dashboard-layout>
</template>

<style src="./fov001.a.style.css"></style>
