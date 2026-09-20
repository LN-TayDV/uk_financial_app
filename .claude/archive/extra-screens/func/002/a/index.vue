<script lang="ts" setup>
/**
 * FUNC002_A — Mô hình Kinh tế lượng (Econometric Model Workbench)
 * Vertical-tab analysis-desk pattern (matches cfo/002/a) — 4 model-family tabs + Results tab.
 */
const vm = getModel('FUNC002_A');

/**
 * Local plain-decimal formatter for statistical output (coefficients/t-stats/p-values).
 * `@common/screen`'s fmtNum(value, decimallength) is tuned for financial/currency display and
 * mis-renders when the value's own decimal-digit count matches `decimallength` exactly (e.g.
 * fmtNum(10.7299, 4) → "107.299,0000", a 10x-scaled artifact) — a pre-existing, unrelated shared
 * utility, out of scope to fix here (Architecture Contract point 11: no unrelated refactors).
 * Statistical figures need unambiguous, non-locale-grouped decimals, so format directly instead.
 */
function fmtStat(v: unknown, decimals = 4): string {
    if (v === null || v === undefined) return '—';
    const n = typeof v === 'number' ? v : Number(v);
    if (!Number.isFinite(n)) return '—';
    return n.toFixed(decimals);
}

function statusLabel(status: string): string {
    if (status === 'ENABLED') return 'Sẵn sàng chạy';
    if (status === 'CONDITIONALLY_ENABLED') return 'Chạy được (có điều kiện)';
    return 'Chỉ đăng ký — chưa bật';
}

function statusClass(status: string): string {
    if (status === 'ENABLED') return 'func002-a-badge--enabled';
    if (status === 'CONDITIONALLY_ENABLED') return 'func002-a-badge--conditional';
    return 'func002-a-badge--registry-only';
}

function severityClass(sev: string): string {
    if (sev === 'HARD_BLOCK') return 'func002-a-dim--block';
    if (sev === 'SOFT_WARN') return 'func002-a-dim--warn';
    return 'func002-a-dim--pass';
}

/* T-030 Phase 3.B: BE trả raw enum tiếng Anh cho run_id table + Quantification result — dịch tại
 * display site, giữ nguyên giá trị gốc, theo đúng convention STATUS_LABEL/BUCKET_LABEL đã dùng
 * ở apar/004/a, data/004/a, sys/105/a. */
const RUN_STATUS_LABEL: Record<string, string> = {
    COMPLETED: 'Hoàn tất',
    PENDING: 'Đang chờ',
    FAILED: 'Thất bại',
};

function runStatusLabel(status: string): string {
    return RUN_STATUS_LABEL[status] ?? status;
}

const RELIABILITY_LABEL: Record<string, string> = {
    Reliable: 'Đáng tin cậy',
    'Low-confidence': 'Độ tin cậy thấp',
    Unreliable: 'Không đáng tin cậy',
};

function reliabilityLabel(label: string): string {
    return RELIABILITY_LABEL[label] ?? label;
}
</script>

