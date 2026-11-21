/**
 * CFN Financial Model kernel (domain CFN — Financial Modeling, WP6).
 *
 * SoT: `.claude/screens/CFN/<id>/a/SPEC.md` + `domain/design.md` (see
 * `.claude/screens/SCREEN_MASTER/audit/DECISIONS_AND_LIMITATIONS.md` §1 — M-13
 * ruling: SPEC + design.md is the SoT; service/prototype re-derive to it).
 *
 * Design rules enforced here:
 *  1. **No output without input + formula.** Every calculation is declared as a
 *     `CalculationSpec` carrying Formula / Inputs / Dependencies / Unit / Period
 *     / Output / Validation / Provenance. `evaluateCalculation` returns a null
 *     value unless every required input is present and valid — so a screen can
 *     never render a number that has no defined input+formula.
 *  2. **No invented numbers.** Data values come from the caller (BCTC/period
 *     data or user assumptions). This module never fabricates a figure.
 *     Provenance is either a book `evidence_id` (DIRECTLY_VERIFIED) or an
 *     explicit `DERIVED` / `FINANCIAL_REFERENCE` marker meaning "standard
 *     formula, no book record in the Finora KB — do not trace".
 *  3. **Formula-config is owned by FRM** (D-04). CFN *references* formula ids;
 *     it never owns the catalog. `formulaId` fields are references into the FRM
 *     formula catalog, not CFN-owned definitions.
 *  4. **Domain ownership:** CFN owns model / assumption / calculation only. It
 *     does not build datasets (DAT), render statements (TSX), or draw
 *     analytical conclusions (ANL). A `conclusion` here is the rule-bound
 *     verdict the SPEC defines for its own screen, not an analysis narrative.
 */

/* ------------------------------------------------------------------ *
 * Provenance
 * ------------------------------------------------------------------ */

export type ProvenanceKind =
    /** Verbatim from a book in the Finora evidence registry (DIRECTLY_VERIFIED). */
    | 'EVIDENCE'
    /** Standard textbook formula; no dedicated book record — do not trace. */
    | 'DERIVED'
    /** Structural/accounting reference rather than a formula source. */
    | 'FINANCIAL_REFERENCE'
    /** Mock / placeholder data — value is not real. */
    | 'MOCK'

export interface Provenance {
    kind: ProvenanceKind
    /** evidence-registry id, e.g. 'BR-02-benninga5-IRR-001'. Empty when kind !== 'EVIDENCE'. */
    evidenceId?: string
    /** Human-readable trace shown in the UI (? Explain) and the SPEC. */
    source: string
    /** Optional page/chapter reference inside the cited book. */
    locator?: string
}

export const evidence = (evidenceId: string, source: string, locator?: string): Provenance => ({
    kind: 'EVIDENCE',
    evidenceId,
    source,
    locator
})

export const derived = (source: string): Provenance => ({ kind: 'DERIVED', source })

export const financialReference = (source: string): Provenance => ({
    kind: 'FINANCIAL_REFERENCE',
    source
})

export const mock = (source: string): Provenance => ({ kind: 'MOCK', source })

/* ------------------------------------------------------------------ *
 * Units / periods
 * ------------------------------------------------------------------ */

export type Unit =
    | 'VND'
    | '%'
    | 'ratio'
    | 'years'
    | 'times'
    | 'score'
    | 'dimensionless'

export type PeriodType =
    | 'POINT_IN_TIME'
    | 'PERIOD'
    | 'ANNUAL'
    | 'QUARTERLY'
    | 'MONTHLY'
    | 'SERIES'

/* ------------------------------------------------------------------ *
 * Calculation declaration (8 attributes)
 * ------------------------------------------------------------------ */

export interface InputSpec {
    key: string
    label: string
    unit: Unit
    /** Where the value comes from (BCTC field, user input, or another calculation). */
    source: string
    required: boolean
    /** Inclusive numeric domain bounds, when the input has one. */
    min?: number
    max?: number
    /** Value must be an integer (e.g. project life in years). */
    integer?: boolean
}

export interface Dependency {
    /** Calculation id this one depends on. */
    calculationId: string
    usage: string
}

export interface ValidationRule {
    id: string
    /** VN message shown when the rule fails. */
    message: string
    /** Returns true when the rule holds. */
    check: (inputs: ResolvedInputs) => boolean
}

export type ResolvedInputs = Record<string, number>

