import {readFileSync, writeFileSync} from 'node:fs'
const P = 'src/views/tsx/001/a/index.vue'
let s = readFileSync(P, 'utf8')

const old = `<!-- Explain Card Modal -->
            <div v-if="explainOpen" class="explain-modal" role="dialog" aria-modal="true" aria-labelledby="explain-title">
                <div class="explain-card">
                    <header class="explain-header">
                        <h3 id="explain-title">{{ t('TSX001A_SECTION_EXPLAIN') }}</h3>
                        <button class="explain-close" @click="closeExplain" aria-label="Close">✕</button>
                    </header>
                    <div v-if="explainLoading" class="explain-loading">{{ t('TSX001A_EXPLAIN_LOADING') }}</div>
                    <div v-else-if="explainError" class="explain-error">{{ explainError }}</div>
                    <div v-else-if="explainCard">
                        <dl class="explain-defs">
                            <div><dt>{{ t('TSX001A_EXPLAIN_FORMULA') }}</dt><dd class="explain-formula">{{ explainCard.formula }}</dd></div>
                            <div><dt>{{ t('TSX001A_EXPLAIN_INPUTS') }}</dt><dd class="explain-inputs">{{ explainCard.inputs?.join(', ') || t('TSX001A_NO_EXPLAIN') }}</dd></div>
                            <div><dt>{{ t('TSX001A_EXPLAIN_NOTE') }}</dt><dd class="explain-note">{{ explainCard.note }}</dd></div>
                        </dl>
                    </div>
                    <div v-else class="explain-stub">{{ t('TSX001A_EXPLAIN_STUB') }}</div>
                </div>
            </div>`

const fresh = `<!-- Explain Card Modal — overlay + Z-DLG-BODY (đóng khi click ngoài, bám đúng ModalHost) -->
            <div v-if="explainOpen" class="explain-modal" role="dialog" aria-modal="true" @click.self="closeExplain">
                <div class="explain-card" @click.stop>
                    <header class="explain-header">
                        <h3 id="explain-title">{{ t('TSX001A_SECTION_EXPLAIN') }} <span class="evidence-badge evidence--unverified">UNVERIFIED</span></h3>
                        <button class="explain-close" @click="closeExplain" :aria-label="t('TSX001A_EXPLAIN_CLOSE')">✕</button>
                    </header>
                    <div v-if="explainLoading" class="explain-loading">{{ t('TSX001A_EXPLAIN_LOADING') }}</div>
                    <div v-else-if="explainError" class="explain-error" role="alert">{{ explainError }}</div>
                    <div v-else-if="explainCard" class="explain-body">
                        <p class="explain__decision">{{ explainCard.decisionLine }}</p>
                        <p class="explain__formula">
                            <span class="explain__label">{{ t('TSX001A_EXPLAIN_FORMULA') }}</span>
                            {{ explainCard.formula }}
                        </p>
                        <h4 class="explain__label">{{ t('TSX001A_EXPLAIN_INPUTS') }}</h4>
                        <dl class="explain-defs">
                            <div v-for="(input, idx) in explainCard.inputs" :key="idx" class="explain-defs__row">
                                <dt>{{ input.label }}</dt>
                                <dd>{{ input.value }}</dd>
                            </div>
                        </dl>
                        <p class="explain__note">
                            <span class="explain__label">{{ t('TSX001A_EXPLAIN_NOTE') }}</span>
                            {{ explainCard.note }}
                        </p>
                        <p><span class="badge badge--warn">{{ t('TSX001A_EXPLAIN_STUB') }}</span></p>
                        <button class="btn btn--ghost" type="button" @click="closeExplain">{{ t('TSX001A_EXPLAIN_CLOSE') }}</button>
                    </div>
                    <div v-else class="explain-stub">{{ t('TSX001A_EXPLAIN_STUB') }}</div>
                </div>
            </div>`

if (!s.includes(old)) {
    console.log('ANCHOR NOT FOUND — checking current content…')
    process.exit(1)
}
s = s.replace(old, fresh)
writeFileSync(P, s, 'utf8')
console.log('OK — explain modal patched')
