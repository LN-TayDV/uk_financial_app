/**
 * RÃ ng buá»™c BE â€” map SimpleName â†’ FQCN domain; applyConstraints náº¡p vÃ o view-context.
 *
 * @example
 * const C = defineConstraints({ RetirementAge: 'application.domain.primitive.RetirementAge' });
 * @Bean({ constraints: C })
 * // Template: constraint="RetirementAge" â€” khÃ´ng cáº§n vm.cst
 */
import type { WebAppId } from '../../../../vue-ui/src/request/locator';
import {loadPrimitiveConstraints} from '../../../../vue-ui/src/request/load-primitive-constraints';

/** SimpleName â†’ Java FQCN (domain PrimitiveValue) */
export type ConstraintMap = Record<string, string>;

/** Káº¿t quáº£ defineConstraints â€” truyá»n vÃ o @Bean constraints */
export type ConstraintsDefShape = {
    readonly fqcn: Record<string, string>;
    readonly fqcnList: readonly string[];
};

export type ConstraintsDef<T extends ConstraintMap> = ConstraintsDefShape & {
    readonly [K in keyof T]: K;
};

/** vm.ts â€” SimpleName â†” domain FQCN */
export function defineConstraints<T extends ConstraintMap>(
    map: T,
): ConstraintsDef<T> {
    const fqcn: Record<string, string> = {...map};

    const def = {
        fqcn,
        fqcnList: Object.freeze(Object.values(fqcn)),
    } as ConstraintsDef<T>;

    for (const key of Object.keys(map) as (keyof T)[]) {
        (def as Record<string, unknown>)[key as string] = key;
    }

    return def;
}

export type ApplyConstraintsOptions = {
    webAppId?: WebAppId;
};

/** Load BE primitives vÃ o view-context â€” mount lifecycle gá»i má»™t láº§n */
export async function applyConstraints(
    defined: ConstraintsDefShape,
    options?: ApplyConstraintsOptions,
): Promise<void> {
    if (defined.fqcnList.length) {
        await loadPrimitiveConstraints([...defined.fqcnList], options?.webAppId);
    }
}

/** @Bean constraints â†’ danh sÃ¡ch FQCN hoáº·c ConstraintsDef */
export function resolveBeanConstraints(
    bean?: {constraints?: string[] | ConstraintsDefShape},
): string[] | ConstraintsDefShape | undefined {
    return bean?.constraints;
}

/** Chá»‰ ConstraintsDef â€” máº£ng FQCN thuáº§n tráº£ undefined */
export function resolveConstraintsDef(
    constraints?: string[] | ConstraintsDefShape,
): ConstraintsDefShape | undefined {
    if (!constraints || Array.isArray(constraints)) {
        return undefined;
    }
    return constraints;
}

/** @Bean constraints â†’ danh sÃ¡ch FQCN cho loadPrimitiveConstraints */
export function resolveConstraintFqcnList(
    constraints?: string[] | ConstraintsDefShape,
): string[] {
    if (!constraints) {
        return [];
    }
    if (Array.isArray(constraints)) {
        return constraints;
    }
    return [...constraints.fqcnList];
}
