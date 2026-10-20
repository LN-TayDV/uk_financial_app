<template>
  <div class="dat007">
    <h2>Country ERP (Damodaran)</h2>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else>
      <p>Countries: {{ records.length }} | Mature market ERP: {{ (mature * 100).toFixed(2) }}%</p>
      <p>Source: fcffginzu.xlsx / Country ERP | As of Jan 1, 2026</p>
      <input v-model="q" placeholder="Search country" />
      <table>
        <thead><tr><th>Country</th><th>Rating</th><th>Adj. Spread</th><th>ERP</th><th>Country RP</th><th>Tax</th></tr></thead>
        <tbody>
          <tr v-for="r in filtered" :key="r.country">
            <td>{{ r.country }}</td>
            <td>{{ r.moodys_rating }}</td>
            <td>{{ pct(r.adj_default_spread) }}</td>
            <td>{{ pct(r.equity_risk_premium) }}</td>
            <td>{{ pct(r.country_risk_premium) }}</td>
            <td>{{ pct(r.corporate_tax_rate) }}</td>
          </tr>
        </tbody>
      </table>
      <div v-if="filtered.length === 0">No records</div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
const records = ref<any[]>([])
const mature = ref(0)
const loading = ref(true)
const error = ref('')
const q = ref('')
onMounted(async () => {
  try {
    const res = await fetch('/data/damodaran_country_erp.json')
    if (!res.ok) throw new Error('fetch failed')
    const data = await res.json()
    records.value = data.records || []
    mature.value = data.mature_market_erp || 0
  } catch (e: any) {
    error.value = e?.message || 'error'
  } finally {
    loading.value = false
  }
})
const filtered = computed(() => records.value.filter(r => r.country.toLowerCase().includes(q.value.toLowerCase())))
const pct = (v: number | null) => v == null ? 'N/A' : (v * 100).toFixed(2) + '%'
</script>