/**
 * A calculation with full provenance — the unit of "model" in CFN: a named,
 * versioned formula over declared inputs with a declared result.
 */
export interface CalculationSpec<T = number> {
    id: string
    label: string
    /** Screen that owns this calculation. */
    screen: string
    formula: string
    /** Reference into the FRM formula catalog (D-04: FRM owns formula-config). */
    formulaId?: string
    inputs: InputSpec[]
    dependencies: Dependency[]
    unit: Unit
    period: PeriodType
    /** How the output is presented (UI + explain panel). */
    output: string
    validation: ValidationRule[]
    provenance: Provenance
    /** Pure function of the resolved inputs. */
    compute: (inputs: ResolvedInputs) => T
}

/* ------------------------------------------------------------------ *
 * Evaluation result
 * ------------------------------------------------------------------ */

export type CalculationStatus =
    | 'OK'
    /** Required input missing → no output may be rendered. */
    | 'UNRESOLVED_MISSING_INPUT'
    /** Input present but outside its declared domain → no output may be rendered. */
    | 'INVALID_INPUT'
    /** Formula could not produce a meaningful value (e.g. IRR did not converge). */
    | 'NO_RESULT'

export interface CalculationResult<T = number> {
    calculationId: string
    status: CalculationStatus
    /** Present only when status === 'OK'. */
    value: T | null
    unit: Unit
    period: PeriodType
    formula: string
    /** Resolved inputs actually used (lineage / explain panel). */
    inputs: ResolvedInputs
    dependencies: string[]
    provenance: Provenance
    /** VN messages for the rules that failed. */
    errors: string[]
}

const fail = <T,>(
    spec: CalculationSpec<T>,
    status: CalculationStatus,
    resolved: ResolvedInputs,
    errors: string[]
): CalculationResult<T> => ({
    calculationId: spec.id,
    status,
    value: null,
    unit: spec.unit,
    period: spec.period,
    formula: spec.formula,
    inputs: resolved,
    dependencies: spec.dependencies.map(d => d.calculationId),
    provenance: spec.provenance,
    errors
})

/**
 * Evaluate a calculation. Returns a value **only** when every required input is
 * present and valid; otherwise `value: null` so callers cannot accidentally
 * render a number that has no defined input + formula.
 */
export function evaluateCalculation<T = number>(
    spec: CalculationSpec<T>,
    raw: Record<string, number | null | undefined>
): CalculationResult<T> {
    const resolved: ResolvedInputs = {}

    for (const input of spec.inputs) {
        const value = raw[input.key]
        const present = value !== null && value !== undefined && !Number.isNaN(value)
        if (!present) {
            if (input.required) {
                return fail(spec, 'UNRESOLVED_MISSING_INPUT', resolved, [`${input.label}: thiếu giá trị đầu vào`])
            }
            continue
        }
        if (input.min !== undefined && value < input.min) {
            return fail(spec, 'INVALID_INPUT', resolved, [`${input.label}: phải ≥ ${input.min}`])
        }
        if (input.max !== undefined && value > input.max) {
            return fail(spec, 'INVALID_INPUT', resolved, [`${input.label}: phải ≤ ${input.max}`])
        }
        if (input.integer && !Number.isInteger(value)) {
            return fail(spec, 'INVALID_INPUT', resolved, [`${input.label}: phải là số nguyên`])
        }
        resolved[input.key] = value
    }

    for (const rule of spec.validation) {
        if (!rule.check(resolved)) {
            return fail(spec, 'INVALID_INPUT', resolved, [rule.message])
        }
    }

    let value: T
    try {
        value = spec.compute(resolved)
    } catch {
        return fail(spec, 'NO_RESULT', resolved, ['Không tính được kết quả'])
    }

    if (value === null || value === undefined || (typeof value === 'number' && !Number.isFinite(value))) {
        return fail(spec, 'NO_RESULT', resolved, ['Không tính được kết quả'])
    }

    return {
        calculationId: spec.id,
        status: 'OK',
        value,
        unit: spec.unit,
        period: spec.period,
        formula: spec.formula,
        inputs: resolved,
        dependencies: spec.dependencies.map(d => d.calculationId),
        provenance: spec.provenance,
        errors: []
    }
}

/* ------------------------------------------------------------------ *
 * Model container — assumptions, versions, scenarios
 * ------------------------------------------------------------------ */

