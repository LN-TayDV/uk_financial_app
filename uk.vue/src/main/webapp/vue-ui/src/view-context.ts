/**
 * __viewContext â€” primitiveValueConstraints vÃ  rootPath (merge khi khá»Ÿi Ä‘á»™ng app)
 */
export interface PrimitiveValueConstraint {
    itemCode?: string;
    /** Java SimpleName â€” :constraint="RetirementAge" */
    simpleName?: string;
    valueType?: string;
    maxLength?: number;
    min?: number | string;
    max?: number | string;
    charType?: string;
    stringExpression?: RegExp;
    required?: boolean;
    /** Cho phÃ©p má»i kÃ½ tá»± â€” báº­t kiá»ƒm tra nháº­p */
    checkInputAny?: boolean;
    /** Decimal / Currency â€” sá»‘ chá»¯ sá»‘ tháº­p phÃ¢n tá»‘i Ä‘a */
    mantissaMaxLength?: number;
    /** @Msg â€” mÃ£ message validation tÃ¹y chá»‰nh tá»« BE */
    messageId?: string;
}

export interface ViewContextLike {
    rootPath?: string;
    primitiveValueConstraints: Record<string, PrimitiveValueConstraint>;
}

let ctx: ViewContextLike = {
    rootPath: '/',
    primitiveValueConstraints: {},
};

export function getViewContext(): ViewContextLike {
    return ctx;
}

export function setViewContext(partial: Partial<ViewContextLike>): void {
    ctx = {...ctx, ...partial};
    if (partial.primitiveValueConstraints) {
        ctx.primitiveValueConstraints = {
            ...ctx.primitiveValueConstraints,
            ...partial.primitiveValueConstraints,
        };
    }
}

export function writeConstraint(name: string, constraint: PrimitiveValueConstraint): void {
    ctx.primitiveValueConstraints[name] = constraint;
}

/** Láº¥y SimpleName tá»« FQCN (pháº§n sau dáº¥u cháº¥m cuá»‘i) */
function simpleNameFromItemCode(itemCode: string): string {
    const dot = itemCode.lastIndexOf('.');
    return dot >= 0 ? itemCode.substring(dot + 1) : itemCode;
}

/** Ghi constraint tá»« BE â€” tra cá»©u Ä‘Æ°á»£c báº±ng FQCN vÃ  SimpleName */
export function writeConstraints(constraints: PrimitiveValueConstraint[]): void {
    for (const c of constraints) {
        if (!c.itemCode) {
            continue;
        }
        ctx.primitiveValueConstraints[c.itemCode] = c;
        const simple = c.simpleName ?? simpleNameFromItemCode(c.itemCode);
        if (simple) {
            ctx.primitiveValueConstraints[simple] = {...c, itemCode: simple};
        }
    }
}

export function getConstraintFromContext(primitiveValueName: string): PrimitiveValueConstraint | null {
    const c = ctx.primitiveValueConstraints[primitiveValueName];
    return c ?? null;
}

/** Gáº¯n global __viewContext (proxy Ä‘á»c/ghi ctx) */
export function attachGlobalViewContext(): void {
    const w = window as Window & {
        __viewContext?: ViewContextLike;
    };
    w.__viewContext = new Proxy(ctx, {
        get(_t, prop) {
            if (prop === 'primitiveValueConstraints')
                return ctx.primitiveValueConstraints;
            return (ctx as unknown as Record<string, unknown>)[prop as string];
        },
        set(_t, prop, value) {
            (ctx as unknown as Record<string, unknown>)[prop as string] = value;
            return true;
        },
    });
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_view_context = {
    attachGlobalViewContext,
    getConstraintFromContext,
    getViewContext,
    setViewContext,
    writeConstraint,
    writeConstraints,
} as const;
