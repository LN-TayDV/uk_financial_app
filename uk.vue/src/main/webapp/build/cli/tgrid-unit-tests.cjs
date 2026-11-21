// @ts-check
/// <reference types="node" />
/**
 * Unit test hàm thuần tgrid — chạy được trên Node 14+ (không cần test runner).
 * Logic phải đồng bộ với `row-id-utils.ts` và `error-context-cache.ts` trong vue.web.
 */
const assert = require('assert');

function test(name, fn) {
    try {
        fn();
        console.log(`ok ${name}`);
    } catch (err) {
        console.error(`FAIL ${name}`);
        console.error(err);
        process.exitCode = 1;
    }
}

function cloneDeep(v) {
    return JSON.parse(JSON.stringify(v));
}

// --- Đồng bộ với row-id-utils.ts ---
function shouldUseNumericRowId(options) {
    const pk = options.primaryKey;
    const pkType = options.primaryKeyDataType?.toLowerCase();
    if (pkType === 'number') return true;

    const findPkColumn = (cols) => {
        for (const c of cols) {
            if (c.key === pk) return c;
            if (c.group?.length) {
                const nested = findPkColumn(c.group);
                if (nested) return nested;
            }
        }
        return undefined;
    };

    const pkCol = findPkColumn(options.columns);
    return pkCol?.dataType?.toLowerCase() === 'number';
}

function normalizeUpdatedRowId(idKey, options) {
    if (!shouldUseNumericRowId(options)) return idKey;
    const n = parseFloat(idKey);
    return Number.isNaN(n) ? idKey : n;
}

function baseOptions(overrides = {}) {
    return {
        primaryKey: 'id',
        columns: [{key: 'id', dataType: 'string'}, {key: 'name'}],
        dataSource: [],
        ...overrides,
    };
}

// --- Đồng bộ với error-context-cache.ts ---
function errorContextKey(page, sheet) {
    return `${String(page)}|${sheet}`;
}

function mergeAllPageErrors(currentErrors, cache, currentKey) {
    const res = cloneDeep(currentErrors);
    for (const [key, errs] of Object.entries(cache)) {
        if (key === currentKey || !errs?.length) continue;
        for (const e of errs) {
            res.push(cloneDeep(e));
        }
    }
    return res;
}

function err(id, columnKey) {
    return {id, columnKey, message: `err-${columnKey}`};
}

// --- Mô phỏng errorCache của useTGridValidation (legacy errors(allPages)) ---
function simulateValidationCache() {
    const errorCache = {};
    let page = 0;
    let sheet = 'sheetA';
    let errors = [];

    const contextKey = () => errorContextKey(page, sheet);

    const persist = (errs) => {
        errors = cloneDeep(errs);
        errorCache[contextKey()] = cloneDeep(errs);
    };

    const restore = () => {
        errors = cloneDeep(errorCache[contextKey()] ?? []);
    };

    const getErrors = (allPages = false) => {
        if (!allPages) return cloneDeep(errors);
        return mergeAllPageErrors(errors, errorCache, contextKey());
    };

    return {persist, restore, getErrors, setPage: (p) => { page = p; }, setSheet: (s) => { sheet = s; }};
}

// --- normalizeUpdatedRowId ---
test('shouldUseNumericRowId: primaryKeyDataType number', () => {
    assert.strictEqual(shouldUseNumericRowId(baseOptions({primaryKeyDataType: 'number'})), true);
    assert.strictEqual(shouldUseNumericRowId(baseOptions({primaryKeyDataType: 'Number'})), true);
});

test('shouldUseNumericRowId: PK column dataType number', () => {
    assert.strictEqual(
        shouldUseNumericRowId(baseOptions({columns: [{key: 'id', dataType: 'number'}, {key: 'name'}]})),
        true,
    );
});

test('shouldUseNumericRowId: grouped PK column', () => {
    assert.strictEqual(
        shouldUseNumericRowId(baseOptions({
            columns: [{key: 'grp', group: [{key: 'id', dataType: 'number'}, {key: 'name'}]}],
        })),
        true,
    );
});