/** A named, versioned set of assumptions. */
export interface AssumptionSet {
    id: string
    name: string
    /** ISO timestamp of the version. */
    version: string
    author: string
    /** Assumption values, keyed by calculation input key. */
    values: Record<string, number>
    note?: string
}

/** A scenario that overrides a subset of the base assumptions. */
export interface Scenario {
    id: string
    name: string
    overrides: Record<string, number>
    description?: string
}

/**
 * A financial model: a set of assumptions (versioned), the calculations declared
 * over them, and the scenarios that can be re-run against them.
 */
export interface FinancialModel {
    id: string
    name: string
    screen: string
    assumptions: AssumptionSet
    /** Historical assumption sets, newest last (model versioning). */
    versions: AssumptionSet[]
    calculations: Record<string, CalculationSpec<any>>
    scenarios: Scenario[]
}

/** Merge a scenario's overrides onto the base assumption values. */
export function applyScenario(model: FinancialModel, scenario: Scenario): Record<string, number> {
    return { ...model.assumptions.values, ...scenario.overrides }
}

/**
 * Run one calculation of a model, resolving inputs from the assumption values
 * (optionally scenario-adjusted) and from the results of other calculations.
 */
export function runCalculation(
    model: FinancialModel,
    calculationId: string,
    options?: {
        scenario?: Scenario
        results?: Record<string, CalculationResult<any>>
    }
): CalculationResult<any> {
    const spec = model.calculations[calculationId]
    if (!spec) {
        return {
            calculationId,
            status: 'UNRESOLVED_MISSING_INPUT',
            value: null,
            unit: 'dimensionless',
            period: 'POINT_IN_TIME',
            formula: '',
            inputs: {},
            dependencies: [],
            provenance: derived(`Không có định nghĩa calculation '${calculationId}'`),
            errors: [`Không tìm thấy calculation '${calculationId}'`]
        }
    }

    const base = options?.scenario ? applyScenario(model, options.scenario) : model.assumptions.values
    const results = options?.results ?? {}

    const raw: Record<string, number | null | undefined> = {}
    for (const input of spec.inputs) {
        const isDependency = spec.dependencies.some(d => d.calculationId === input.key)
        if (isDependency) {
            const dep = results[input.key]
            raw[input.key] = dep && dep.status === 'OK' ? (dep.value as number) : null
            continue
        }
        raw[input.key] = base[input.key]
    }

    return evaluateCalculation(spec, raw)
}

/**
 * Run every calculation of a model in dependency order. A calculation whose
 * dependency did not resolve stays UNRESOLVED — no value is fabricated.
 */
export function runModel(
    model: FinancialModel,
    options?: { scenario?: Scenario }
): Record<string, CalculationResult<any>> {
    const results: Record<string, CalculationResult<any>> = {}
    const pending = [...Object.keys(model.calculations)]

    let progressed = true
    while (pending.length > 0 && progressed) {
        progressed = false
        for (const id of [...pending]) {
            const spec = model.calculations[id]
            const ready = spec.dependencies.every(d => results[d.calculationId] !== undefined)
            if (!ready) continue
            results[id] = runCalculation(model, id, { scenario: options?.scenario, results })
            pending.splice(pending.indexOf(id), 1)
            progressed = true
        }
    }

    for (const id of pending) {
        const spec = model.calculations[id]
        results[id] = {
            calculationId: id,
            status: 'UNRESOLVED_MISSING_INPUT',
            value: null,
            unit: spec.unit,
            period: spec.period,
            formula: spec.formula,
            inputs: {},
            dependencies: spec.dependencies.map(d => d.calculationId),
            provenance: spec.provenance,
            errors: ['Phụ thuộc chưa được xác định']
        }
    }

    return results
}

/* ------------------------------------------------------------------ *
 * Lineage / explain
 * ------------------------------------------------------------------ */

export interface LineageNode {
    calculationId: string
    label: string
    formula: string
    unit: Unit
    period: PeriodType
    status: CalculationStatus
    value: number | null
    provenance: Provenance
    inputs: ResolvedInputs
    dependencies: string[]
}

