import {readFileSync, writeFileSync} from 'node:fs'
const P = 'src/components/tsx/MetricDetailWorkspace.vue'
let s = readFileSync(P, 'utf8')

// ── 1) Insert Method tab section between overview and history ──
const anchor2 = `                    </template>

                    <!-- ══ Tab: Lịch sử ══ -->
                    <template v-else-if="activeTab === 'history'">`
const methodSection = `                    </template>

                    <!-- ══ Tab: Phương pháp (nghiệp vụ) ══ -->
                    <template v-else-if="activeTab === 'method'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_QUESTION') }}</h3>
                            <p class="tsxmd-question">
                                {{ conceptQuestion || t('TSXMD_NO_CONCEPT') }}
                            </p>
                            <p v-if="conceptReading" class="tsxmd-hint">{{ conceptReading }}</p>
                        </section>

                        <section v-if="conceptComponents.length" class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_COMPONENTS') }}</h3>
                            <dl class="tsxmd-deflist">
                                <div v-for="c in conceptComponents" :key="c.code" class="tsxmd-deflist__row">
                                    <dt>{{ c.label }}</dt>
                                    <dd>{{ c.roleLabel }}</dd>
                                </div>
                            </dl>
                        </section>

                        <section v-if="methodCard" class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_METHOD_CARD') }}</h3>
                            <div class="tsxmd-method-card">
                                <div class="tsxmd-method-card__head">
                                    <span class="tsxmd-badge" :class="methodKindClass(methodCard.kind)">
                                        {{ methodKindLabel(methodCard.kind)[lang] }}
                                    </span>
                                    <span class="tsxmd-badge" :class="verificationClass(methodCard.verification)">
                                        {{ verificationLabel(methodCard.verification)[lang] }}
                                    </span>
                                </div>
                                <p class="tsxmd-method-card__name">{{ methodCard.name[lang] }}</p>
                                <p v-if="methodCard.scope" class="tsxmd-hint">{{ methodCard.scope }}</p>
                                <p v-if="methodCard.limitations" class="tsxmd-hint tsxmd-hint--warn">
                                    {{ methodCard.limitations }}
                                </p>
                                <p v-if="methodCard.reference" class="tsxmd-hint tsxmd-hint--ref">
                                    {{ t('TSXMD_COL_REFERENCE') }}: {{ methodCard.reference }}
                                </p>
                            </div>
                        </section>

                        <section v-if="methodAssumptions.length" class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_ASSUMPTIONS') }}</h3>
                            <p class="tsxmd-hint">{{ t('TSXMD_ASSUMPTION_NOTE') }}</p>
                            <ul class="tsxmd-list">
                                <li v-for="(a, i) in methodAssumptions" :key="i" class="tsxmd-hint">{{ a[lang] }}</li>
                            </ul>
                        </section>

                        <section v-if="methodExpression" class="tsxmd-card tsxmd-card--muted">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_FORMULA_EXPERT') }}</h3>
                            <p class="tsxmd-hint">
                                {{ t('TSXMD_COL_METHOD_VERSION') }}: {{ methodVersionLabel }}
                            </p>
                            <pre class="tsxmd-expression">{{ methodExpression }}</pre>
                        </section>
                    </template>

                    <!-- ══ Tab: Lịch sử ══ -->
                    <template v-else-if="activeTab === 'history'">`
if (!s.includes(anchor2)) throw new Error('method anchor not found')
s = s.replace(anchor2, methodSection)

// ── 2) Remove formula tab section ──
const formulaStart = `                    <!-- ══ Tab: Công thức ══ -->
                    <template v-else-if="activeTab === 'formula'">`
const sourceStart = `                    <!-- ══ Tab: Dữ liệu nguồn ══ -->`
const startIdx = s.indexOf(formulaStart)
const endIdx = s.indexOf(sourceStart)
if (startIdx === -1 || endIdx === -1) throw new Error('formula section not found')
s = s.slice(0, startIdx) + s.slice(endIdx)

// ── 3) Add script-side computeds ──
const anchorScript = `/** Số kỳ **có giá trị** — quyết định có vẽ được xu hướng hay không. */`
const scriptInsert = `/** Cách đọc kết quả — diễn giải nghiệp vụ của chỉ tiêu. */
const conceptReading = computed<string>(() => concept.value?.reading[lang.value] ?? '')

/** Thành phần cấu thành (nhãn nghiệp vụ + vai trò đã dịch). */
const conceptComponents = computed(() =>
    (concept.value?.components ?? []).map(c => ({
        code: c.code,
        label: c.label[lang.value],
        roleLabel: roleLabel(c.role),
    })),
)

/** Giả định chưa xác minh đi kèm thẻ phương pháp. */
const methodAssumptions = computed(() => methodCard.value?.assumptions ?? [])

/** Biểu thức tính toán — chỉ hiện ở khu vực chuyên môn. */
const methodExpression = computed<string | null>(
    () => methodCard.value?.expression ?? props.detail?.model?.formula ?? null,
)

/** Phiên bản phương pháp — mã mô hình của Domain. */
const methodVersionLabel = computed<string>(() => methodCard.value?.methodId ?? '—')

/** Số kỳ **có giá trị** — quyết định có vẽ được xu hướng hay không. */`
if (!s.includes(anchorScript)) throw new Error('script anchor not found')
s = s.replace(anchorScript, scriptInsert)

// ── 4) Fix imports: add verificationLabel already imported? check ──
writeFileSync(P, s, 'utf8')
console.log('OK — Method tab inserted, formula tab removed, computeds added')
