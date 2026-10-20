/**
 * formula/engine.ts — Formula expression engine.
 *
 * DOMAIN TRACE
 *   .claude/screens/FRM/002/a/domain/service/ALGO-002_validate-expression.md → validateExpression
 *   .claude/screens/FRM/001/a/domain/service/ALGO-003_calculate-formula.md    → calculateFormula
 *
 * INV-006 (ALGO-003): "Expression evaluator uses safe parser (AST), never raw eval()".
 * The implementation below is a hand-written tokenizer + recursive-descent
 * parser + AST evaluator. No `eval` / `new Function` is used anywhere.
 */

export type TokenType = 'NUMBER' | 'VARIABLE' | 'OPERATOR' | 'FUNCTION' | 'LPAREN' | 'RPAREN'

export interface Token {
    type: TokenType
    value: string
    position: number
}

export interface ValidationError {
    code: string
    message: string
    position: number
    length: number
}

export interface ValidationWarning {
    code: string
    message: string
    position: number
}

export interface ValidationResult {
    isValid: boolean
    tokens: Token[]
    errors: ValidationError[]
    warnings: ValidationWarning[]
    /** Biến được phát hiện trong biểu thức. */
    variables: string[]
}

export interface CalculationResponse {
    formulaCode: string
    result: number | null
    unit: string
    inputs: Array<{
        code: string
        value: number
        source: 'USER_INPUT' | 'BCTC' | 'MARKET_DATA' | 'DEFAULT'
        period: string | null
    }>
    calculatedAt: string
    isValid: boolean
    validationErrors: string[]
}

const OPERATORS = ['+', '-', '*', '/', '^', '%']
const FUNCTIONS = ['SUM', 'AVG', 'IF', 'MIN', 'MAX', 'ABS', 'SQRT', 'POWER', 'ROUND']

// ============================================================
// 1. TOKENIZE  (ALGO-002 step 1)
// ============================================================
export function tokenize(expression: string): {tokens: Token[]; errors: ValidationError[]} {
    const tokens: Token[] = []
    const errors: ValidationError[] = []
    const src = expression ?? ''
    let i = 0

    const pushError = (code: string, message: string, position: number, length = 1) => {
        errors.push({code, message, position, length})
    }

    while (i < src.length) {
        const ch = src[i]

        if (/\s/.test(ch)) {
            i++
            continue
        }

        // NUMBER
        if (/[0-9]/.test(ch)) {
            const start = i
            while (i < src.length && /[0-9.]/.test(src[i])) i++
            const raw = src.slice(start, i)
            if (!/^\d+(\.\d+)?$/.test(raw)) {
                pushError('INVALID_NUMBER', `Invalid number: ${raw}`, start, raw.length)
                continue
            }
            tokens.push({type: 'NUMBER', value: raw, position: start})
            continue
        }

        // VARIABLE — [A-Za-z_][A-Za-z0-9_]*
        if (/[A-Za-z_]/.test(ch)) {
            const start = i
            while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) i++
            const raw = src.slice(start, i)
            const upper = raw.toUpperCase()
            if (FUNCTIONS.includes(upper)) {
                tokens.push({type: 'FUNCTION', value: upper, position: start})
            } else {
                tokens.push({type: 'VARIABLE', value: raw, position: start})
            }
            continue
        }

        if (ch === '(') {
            tokens.push({type: 'LPAREN', value: ch, position: i})
            i++
            continue
        }
        if (ch === ')') {
            tokens.push({type: 'RPAREN', value: ch, position: i})
            i++
            continue
        }
        if (OPERATORS.includes(ch)) {
            tokens.push({type: 'OPERATOR', value: ch, position: i})
            i++
            continue
        }
        // Argument separator for functions (SUM(a, b)). Modelled as an OPERATOR
        // token so the token type set stays aligned with ALGO-002.
        if (ch === ',') {
            tokens.push({type: 'OPERATOR', value: ',', position: i})
            i++
            continue
        }

        pushError('UNEXPECTED_CHAR', `Unexpected character: ${ch}`, i, 1)
        i++
    }

    return {tokens, errors}
}

// ============================================================
// 2. PARSE — recursive descent → AST
// ============================================================
type Node =
    | {kind: 'number'; value: number}
    | {kind: 'variable'; name: string}
    | {kind: 'unary'; op: string; operand: Node}
    | {kind: 'binary'; op: string; left: Node; right: Node}
    | {kind: 'call'; name: string; args: Node[]}

class Parser {
    private pos = 0

    constructor(private readonly tokens: Token[]) {}

    private peek(): Token | undefined {
        return this.tokens[this.pos]
    }

    private next(): Token | undefined {
        return this.tokens[this.pos++]
    }

