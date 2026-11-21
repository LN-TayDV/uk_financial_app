'use strict';
/**
 * Mock unit tests — formula evaluate flow defaults & validation (mirrors TS logic, no API).
 * Run: node uk.vue/src/main/webapp/build/test/formula-eval-flow-defaults.test.cjs
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '../../../../../..');

// ── Inline mirror of formula-eval-flow-defaults.ts (keep in sync) ───
const PROB = '0.25,0.25,0.25,0.25';
const RET = '0.10,0.12,0.08,0.14';
const MKT = '0.08,0.10,0.06,0.12';
const NPV = '-100,30,40,50';
const TWO_FLOW_FALLBACK = {
    68: ['100,120', '80,90'],
    78: ['0.6,0.4', '0.10,0.12'],
    206: ['0.6,0.4', '1.2,0.8'],
    207: ['0.6,0.4', '0.10,0.12'],
};

function flowArrayLength(raw) {
    return parseFlowCsv(raw)?.length ?? 0;
}

function apiFlowDefaultsAligned(spec, fromApi) {
    const lengths = [];
    if (spec.requiresCashFlows && fromApi.cashFlows.trim()) {
        lengths.push(flowArrayLength(fromApi.cashFlows));
    }
    if (spec.requiresCashFlows2 && fromApi.cashFlows2.trim()) {
        lengths.push(flowArrayLength(fromApi.cashFlows2));
    }
    if (spec.requiresCashFlows3 && fromApi.cashFlows3.trim()) {
        lengths.push(flowArrayLength(fromApi.cashFlows3));
    }
    if (lengths.length === 0) return false;
    const first = lengths[0];
    return first > 0 && lengths.every((n) => n === first);
}

function resolveFlowDefaults(formulaNumber, spec) {
    const fallback = (() => {
        let cashFlows = '';
        let cashFlows2 = '';
        let cashFlows3 = '';
        if (spec.requiresCashFlows3) {
            cashFlows = PROB;
            cashFlows2 = RET;
            cashFlows3 = MKT;
        } else if (spec.requiresCashFlows2) {
            const pair = TWO_FLOW_FALLBACK[formulaNumber];
            cashFlows = pair?.[0] ?? PROB;
            cashFlows2 = pair?.[1] ?? RET;
            if (!pair && flowArrayLength(cashFlows) !== flowArrayLength(cashFlows2)) {
                cashFlows = '0.6,0.4';
                cashFlows2 = '0.10,0.12';
            }
        } else if (spec.requiresCashFlows) {
            cashFlows = NPV;
        }
        return {cashFlows, cashFlows2, cashFlows3};
    })();
    const fromApi = {
        cashFlows: spec.defaultCashFlows ?? '',
        cashFlows2: spec.defaultCashFlows2 ?? '',
        cashFlows3: spec.defaultCashFlows3 ?? '',
    };
    const hasApi = fromApi.cashFlows || fromApi.cashFlows2 || fromApi.cashFlows3;
    if (hasApi && apiFlowDefaultsAligned(spec, fromApi)) {
        return fromApi;
    }
    return fallback;
}

function parseFlowCsv(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    const parts = trimmed.split(',').map((s) => s.trim());
    if (parts.some((p) => p === '' || Number.isNaN(Number(p)))) return undefined;
    return parts.map(Number);
}

function validateEvaluateFlows(spec, raw) {
    const required = [];
    if (spec.requiresCashFlows) required.push('cashFlows');
    if (spec.requiresCashFlows2) required.push('cashFlows2');
    if (spec.requiresCashFlows3) required.push('cashFlows3');
    const parsed = {};
    for (const f of required) {
        const arr = parseFlowCsv(raw[f]);
        if (!arr?.length) return `Nhập ${f} — chuỗi số CSV.`;
        parsed[f] = arr;
    }
    if (required.length >= 2) {
        const len0 = parsed[required[0]].length;
        for (let i = 1; i < required.length; i++) {
            if (parsed[required[i]].length !== len0) {
                return 'Các chuỗi phải có cùng số phần tử.';
            }
        }
    }
    return null;
}

function formatRequestError(e) {
    if (e instanceof Error) return e.message;
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
        if (typeof e.message === 'string' && e.message) return e.message;
        const status = e.status != null ? String(e.status) : '';
        const statusText = typeof e.statusText === 'string' ? e.statusText : '';
        if (status || statusText) return status ? `HTTP ${status}: ${statusText}` : statusText;
    }
    return 'Lỗi không xác định khi gọi API công thức.';
}

// ── Test cases (catalog multi-flow) ─────────────────────────────────
const twoFlowSpec = (n) => ({
    formulaNumber: n,
    requiresCashFlows: true,
    requiresCashFlows2: true,
    requiresCashFlows3: false,
});

// TC-206-OK: Portfolio beta Σ Wi βi
const d206 = resolveFlowDefaults(206, twoFlowSpec(206));
assert.strictEqual(d206.cashFlows, '0.6,0.4');
assert.strictEqual(d206.cashFlows2, '1.2,0.8');
assert.strictEqual(validateEvaluateFlows(twoFlowSpec(206), {...d206, cashFlows3: ''}), null);

// TC-206-FAIL: NPV-style mismatch (user screenshot)
assert.ok(
    validateEvaluateFlows(twoFlowSpec(206), {
        cashFlows: '-100,30,40,50',
        cashFlows2: '0.08,0.12',
        cashFlows3: '',
    }),
);

// TC-76-OK: Covariance — 3 equal arrays
const d76 = resolveFlowDefaults(76, {
    formulaNumber: 76,
    requiresCashFlows: true,
    requiresCashFlows2: true,
    requiresCashFlows3: true,
});
assert.strictEqual(d76.cashFlows.split(',').length, d76.cashFlows3.split(',').length);

// TC-API-defaults preferred
const d206api = resolveFlowDefaults(206, {
    ...twoFlowSpec(206),
    defaultCashFlows: '0.6,0.4',
    defaultCashFlows2: '1.2,0.8',
});
assert.strictEqual(d206api.cashFlows2, '1.2,0.8');

// TC-207-FAIL-API: old FN build returned WEIGHTS_TWO + RETURNS (2 vs 4) — FE must reject
const d207bad = resolveFlowDefaults(207, {
    ...twoFlowSpec(207),
    defaultCashFlows: '0.6,0.4',
    defaultCashFlows2: '0.10,0.12,0.08,0.14',
});
assert.strictEqual(d207bad.cashFlows, '0.6,0.4');
assert.strictEqual(d207bad.cashFlows2, '0.10,0.12');
assert.strictEqual(validateEvaluateFlows(twoFlowSpec(207), {...d207bad, cashFlows3: ''}), null);

// TC-207-OK: Σ Wi E(Ri) = 0.108
const d207 = resolveFlowDefaults(207, twoFlowSpec(207));
assert.strictEqual(d207.cashFlows2.split(',').length, d207.cashFlows.split(',').length);

// TC-error-format: no [object Object]
assert.strictEqual(
    formatRequestError({status: 500, statusText: 'Internal Server Error'}),
    'HTTP 500: Internal Server Error',
);
assert.ok(!formatRequestError({status: 500}).includes('[object Object]'));

// TC-sync: TS source contains #206 fallback
const tsPath = path.join(
    repoRoot,
    'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/func/001/a/finance-formulas/utils/formula-eval-flow-defaults.ts',
);
const tsSrc = fs.readFileSync(tsPath, 'utf8');
assert.ok(tsSrc.includes('206:'), 'TS must define #206 TWO_FLOW_FALLBACK');
assert.ok(tsSrc.includes('formatRequestError') === false, 'formatRequestError lives in finance-formula-api.ts');

const apiPath = path.join(
    repoRoot,
    'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/func/001/a/finance-formulas/utils/finance-formula-api.ts',
);
assert.ok(fs.readFileSync(apiPath, 'utf8').includes('formatRequestError'));

console.log('formula-eval-flow-defaults: all ok (8 test groups)');
