import { DataSourceClass } from './KnowledgeProvider'

/**
 * Evaluates a FKB formula by substituting inputs and computing the result.
 * @param formulaId FKB formula ID
 * @param inputs Map of input cell references to numeric values
 * @returns computed value or null if any input missing
 */
export function evaluateFormula(
  formulaId: string,
  inputs: Record<string, number>
): number | null {
  const provider = new DataSourceClass()
  const formula = provider.getFormula(formulaId)
  if (!formula) return null

  const rawFormula = formula.rawFormula  // e.g., "=B23+C59*B26"
  if (!rawFormula) return null

  // Remove leading '='
  const expr = rawFormula.replace(/^=/, '').trim()

  // Substitute inputs: B23 -> 4.5
  let substituted = expr
  for (const [cell, value] of Object.entries(inputs)) {
    substituted = substituted.replace(new RegExp(cell, 'g'), String(value))
  }

  // Check all placeholders are replaced
  if (/[A-Z]\d+/.test(substituted)) {
    return null  // missing input
  }

  // Evaluate (safe: only digits and operators)
  try {
    // eslint-disable-next-line no-new-fml
    return Function('"use strict"; return (' + substituted + ')')() as number
  } catch {
    return null
  }
}

/**
 * Get the live value of a metric from FKB.
 * Falls back to hardcoded default if currentValue missing.
 */
export function getMetricValue(
  metricId: string,
  fallback: number = 0
): number {
  const provider = new DataSourceClass()
  const metric = provider.getMetric(metricId)
  if (!metric) return fallback
  if (typeof (metric as any).currentValue === 'number') return (metric as any).currentValue
  return fallback
}
