/**
 * CBM pilot engine v4 — topo recompute over formula DAG.
 * Supports: refs, + - * /, SUM, ROUND, NPV(rate,range), IF short-circuit.
 */

export type PilotBundle = {
    schemaVersion?: string;
    annualPeriodLabels: string[];
    monthlyPeriodLabels?: string[];
    editableInputs: Array<{
        id: string;
        sheet: string;
        a1: string;
        name: string;
        value: number;
        unit?: string;
        group?: string;
        affects: string[];
        note?: string;
    }>;
    metrics: Array<{
        id: string;
        sheet: string;
        row: number;
        label: string;
        kind: string;
        series: Array<{
            periodLabel: string;
            a1: string;
            col: number;
            formula: string | null;
            cached: number | null;
        }>;
    }>;
    chartMetrics: Array<{
        id: string;
        sheet: string;
        label: string;
        series: Array<{
            periodLabel: string;
            a1: string;
            formula: string | null;
            cached: number | null;
        }>;
    }>;
    cells: Record<string, number>;
    formulas: Record<string, string>;
};

const REF_RE =
    /(?:(?:'([^']+)'|([A-Za-z0-9_& %.\-]+))!)?\$?([A-Z]{1,3})\$?(\d+)/gi;

function colIndex(letter: string): number {
    let n = 0;
    for (const ch of letter.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
    return n;
}

function colLetter(n: number): string {
    let s = '';
    let x = n;
    while (x > 0) {
        const r = (x - 1) % 26;
        s = String.fromCharCode(65 + r) + s;
        x = Math.floor((x - 1) / 26);
    }
    return s;
}

const RANGE_RE =
    /(?:(?:'([^']+)'|([A-Za-z0-9_& %.\-]+))!)?\$?([A-Z]{1,3})\$?(\d+)\s*:\s*\$?([A-Z]{1,3})\$?(\d+)/gi;

export function listDeps(formula: string, defaultSheet: string): string[] {
    const deps: string[] = [];
    const seen = new Set<string>();
    const body = formula.startsWith('=') ? formula.slice(1) : formula;

    // Expand A1:B2 ranges so SUM/NPV topo order includes interior cells
    RANGE_RE.lastIndex = 0;
    let rm: RegExpExecArray | null;
    while ((rm = RANGE_RE.exec(body))) {
        const sheet = rm[1] || rm[2] || defaultSheet;
        const c1 = colIndex(rm[3]);
        const r1 = Number(rm[4]);
        const c2 = colIndex(rm[5]);
        const r2 = Number(rm[6]);
        for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
            for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
                const key = `${sheet}!${colLetter(c)}${r}`;
                if (!seen.has(key)) {
                    seen.add(key);
                    deps.push(key);
                }
            }
        }
    }

    REF_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = REF_RE.exec(body))) {
        const sheet = m[1] || m[2] || defaultSheet;
        const key = `${sheet}!${m[3].toUpperCase()}${m[4]}`;
        if (!seen.has(key)) {
            seen.add(key);
            deps.push(key);
        }
    }
    return deps;
}

/** Excel ROUND — half away from zero (not banker's). */
function excelRound(value: number, digits: number): number {
    const d = Math.max(0, Math.min(10, Math.trunc(digits)));
    const f = 10 ** d;
    const x = value * f;
    const rounded = x >= 0 ? Math.floor(x + 0.5) : Math.ceil(x - 0.5);
    return rounded / f;
}

function parseA1Range(
    args: string,
    defaultSheet: string,
): { sheet: string; c1: number; r1: number; c2: number; r2: number } {
    const m = args.trim().match(/^(?:(?:'([^']+)'|([A-Za-z0-9_& %.\-]+))!)?([A-Z]+)(\d+):([A-Z]+)(\d+)$/i);
    if (!m) throw new Error(`range ${args}`);
    return {
        sheet: m[1] || m[2] || defaultSheet,
        c1: colIndex(m[3]),
        r1: Number(m[4]),
        c2: colIndex(m[5]),
        r2: Number(m[6]),
    };
}

function expandSum(args: string, defaultSheet: string, cells: Map<string, number>): number {
    const {sheet, c1, r1, c2, r2} = parseA1Range(args, defaultSheet);
    let sum = 0;
    for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
        for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
            const v = cells.get(`${sheet}!${colLetter(c)}${r}`);
            if (typeof v === 'number') sum += v;
        }
    }
    return sum;
}

