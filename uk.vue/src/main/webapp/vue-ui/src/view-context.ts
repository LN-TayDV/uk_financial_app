/**
 * __viewContext — primitiveValueConstraints và rootPath (merge khi khởi động app)
 */
export interface PrimitiveValueConstraint {
    itemCode?: string;
    /** Java SimpleName — :constraint="RetirementAge" */
    simpleName?: string;
    valueType?: string;
    maxLength?: number;
    min?: number | string;
    max?: number | string;
    charType?: string;
    stringExpression?: RegExp;
    required?: boolean;
    /** Cho phép mọi ký tự — bật kiểm tra nhập */
    checkInputAny?: boolean;
    /** Decimal / Currency — số chữ số thập phân tối đa */
    mantissaMaxLength?: number;
    /** @Msg — mã message validation tùy chỉnh từ BE */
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

/** Lấy SimpleName từ FQCN (phần sau dấu chấm cuối) */
function simpleNameFromItemCode(itemCode: string): string {
    const dot = itemCode.lastIndexOf('.');
    return dot >= 0 ? itemCode.substring(dot + 1) : itemCode;
}

/** Ghi constraint từ BE — tra cứu được bằng FQCN và SimpleName */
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

/** Gắn global __viewContext (proxy đọc/ghi ctx) */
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

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_view_context = {
    attachGlobalViewContext,
    getConstraintFromContext,
    getViewContext,
    setViewContext,
    writeConstraint,
    writeConstraints,
} as const;