<template>
    <app-page-layout align="start" class="func002-a-page">
        <section aria-label="Giới thiệu" class="func002-a-criteria uk-app-criteria-strip">
            <p class="func002-a-intro">
                Sibling của <strong>func/001/a</strong> (Thư viện công thức). Model được chọn thủ công —
                hệ thống chỉ hiển thị trạng thái đăng ký (registry_status) và điều kiện dữ liệu (eligibility),
                không tự chọn hay ép chạy model khi dữ liệu không đáp ứng.
            </p>
        </section>

        <nts-tab-panel
            :data-source="vm.tabs"
            :model-value="vm.activeTab"
            direction="vertical"
            @update:model-value="(id: string) => vm.setTab(id as any)"
        >
            <!-- Hồi quy / Chuỗi thời gian — workspace ước lượng thật (OLS/NLS/ADF, Phase A) -->
            <div v-if="vm.activeTab === 'regression' || vm.activeTab === 'timeseries'" class="func002-a-tab">
                <p v-if="vm.registryLoading">Đang tải Model Registry…</p>
                <p v-else-if="vm.registryError" class="func002-a-error">{{ vm.registryError }}</p>

                <section aria-label="Model khả dụng trong nhóm" class="func002-a-model-list">
                    <div v-for="m in vm.modelsForActiveTab" :key="m.model_id" class="func002-a-model-row">
                        <label class="func002-a-model-pick">
                            <input v-model="vm.selectedModelId" :name="'model-' + vm.activeTab" :value="m.model_id"
                                   type="radio"/>
                            <span class="func002-a-model-name">{{ m.model_name_vi }} ({{ m.model_id }})</span>
                        </label>
                        <span :class="statusClass(m.registry_status)"
                              class="func002-a-badge">{{ statusLabel(m.registry_status) }}</span>
                        <p v-if="m.registry_status === 'REGISTRY_ONLY'" class="func002-a-reason">
                            {{ m.ineligibility_reason_vi }}</p>
                        <p v-else class="func002-a-purpose">{{ m.purpose_vi }}</p>
                    </div>
                </section>

                <section v-if="vm.selectedModel" aria-label="Cấu hình dữ liệu và ước lượng" class="func002-a-workspace">
                    <h3 class="func002-a-h3">Dữ liệu — {{ vm.selectedModel.model_name_vi }}</h3>

                    <div class="func002-a-form-row">
                        <nts-form-label text="Tên chuỗi phụ thuộc (Y)"/>
                        <nts-text-editor v-model="vm.dependentName"/>
                    </div>
                    <div class="func002-a-form-row">
                        <nts-form-label text="Giá trị chuỗi Y (cách nhau bằng dấu phẩy)"/>
                        <nts-multiline-editor v-model="vm.dependentValuesText" :rows="2"/>
                    </div>

                    <template v-if="vm.selectedModelId !== 'FE-M-007'">
                        <div class="func002-a-form-row">
                            <nts-form-label text="Tên chuỗi độc lập (X)"/>
                            <nts-text-editor v-model="vm.independentName"/>
                        </div>
                        <div class="func002-a-form-row">
                            <nts-form-label text="Giá trị chuỗi X (cách nhau bằng dấu phẩy)"/>
                            <nts-multiline-editor v-model="vm.independentValuesText" :rows="2"/>
                        </div>
                    </template>

                    <div v-if="vm.selectedModelId === 'FE-M-002'" class="func002-a-form-row">
                        <nts-form-label text="Dạng hàm phi tuyến"/>
                        <nts-combo-box
                            v-model="vm.nlsForm"
                            :options="[
                                {value: 'power', text: 'Lũy thừa (Y = a·X^b)'},
                                {value: 'exponential', text: 'Mũ (Y = a·e^(bX))'},
                                {value: 'logarithmic', text: 'Logarit (Y = a + b·ln X)'},
                            ]"
                            options-text="text"
                            options-value="value"
                        />
                    </div>
                    <div v-if="vm.selectedModelId === 'FE-M-007'" class="func002-a-form-row">
                        <nts-form-label text="Số trễ (để trống = tự động theo quy tắc Schwert)"/>
                        <nts-number-editor v-model="vm.adfLags" :decimallength="0" :max="10" :min="0"/>
                    </div>

                    <div class="func002-a-actions-row">
                        <nts-button :disabled="vm.eligibilityLoading" text="Kiểm tra điều kiện dữ liệu"
                                    @click="() => vm.checkEligibility()"/>
                        <nts-button
                            :disabled="vm.estimateLoading"
                            text="Chạy ước lượng"
                            variant="primary"
                            @click="() => vm.runEstimate()"
                        />
                    </div>

                    <p v-if="vm.eligibilityError" class="func002-a-error">{{ vm.eligibilityError }}</p>
                    <section v-if="vm.eligibility" aria-label="Kết quả kiểm tra điều kiện"
                             class="func002-a-eligibility">
                        <p>
                            <strong>{{ vm.eligibility.eligible ? 'Đủ điều kiện chạy' : 'Không đủ điều kiện' }}</strong>
                        </p>
                        <ul class="func002-a-dim-list">
                            <li v-for="d in vm.eligibility.dimensions" :key="d.dimension"
                                :class="severityClass(d.severity)">
                                <strong>{{ d.dimension }}</strong>: {{ d.reason_vi }}
                            </li>
                        </ul>
                    </section>

                    <p v-if="vm.estimateError" class="func002-a-error">{{ vm.estimateError }}</p>

                    <section v-if="vm.lastRun" aria-label="Kết quả ước lượng" class="func002-a-result">
                        <p :class="'func002-a-reliability--' + vm.lastRun.reliability_label"
                           class="func002-a-reliability">
                            Độ tin cậy: <strong>{{ vm.lastRun.reliability_label }}</strong>
                            <span v-if="vm.lastRun.reliability_label !== 'Reliable'"> — xem cảnh báo bên dưới, số liệu vẫn hiển thị đầy đủ, không bị ẩn.</span>
                        </p>
                        <p class="func002-a-run-meta">
                            run_id: {{ vm.lastRun.run_id }} · engine: {{
                                vm.lastRun.engine_id
                            }}@{{ vm.lastRun.engine_version }}
                            · registry: {{ vm.lastRun.model_registry_version }} · {{ vm.lastRun.estimation_method }}
                        </p>

                        <table class="func002-a-table">
                            <thead>
                            <tr>
                                <th>Hệ số</th>
                                <th>Ước lượng</th>
                                <th>Sai số chuẩn</th>
                                <th>t-stat</th>
                                <th>p-value</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="c in vm.lastRun.coefficients" :key="c.name">
                                <td>{{ c.name }}</td>
                                <td>{{ fmtStat(c.estimate, 4) }}</td>
                                <td>{{ c.standardError === null ? '—' : fmtStat(c.standardError, 4) }}</td>
                                <td>{{ c.tStat === null ? '—' : fmtStat(c.tStat, 3) }}</td>
                                <td>{{ c.pValue === null ? '—' : fmtStat(c.pValue, 4) }}</td>
                            </tr>
                            </tbody>
                        </table>

                        <details class="func002-a-diagnostics">
                            <summary>Chẩn đoán chi tiết (post-estimation diagnostics)</summary>
                            <pre class="func002-a-pre">{{
                                    JSON.stringify(vm.lastRun.diagnostic_results, null, 2)
                                }}</pre>
                        </details>

                        <p v-if="vm.lastRun.warnings.length" class="func002-a-warnings">
                            <strong>Cảnh báo:</strong>
                            <span v-for="(w, i) in vm.lastRun.warnings" :key="i" class="func002-a-warning-item">{{
                                    w
                                }}</span>
                        </p>
                    </section>
                </section>
            </div>

            <!-- Biến động / Đa biến — Phase A: registry-only, hiển thị lý do, không giả lập kết quả -->
            <div v-else-if="vm.activeTab === 'volatility' || vm.activeTab === 'multivariate'" class="func002-a-tab">
                <p class="func002-a-intro">
                    Nhóm model này chưa có Engine bật ở Phase A — hiển thị đầy đủ trong Model Registry để minh bạch
                    lộ trình, nhưng KHÔNG cho phép chạy giả lập.
                </p>
                <section aria-label="Model registry-only trong nhóm" class="func002-a-model-list">
                    <div v-for="m in vm.modelsForActiveTab" :key="m.model_id" class="func002-a-model-row">
                        <span class="func002-a-model-name">{{ m.model_name_vi }} ({{ m.model_id }})</span>
                        <span :class="statusClass(m.registry_status)"
                              class="func002-a-badge">{{ statusLabel(m.registry_status) }}</span>
                        <p class="func002-a-reason">{{ m.ineligibility_reason_vi || m.failure_conditions_vi }}</p>
                    </div>
                </section>
            </div>

            <!-- Kết quả & Định lượng — audit trail + Quantification composer (Model Run Output -> Formula Evaluate) -->
            <div v-else class="func002-a-tab">
                <h3 class="func002-a-h3">Bản ghi lượt chạy mô hình</h3>
                <p v-if="vm.runsLoading">Đang tải…</p>
                <p v-else-if="vm.runsError" class="func002-a-error">{{ vm.runsError }}</p>
                <table v-else class="func002-a-table">
                    <thead>
                    <tr>
                        <th>run_id</th>
                        <th>Mô hình</th>
                        <th>Thời gian</th>
                        <th>Độ tin cậy</th>
                        <th>Trạng thái</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="r in vm.runs" :key="r.run_id">
                        <td>{{ r.run_id }}</td>
                        <td>{{ r.model_id }}</td>
                        <td>{{ r.timestamp }}</td>
                        <td>{{ reliabilityLabel(r.reliability_label) }}</td>
                        <td>{{ runStatusLabel(r.status) }}</td>
                    </tr>
                    </tbody>
                </table>

                <h3 class="func002-a-h3">Định lượng — Đầu ra lượt chạy mô hình → Tính công thức</h3>
                <p class="func002-a-intro">
                    Không phải một engine mới — gọi lại đúng Formula Evaluate của func/001/a, chỉ thay 1 input
                    bằng kết quả một Model Run đã có (Architecture Contract điểm 1).
                </p>
                <div class="func002-a-form-row">
                    <nts-form-label text="Câu hỏi định lượng"/>
                    <nts-text-editor v-model="vm.quantifyQuestion"/>
                </div>
                <div class="func002-a-form-row">
                    <nts-form-label text="run_id nguồn"/>
                    <nts-text-editor v-model="vm.quantifyRunId"/>
                </div>
                <div class="func002-a-form-row">
                    <nts-form-label text="Trường output dùng làm input (vd: leverage, rSquared)"/>
                    <nts-text-editor v-model="vm.quantifyOutputField"/>
                </div>
                <div class="func002-a-form-row">
                    <nts-form-label text="Số công thức (func/001/a hoặc #511-519)"/>
                    <nts-number-editor v-model="vm.quantifyFormulaNumber" :decimallength="0" :max="519" :min="1"/>
                </div>
                <div class="func002-a-form-row">
                    <nts-form-label text="Tham số công thức nhận giá trị từ Model Run"/>
                    <nts-text-editor v-model="vm.quantifyTargetParamKey"/>
                </div>
                <div class="func002-a-form-row">
                    <nts-form-label text="Tham số bổ sung (key=value, phân cách bằng dấu phẩy)"/>
                    <nts-text-editor v-model="vm.quantifyExtraParamsText"/>
                </div>
                <nts-button :disabled="vm.quantifyLoading" text="Tạo lượt định lượng" variant="primary"
                            @click="() => vm.submitQuantify()"/>

                <p v-if="vm.quantifyError" class="func002-a-error">{{ vm.quantifyError }}</p>
                <section v-if="vm.quantifyResult" class="func002-a-result">
                    <p><strong>Kết quả:</strong> {{ fmtStat(vm.quantifyResult.result, 4) }} (độ tin cậy:
                        {{ reliabilityLabel(vm.quantifyResult.reliability_label) }})</p>
                    <pre class="func002-a-pre">{{ JSON.stringify(vm.quantifyResult.steps, null, 2) }}</pre>
                </section>
            </div>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./func002.a.style.scss"></style>