    parse(): {node: Node | null; errors: ValidationError[]} {
        const errors: ValidationError[] = []
        if (this.tokens.length === 0) {
            errors.push({code: 'EMPTY_EXPRESSION', message: 'Expression cannot be empty', position: 0, length: 0})
            return {node: null, errors}
        }
        const node = this.parseExpression(errors)
        if (this.pos < this.tokens.length) {
            const t = this.tokens[this.pos]
            errors.push({
                code: 'UNEXPECTED_TOKEN',
                message: `Unexpected token: ${t.value}`,
                position: t.position,
                length: t.value.length,
            })
        }
        return {node, errors}
    }

    // expression := term (('+'|'-') term)*
    private parseExpression(errors: ValidationError[]): Node | null {
        let left = this.parseTerm(errors)
        if (!left) return null
        while (this.peek()?.type === 'OPERATOR' && (this.peek()!.value === '+' || this.peek()!.value === '-')) {
            const op = this.next()!
            const right = this.parseTerm(errors)
            if (!right) {
                errors.push({
                    code: 'MISSING_OPERAND',
                    message: `Operator '${op.value}' is missing the right operand`,
                    position: op.position,
                    length: 1,
                })
                return null
            }
            left = {kind: 'binary', op: op.value, left, right}
        }
        return left
    }

    // term := factor (('*'|'/'|'%') factor)*
    private parseTerm(errors: ValidationError[]): Node | null {
        let left = this.parseFactor(errors)
        if (!left) return null
        while (this.peek()?.type === 'OPERATOR' && ['*', '/', '%'].includes(this.peek()!.value)) {
            const op = this.next()!
            const right = this.parseFactor(errors)
            if (!right) {
                errors.push({
                    code: 'MISSING_OPERAND',
                    message: `Operator '${op.value}' is missing the right operand`,
                    position: op.position,
                    length: 1,
                })
                return null
            }
            left = {kind: 'binary', op: op.value, left, right}
        }
        return left
    }

    // factor := ('-'|'+')? power
    private parseFactor(errors: ValidationError[]): Node | null {
        const t = this.peek()
        if (t?.type === 'OPERATOR' && (t.value === '-' || t.value === '+')) {
            this.next()
            const operand = this.parseFactor(errors)
            if (!operand) return null
            return t.value === '-' ? {kind: 'unary', op: '-', operand} : operand
        }
        return this.parsePower(errors)
    }

    // power := primary ('^' factor)?
    private parsePower(errors: ValidationError[]): Node | null {
        const base = this.parsePrimary(errors)
        if (!base) return null
        if (this.peek()?.type === 'OPERATOR' && this.peek()!.value === '^') {
            const op = this.next()!
            const exp = this.parseFactor(errors)
            if (!exp) {
                errors.push({
                    code: 'MISSING_OPERAND',
                    message: "Operator '^' is missing the right operand",
                    position: op.position,
                    length: 1,
                })
                return null
            }
            return {kind: 'binary', op: '^', left: base, right: exp}
        }
        return base
    }

    // primary := NUMBER | VARIABLE | FUNCTION '(' args ')' | '(' expression ')'
    private parsePrimary(errors: ValidationError[]): Node | null {
        const t = this.next()
        if (!t) {
            errors.push({code: 'MISSING_OPERAND', message: 'Expression is incomplete', position: 0, length: 0})
            return null
        }
        if (t.type === 'NUMBER') {
            return {kind: 'number', value: Number(t.value)}
        }
        if (t.type === 'VARIABLE') {
            return {kind: 'variable', name: t.value}
        }
        if (t.type === 'LPAREN') {
            const inner = this.parseExpression(errors)
            const close = this.peek()
            if (close?.type !== 'RPAREN') {
                errors.push({
                    code: 'UNBALANCED_PARENTHESES',
                    message: 'Unbalanced parentheses',
                    position: t.position,
                    length: 1,
                })
                return null
            }
            this.next()
            return inner
        }
        if (t.type === 'FUNCTION') {
            const open = this.peek()
            if (open?.type !== 'LPAREN') {
                errors.push({
                    code: 'FUNCTION_SYNTAX',
                    message: `Function ${t.value} requires parentheses`,
                    position: t.position,
                    length: t.value.length,
                })
                return null
            }
            this.next()
            const args: Node[] = []
            if (this.peek()?.type !== 'RPAREN') {
                for (;;) {
                    const arg = this.parseExpression(errors)
                    if (!arg) return null
                    args.push(arg)
                    const sep = this.peek()
                    if (sep?.type === 'OPERATOR' && sep.value === ',') {
                        this.next()
                        continue
                    }
                    break
                }
            }
            const close = this.peek()
            if (close?.type !== 'RPAREN') {
                errors.push({
                    code: 'FUNCTION_SYNTAX',
                    message: `Function ${t.value} is missing the closing parenthesis`,
                    position: t.position,
                    length: t.value.length,
                })
                return null
            }
            this.next()
            return {kind: 'call', name: t.value, args}
        }
        errors.push({
            code: 'UNEXPECTED_TOKEN',
            message: `Unexpected token: ${t.value}`,
            position: t.position,
            length: t.value.length,
        })
        return null
    }
}

