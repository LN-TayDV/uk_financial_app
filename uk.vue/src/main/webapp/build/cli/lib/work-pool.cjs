// @ts-check
/**
 * Worker pool — N worker lấy job từ queue (O(n) work, không spawn thừa)
 * @template T, R
 * @param {T[]} items
 * @param {number} limit
 * @param {(item: T, index: number) => Promise<R>} worker
 * @returns {Promise<R[]>}
 */
async function runWorkPool(items, limit, worker) {
    if (items.length === 0) {
        return [];
    }
    /** @type {R[]} */
    const results = new Array(items.length);
    let nextIndex = 0;

    const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
        while (nextIndex < items.length) {
            const index = nextIndex++;
            results[index] = await worker(items[index], index);
        }
    });

    await Promise.all(runners);
    return results;
}

module.exports = { runWorkPool };