/** Excel NPV — values are end-of-period 1..n (row-major then col-major along the range). */
function expandNpv(rate: number, args: string, defaultSheet: string, cells: Map<string, number>): number {
    const {sheet, c1, r1, c2, r2} = parseA1Range(args, defaultSheet);
    const vals: number[] = [];
    // Prefer horizontal series (same row, cols increasing) — NPV cash-flow rows
    if (r1 === r2) {
        for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
            const v = cells.get(`${sheet}!${colLetter(c)}${r1}`);
            vals.push(typeof v === 'number' ? v : 0);
        }
    } else if (c1 === c2) {
        for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
            const v = cells.get(`${sheet}!${colLetter(c1)}${r}`);
            vals.push(typeof v === 'number' ? v : 0);
        }
    } else {
        for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
            for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
                const v = cells.get(`${sheet}!${colLetter(c)}${r}`);
                vals.push(typeof v === 'number' ? v : 0);
            }
        }
    }
    let npv = 0;
    for (let i = 0; i < vals.length; i++) {
        npv += vals[i] / (1 + rate) ** (i + 1);
    }
    return npv;
}

/** Evaluate restricted Excel formula. */
export function evalFormula(
    formula: string,
    defaultSheet: string,
    cells: Map<string, number>,
): number | null {
    if (!formula.startsWith('=')) return null;
    let body = formula.slice(1).trim();

    // IF — short-circuit (avoid E21/E10 when E10=0)
    for (let guard = 0; guard < 8; guard++) {
        const next = body.replace(
            /IF\(([^,]+),([^,]+),([^)]+)\)/gi,
            (_full, cond: string, a: string, b: string) => {
                const cv = evalExpr(String(cond), defaultSheet, cells);
                if (cv == null) throw new Error('IF cond');
                if (cv) {
                    const av = evalExpr(String(a), defaultSheet, cells);
                    if (av == null) throw new Error('IF true');
                    return String(av);
                }
                const bv = evalExpr(String(b), defaultSheet, cells);
                if (bv == null) throw new Error('IF false');
                return String(bv);
            },
        );
        if (next === body) break;
        body = next;
    }

    for (let guard = 0; guard < 8; guard++) {
        const next = body.replace(/ROUND\(([^,]+),([^)]+)\)/gi, (_full, x: string, n: string) => {
            const xv = evalExpr(String(x), defaultSheet, cells);
            const nv = evalExpr(String(n), defaultSheet, cells);
            if (xv == null || nv == null) throw new Error('ROUND args');
            return String(excelRound(xv, nv));
        });
        if (next === body) break;
        body = next;
    }

    body = body.replace(/NPV\(([^,]+),([^)]+)\)/gi, (_full, rateExpr: string, rangeArgs: string) => {
        const rate = evalExpr(String(rateExpr), defaultSheet, cells);
        if (rate == null) throw new Error('NPV rate');
        return String(expandNpv(rate, String(rangeArgs), defaultSheet, cells));
    });

    body = body.replace(/SUM\(([^)]+)\)/gi, (_full, args: string) => {
        return String(expandSum(args, defaultSheet, cells));
    });

    return evalExpr(body, defaultSheet, cells);
}