// ============================================================
// 3. EVALUATE — AST walk
// ============================================================
export class FormulaEvaluationError extends Error {
    constructor(public readonly code: string, message: string) {
        super(message)
        this.name = 'FormulaEvaluationError'
    }
}

function evaluateNode(node: Node, scope: Record<string, number>): number {
    switch (node.kind) {
        case 'number':
            return node.value
        case 'variable': {
            const value = scope[node.name]
            if (value === undefined || value === null || Number.isNaN(value)) {
                throw new FormulaEvaluationError('UNRESOLVED_VARIABLE', `Undefined variable: ${node.name}`)
            }
            return value
        }
        case 'unary':
            return -evaluateNode(node.operand, scope)
        case 'binary': {
            const l = evaluateNode(node.left, scope)
            const r = evaluateNode(node.right, scope)
            switch (node.op) {
                case '+':
                    return l + r
                case '-':
                    return l - r
                case '*':
                    return l * r
                case '/':
                    if (r === 0) throw new FormulaEvaluationError('DIV_ZERO', 'Division by zero')
                    return l / r
                case '%':
                    if (r === 0) throw new FormulaEvaluationError('DIV_ZERO', 'Division by zero')
                    return l % r
                case '^':
                    return Math.pow(l, r)
                default:
                    throw new FormulaEvaluationError('UNKNOWN_OPERATOR', `Unknown operator: ${node.op}`)
            }
        }
        case 'call': {
            const args = node.args.map(a => evaluateNode(a, scope))
            switch (node.name) {
                case 'SUM':
                    if (args.length < 1) throw new FormulaEvaluationError('FUNCTION_ARITY', 'SUM requires at least 1 argument')
                    return args.reduce((a, b) => a + b, 0)
                case 'AVG':
                    if (args.length < 1) throw new FormulaEvaluationError('FUNCTION_ARITY', 'AVG requires at least 1 argument')
                    return args.reduce((a, b) => a + b, 0) / args.length
                case 'MIN':
                    if (args.length < 1) throw new FormulaEvaluationError('FUNCTION_ARITY', 'MIN requires at least 1 argument')
                    return Math.min(...args)
                case 'MAX':
                    if (args.length < 1) throw new FormulaEvaluationError('FUNCTION_ARITY', 'MAX requires at least 1 argument')
                    return Math.max(...args)
                case 'ABS':
                    if (args.length !== 1) throw new FormulaEvaluationError('FUNCTION_ARITY', 'ABS requires exactly 1 argument')
                    return Math.abs(args[0])
                case 'SQRT':
                    if (args.length !== 1) throw new FormulaEvaluationError('FUNCTION_ARITY', 'SQRT requires exactly 1 argument')
                    if (args[0] < 0) throw new FormulaEvaluationError('NEGATIVE_SQRT', 'SQRT of a negative number')
                    return Math.sqrt(args[0])
                case 'POWER':
                    if (args.length !== 2) throw new FormulaEvaluationError('FUNCTION_ARITY', 'POWER requires exactly 2 arguments')
                    return Math.pow(args[0], args[1])
                case 'ROUND':
                    if (args.length !== 2) throw new FormulaEvaluationError('FUNCTION_ARITY', 'ROUND requires exactly 2 arguments')
                    return Number(args[0].toFixed(Math.trunc(args[1])))
                case 'IF': {
                    if (args.length !== 3) throw new FormulaEvaluationError('FUNCTION_ARITY', 'IF requires exactly 3 arguments')
                    return args[0] !== 0 ? args[1] : args[2]
                }
                default:
                    throw new FormulaEvaluationError('UNKNOWN_FUNCTION', `Unknown function: ${node.name}`)
            }
        }
    }
}

// ============================================================
// 4. VALIDATE EXPRESSION — ALGO-002
// ============================================================
export interface ValidateOptions {
    /** Danh sách mã biến hợp lệ (FRM-101 catalog). */
    knownVariables?: string[]
    /** Biến được khai báo nhưng chưa có trong catalog — vẫn chấp nhận. */
    declaredVariables?: string[]
}