/** Build the lineage graph of a model run, for the "? Explain" panel. */
export function buildLineage(
    model: FinancialModel,
    results: Record<string, CalculationResult<any>>
): LineageNode[] {
    return Object.keys(model.calculations).map(id => {
        const spec = model.calculations[id]
        const result = results[id]
        return {
            calculationId: id,
            label: spec.label,
            formula: spec.formula,
            unit: spec.unit,
            period: spec.period,
            status: result ? result.status : 'UNRESOLVED_MISSING_INPUT',
            value: result ? (result.value as number | null) : null,
            provenance: spec.provenance,
            inputs: result ? result.inputs : {},
            dependencies: spec.dependencies.map(d => d.calculationId)
        }
    })
}

/* ------------------------------------------------------------------ *
 * NPV / IRR helpers (CFN/003 — SoT per design.md §Key Calculations)
 * ------------------------------------------------------------------ */

/**
 * NPV = -I₀ + Σ CF_t / (1 + r)^t.
 * Inputs: `cf0` (initial outflow, > 0), `rate` (0 < r < 1), `flows` (net CF per year).
 */
export const npvOf = (cf0: number, rate: number, flows: number[]): number =>
    -cf0 + flows.reduce((acc, cf, t) => acc + cf / Math.pow(1 + rate, t + 1), 0)

/**
 * IRR = r* where NPV(r*) = 0. Bisection over [lo, hi]; returns null when the
 * bracket has no sign change or does not converge (spec §8: "IRR không hội tụ").
 */
export function irrOf(
    cf0: number,
    flows: number[],
    options?: { lo?: number; hi?: number; tol?: number; maxIter?: number }
): number | null {
    const lo = options?.lo ?? 0.0001
    const hi = options?.hi ?? 10
    const tol = options?.tol ?? 1e-6
    const maxIter = options?.maxIter ?? 200

    const f = (r: number) => npvOf(cf0, r, flows)
    if (f(lo) * f(hi) > 0) {
        // No sign change in the default bracket — expand and retry once.
        const hi2 = 100
        if (f(lo) * f(hi2) > 0) return null
        return bisection(f, lo, hi2, tol, maxIter)
    }
    return bisection(f, lo, hi, tol, maxIter)
}

/**
 * Sensitivity grid (what-if / heatmap): run a valuation function over a ±% band
 * around two baseline inputs. Used by CFN/004 (DSO×DPO heatmap) and CFN/102
 * (covenant-what-if). Cells where `fn` returns null stay null — no fabricated
 * value (the "no output without input+formula" rule, applied per cell).
 */
export interface SensitivityGrid {
    xLabel: string
    yLabel: string
    xValues: number[]
    yValues: number[]
    /** values[i][j] corresponds to (xValues[i], yValues[j]); null when unresolved. */
    values: (number | null)[][]
}

export function sensitivityGrid(
    xLabel: string,
    yLabel: string,
    xBase: number,
    yBase: number,
    xLow: number[],
    xHigh: number[],
    yLow: number[],
    yHigh: number[],
    fn: (x: number, y: number) => number | null
): SensitivityGrid {
    const xValues = [xLow[0] ?? xBase, xBase, xHigh[0] ?? xBase]
    const yValues = [yLow[0] ?? yBase, yBase, yHigh[0] ?? yBase]
    const values: (number | null)[][] = []
    for (const x of xValues) {
        const row: (number | null)[] = []
        for (const y of yValues) {
            row.push(fn(x, y))
        }
        values.push(row)
    }
    return {xLabel, yLabel, xValues, yValues, values}
}

function bisection(
    f: (r: number) => number,
    lo: number,
    hi: number,
    tol: number,
    maxIter: number
): number {
    let a = lo
    let b = hi
    for (let i = 0; i < maxIter; i++) {
        const mid = (a + b) / 2
        const fm = f(mid)
        if (Math.abs(fm) < tol || (b - a) / 2 < tol) return mid
        if (f(a) * fm < 0) b = mid
        else a = mid
    }
    return (a + b) / 2
}

/**
 * Simple payback = first year t where cumulative net CF (undiscounted) reaches
 * ≥ I₀. Returns the fractional year; null if it is never recovered.
 */
export function paybackOf(cf0: number, flows: number[]): number | null {
    let remaining = cf0
    for (let t = 0; t < flows.length; t++) {
        remaining -= flows[t]
        if (remaining <= 0) {
            const priorCumulative = flows.slice(0, t).reduce((a, c) => a + c, 0)
            const gap = cf0 - priorCumulative
            const fraction = flows[t] === 0 ? 0 : gap / flows[t]
            return t + fraction
        }
    }
    return null
}