test('shouldUseNumericRowId: string PK', () => {
    assert.strictEqual(shouldUseNumericRowId(baseOptions()), false);
});

test('normalizeUpdatedRowId: numeric PK', () => {
    const opts = baseOptions({primaryKeyDataType: 'number'});
    assert.strictEqual(normalizeUpdatedRowId('42', opts), 42);
    assert.strictEqual(normalizeUpdatedRowId('3.14', opts), 3.14);
});

test('normalizeUpdatedRowId: string PK unchanged', () => {
    assert.strictEqual(normalizeUpdatedRowId('row-1', baseOptions()), 'row-1');
});

test('normalizeUpdatedRowId: NaN fallback', () => {
    const opts = baseOptions({primaryKeyDataType: 'number'});
    assert.strictEqual(normalizeUpdatedRowId('abc', opts), 'abc');
});

// --- mergeAllPageErrors (legacy errors(allPages)) ---
test('errorContextKey', () => {
    assert.strictEqual(errorContextKey(0, 'default'), '0|default');
    assert.strictEqual(errorContextKey('all', 'sheetB'), 'all|sheetB');
});

test('mergeAllPageErrors: other page/sheet', () => {
    const current = [err(1, 'a')];
    const cache = {'1|other': [err(2, 'b')]};
    assert.deepStrictEqual(mergeAllPageErrors(current, cache, '0|default'), [err(1, 'a'), err(2, 'b')]);
});

test('mergeAllPageErrors: skip current context cache duplicate', () => {
    const current = [err(1, 'a')];
    const cache = {'0|default': [err(99, 'dup')], '1|default': [err(2, 'b')]};
    const merged = mergeAllPageErrors(current, cache, '0|default');
    assert.strictEqual(merged.length, 2);
    assert.deepStrictEqual(merged, [err(1, 'a'), err(2, 'b')]);
});

test('mergeAllPageErrors: multi sheet and page', () => {
    const current = [err('x', 'col')];
    const cache = {
        '0|sheetA': [err('x', 'col')],
        '0|sheetB': [err('y', 'col')],
        '1|sheetA': [err('z', 'col')],
    };
    assert.deepStrictEqual(
        mergeAllPageErrors(current, cache, '0|sheetA'),
        [err('x', 'col'), err('y', 'col'), err('z', 'col')],
    );
});

test('mergeAllPageErrors: deep clone', () => {
    const current = [err(1, 'a')];
    const cache = {'1|b': [err(2, 'b')]};
    const merged = mergeAllPageErrors(current, cache, '0|a');
    merged[0].message = 'mutated';
    assert.strictEqual(current[0].message, 'err-a');
    assert.strictEqual(cache['1|b'][0].message, 'err-b');
});

test('getErrors(allPages): page/sheet cache integration', () => {
    const v = simulateValidationCache();

    v.persist([{id: 'a', columnKey: 'name', message: 'page0-sheetA'}]);
    v.setPage(1);
    v.restore();
    v.persist([{id: 'b', columnKey: 'name', message: 'page1-sheetA'}]);

    v.setPage(0);
    v.setSheet('sheetB');
    v.restore();
    v.persist([{id: 'c', columnKey: 'name', message: 'page0-sheetB'}]);

    v.setPage(0);
    v.setSheet('sheetA');
    v.restore();

    assert.deepStrictEqual(v.getErrors(false), [
        {id: 'a', columnKey: 'name', message: 'page0-sheetA'},
    ]);
    assert.deepStrictEqual(v.getErrors(true), [
        {id: 'a', columnKey: 'name', message: 'page0-sheetA'},
        {id: 'b', columnKey: 'name', message: 'page1-sheetA'},
        {id: 'c', columnKey: 'name', message: 'page0-sheetB'},
    ]);
});

if (process.exitCode) {
    process.exit(process.exitCode);
}