export function validateExpression(expression: string, options: ValidateOptions = {}): ValidationResult {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []
    const known = options.knownVariables ?? []
    const declared = options.declaredVariables ?? []

    const {tokens, errors: lexErrors} = tokenize(expression)
    errors.push(...lexErrors)

    const {node, errors: parseErrors} = new Parser(tokens).parse()
    errors.push(...parseErrors)

    const variables = Array.from(
        new Set(tokens.filter(t => t.type === 'VARIABLE').map(t => t.value)),
    )

    // 3. VALIDATE variable references
    for (const v of variables) {
        if (known.length > 0 && !known.includes(v) && !declared.includes(v)) {
            errors.push({
                code: 'UNDEFINED_VARIABLE',
                message: `Undefined variable: ${v}`,
                position: tokens.find(t => t.type === 'VARIABLE' && t.value === v)?.position ?? 0,
                length: v.length,
            })
        }
    }

    // 4. VALIDATE function arity
    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i]
        if (t.type !== 'FUNCTION') continue
        const next = tokens[i + 1]
        if (next?.type !== 'LPAREN') {
            errors.push({
                code: 'FUNCTION_SYNTAX',
                message: `Function ${t.value} requires parentheses`,
                position: t.position,
                length: t.value.length,
            })
        }
    }

    // 5. CHECK division by zero (constant folding)
    if (node) {
        try {
            evaluateNode(node, {})
        } catch (err) {
            const e = err as FormulaEvaluationError
            if (e.code === 'DIV_ZERO') {
                errors.push({code: 'DIV_ZERO', message: 'Division by zero', position: 0, length: 0})
            }
        }
    }

    // 7. WARNINGS
    if (variables.length === 0 && !errors.some(e => e.code === 'EMPTY_EXPRESSION')) {
        warnings.push({
            code: 'CONSTANT_EXPRESSION',
            message: 'Expression is constant — will always return the same value',
            position: 0,
        })
    }
    for (const d of declared) {
        if (!variables.includes(d)) {
            warnings.push({
                code: 'UNUSED_VARIABLE',
                message: `Variable ${d} declared but not used in expression`,
                position: 0,
            })
        }
    }

    return {
        isValid: errors.length === 0,
        tokens,
        errors,
        warnings,
        variables,
    }
}

// ============================================================
// 5. CALCULATE FORMULA — ALGO-003
// ============================================================
export interface CalculateOptions {
    formulaCode: string
    expression: string
    parameters: Record<string, number>
    unit?: string
    periodId?: string | null
    knownVariables?: string[]
}

export function calculateFormula(options: CalculateOptions): CalculationResponse {
    const {formulaCode, expression, parameters, unit = '', periodId = null} = options
    const validationErrors: string[] = []

    if (!formulaCode) validationErrors.push('formulaCode is required')
    if (!expression || !expression.trim()) validationErrors.push('Expression cannot be empty')

    const scope: Record<string, number> = {}
    for (const [code, value] of Object.entries(parameters ?? {})) {
        if (typeof value !== 'number' || Number.isNaN(value)) {
            validationErrors.push(`Parameter '${code}' must be numeric`)
            continue
        }
        scope[code] = value
    }

    if (validationErrors.length > 0) {
        return {
            formulaCode,
            result: null,
            unit,
            inputs: [],
            calculatedAt: new Date().toISOString(),
            isValid: false,
            validationErrors,
        }
    }

    const validation = validateExpression(expression, {knownVariables: options.knownVariables})
    if (!validation.isValid) {
        return {
            formulaCode,
            result: null,
            unit,
            inputs: [],
            calculatedAt: new Date().toISOString(),
            isValid: false,
            validationErrors: validation.errors.map(e => e.message),
        }
    }

    const {node} = new Parser(validation.tokens).parse()
    if (!node) {
        return {
            formulaCode,
            result: null,
            unit,
            inputs: [],
            calculatedAt: new Date().toISOString(),
            isValid: false,
            validationErrors: ['Expression evaluation error'],
        }
    }

    try {
        const result = evaluateNode(node, scope)
        if (!Number.isFinite(result)) {
            return {
                formulaCode,
                result: null,
                unit,
                inputs: [],
                calculatedAt: new Date().toISOString(),
                isValid: false,
                validationErrors: ['Result is infinite; check input magnitudes'],
            }
        }
        return {
            formulaCode,
            result,
            unit,
            inputs: Object.keys(scope).map(code => ({
                code,
                value: scope[code],
                source: 'USER_INPUT' as const,
                period: periodId,
            })),
            calculatedAt: new Date().toISOString(),
            isValid: true,
            validationErrors: [],
        }
    } catch (err) {
        const e = err as FormulaEvaluationError
        const message =
            e.code === 'DIV_ZERO'
                ? 'Division by zero in formula evaluation'
                : e.code === 'UNRESOLVED_VARIABLE'
                    ? e.message
                    : `Expression evaluation error: ${e.message}`
        return {
            formulaCode,
            result: null,
            unit,
            inputs: [],
            calculatedAt: new Date().toISOString(),
            isValid: false,
            validationErrors: [message],
        }
    }
}