function evalExpr(expr: string, defaultSheet: string, cells: Map<string, number>): number | null {
    let body = expr.trim();

    // Simple relational ops → 1/0 (pilot IF: P21>0)
    const simpleCmp = body.match(
        /^((?:'[^']+'|[A-Za-z0-9_& %.\-]+!)?\$?[A-Z]{1,3}\$?\d+)\s*(>=|<=|<>|<|>|=)\s*(-?\d+(?:\.\d+)?|(?:'[^']+'|[A-Za-z0-9_& %.\-]+!)?\$?[A-Z]{1,3}\$?\d+)$/i,
    );
    if (simpleCmp) {
        const left = evalExpr(simpleCmp[1], defaultSheet, cells);
        const right = evalExpr(simpleCmp[3], defaultSheet, cells);
        if (left == null || right == null) return null;
        switch (simpleCmp[2]) {
            case '>':
                return left > right ? 1 : 0;
            case '<':
                return left < right ? 1 : 0;
            case '>=':
                return left >= right ? 1 : 0;
            case '<=':
                return left <= right ? 1 : 0;
            case '=':
                return left === right ? 1 : 0;
            case '<>':
                return left !== right ? 1 : 0;
        }
    }

    if (/[A-Za-z]+\s*\(/.test(body)) return null;

    REF_RE.lastIndex = 0;
    body = body.replace(REF_RE, (_full, qSheet: string, bareSheet: string, col: string, row: string) => {
        const sheet = qSheet || bareSheet || defaultSheet;
        const key = `${sheet}!${col.toUpperCase()}${row}`;
        const v = cells.get(key);
        if (v == null || !Number.isFinite(v)) throw new Error(`missing ${key}`);
        return String(v);
    });

    if (!/^[-+*/().\d\s]+$/.test(body)) return null;
    try {
        const n = Function(`"use strict"; return (${body});`)() as number;
        return typeof n === 'number' && Number.isFinite(n) ? n : null;
    } catch {
        return null;
    }
}

function sheetOfKey(key: string): string {
    const i = key.lastIndexOf('!');
    return i >= 0 ? key.slice(0, i) : '';
}

export class CbmPilotEngine {
    readonly bundle: PilotBundle;
    private cells = new Map<string, number>();
    private formulas: Record<string, string>;
    private order: string[] = [];

    constructor(bundle: PilotBundle) {
        this.bundle = bundle;
        this.formulas = {...bundle.formulas};
        for (const [k, v] of Object.entries(bundle.cells)) {
            this.cells.set(k, v);
        }
        // Editable assumptions are constants (Excel upstream may be outside the pilot DAG).
        for (const inp of bundle.editableInputs) {
            const key = `${inp.sheet}!${inp.a1}`;
            this.cells.set(key, inp.value);
            delete this.formulas[key];
        }
        this.order = this.buildTopoOrder();
        this.recomputeAll();
    }

    getInputValue(inputId: string): number {
        const inp = this.bundle.editableInputs.find((i) => i.id === inputId);
        if (!inp) return NaN;
        return this.cells.get(`${inp.sheet}!${inp.a1}`) ?? inp.value;
    }

    setInput(inputId: string, value: number): void {
        this.setInputs({[inputId]: value});
    }

    setInputs(values: Record<string, number>): void {
        for (const [inputId, value] of Object.entries(values)) {
            const inp = this.bundle.editableInputs.find((i) => i.id === inputId);
            if (!inp || !Number.isFinite(value)) continue;
            const key = `${inp.sheet}!${inp.a1}`;
            this.cells.set(key, value);
            delete this.formulas[key];
        }
        this.order = this.buildTopoOrder();
        this.recomputeAll();
    }

    resetInputs(): void {
        const values: Record<string, number> = {};
        for (const inp of this.bundle.editableInputs) {
            values[inp.id] = inp.value;
        }
        this.setInputs(values);
    }

    /** Evaluate every formula cell in topo order. */
    recomputeAll(): { updated: number; errors: string[] } {
        let updated = 0;
        const errors: string[] = [];
        for (const key of this.order) {
            const f = this.formulas[key];
            if (!f) continue;
            try {
                const v = evalFormula(f, sheetOfKey(key), this.cells);
                if (v != null && Number.isFinite(v)) {
                    this.cells.set(key, v);
                    updated++;
                }
            } catch (e) {
                errors.push(`${key}: ${(e as Error).message}`);
            }
        }
        return {updated, errors};
    }

    metricSeries(metricId: string): number[] {
        const m = this.bundle.metrics.find((x) => x.id === metricId);
        if (!m) return [];
        return m.series.map((p) => {
            const key = `${m.sheet}!${p.a1}`;
            return this.cells.get(key) ?? p.cached ?? NaN;
        });
    }

    metricsByKind(kind: string) {
        return this.bundle.metrics.filter((m) => m.kind === kind);
    }

    chartSeries(chartId: string): { labels: string[]; values: number[] } {
        const m = this.bundle.chartMetrics.find((x) => x.id === chartId);
        if (!m) return {labels: [], values: []};
        return {
            labels: m.series.map((p) => p.periodLabel),
            values: m.series.map((p) => this.cells.get(`${m.sheet}!${p.a1}`) ?? p.cached ?? NaN),
        };
    }

    /** Parity helpers after recompute */
    parityReport(): {
        ok: boolean;
        checked: number;
        maxAbsErr: number;
        samples: Array<{ key: string; excel: number; live: number; err: number }>;
    } {
        const samples: Array<{ key: string; excel: number; live: number; err: number }> = [];
        let maxAbsErr = 0;
        const check = (key: string) => {
            const excel = this.bundle.cells[key];
            const live = this.cells.get(key);
            if (excel == null || live == null) return;
            const err = Math.abs(excel - live);
            maxAbsErr = Math.max(maxAbsErr, err);
            samples.push({key, excel, live, err});
        };
        // baseline after reset should match; after setInput YR1/M12 will diverge by design
        check('REV-REVCALC_CWS!P10');
        check('FIN-P&L_CWS!E10');
        check('FIN-CASHFLOW_CWS!D5');
        check('FIN-CASHFLOW_CWS!D28');
        // Ratio parity (EXCEL_TO_UK_MIGRATION_PLAN.md §F P1-2) — cbm/001/a's `ratioRows` (kind
        // 'annual-ratio') independently replays 4 of the 7 FIN-STMT-ANALYSIS_DB ratio cells that
        // cbm/005/a also shows (routed through func/001/a's canonical Formula Evaluate, P0-1). This
        // catches divergence if the engine's SUM/ROUND replay of these formulas is ever wrong,
        // without coupling the two screens live. The other 3 ratios (AR/Inventory/AP turnover,
        // rows 9/10/11) aren't in cbm/001/a's bundle at all — only cbm/005/a shows those, so there's
        // no second source to diverge from and no check is needed for them.
        check('FIN-STMT-ANALYSIS_DB!D5');
        check('FIN-STMT-ANALYSIS_DB!D6');
        check('FIN-STMT-ANALYSIS_DB!D14');
        check('FIN-STMT-ANALYSIS_DB!D15');
        const checked = samples.length;
        const p10 = this.cells.get('REV-REVCALC_CWS!P10');
        const p21 = this.cells.get('REV-REVCALC_CWS!P21');
        const p22 = this.cells.get('REV-REVCALC_CWS!P22');
        const d25 = this.cells.get('FIN-CASHFLOW_CWS!D25');
        const d27 = this.cells.get('FIN-CASHFLOW_CWS!D27');
        const d28 = this.cells.get('FIN-CASHFLOW_CWS!D28');
        let structOk = true;
        if (p10 && p21 != null && p22 != null && p10 !== 0) {
            structOk = Math.abs(p21 / p10 - p22) < 1e-6;
            maxAbsErr = Math.max(maxAbsErr, Math.abs(p21 / p10 - p22));
        }
        if (d25 != null && d27 != null && d28 != null) {
            const err = Math.abs(d27 + d25 - d28);
            structOk = structOk && err < 1e-4;
            maxAbsErr = Math.max(maxAbsErr, err);
        }
        return {ok: structOk, checked, maxAbsErr, samples};
    }

    private buildTopoOrder(): string[] {
        const keys = Object.keys(this.formulas);
        const deps = new Map<string, string[]>();
        const indeg = new Map<string, number>();
        for (const k of keys) {
            const sheet = sheetOfKey(k);
            const d = listDeps(this.formulas[k], sheet).filter((x) => x in this.formulas);
            deps.set(k, d);
            indeg.set(k, 0);
        }
        for (const k of keys) {
            for (const d of deps.get(k) ?? []) {
                indeg.set(k, (indeg.get(k) ?? 0) + 1);
            }
        }
        // Kahn: start with formulas whose formula-deps are satisfied (indeg 0 among formula nodes)
        // Recompute indeg: count only deps that are also formula keys
        for (const k of keys) indeg.set(k, (deps.get(k) ?? []).length);

        const q = keys.filter((k) => (indeg.get(k) ?? 0) === 0);
        const order: string[] = [];
        const dependents = new Map<string, string[]>();
        for (const k of keys) {
            for (const d of deps.get(k) ?? []) {
                if (!dependents.has(d)) dependents.set(d, []);
                dependents.get(d)!.push(k);
            }
        }
        while (q.length) {
            const n = q.shift()!;
            order.push(n);
            for (const m of dependents.get(n) ?? []) {
                indeg.set(m, (indeg.get(m) ?? 1) - 1);
                if ((indeg.get(m) ?? 0) === 0) q.push(m);
            }
        }
        // append any leftover (cycles) in key order
        for (const k of keys) {
            if (!order.includes(k)) order.push(k);
        }
        return order;
    }
}
