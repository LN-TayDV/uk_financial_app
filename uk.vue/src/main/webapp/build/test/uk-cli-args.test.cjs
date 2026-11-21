// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const { hasFlag, positional } = require('../cli/lib/uk-cli-args.cjs');

describe('uk-cli-args', () => {
    it('hasFlag', () => {
        assert.equal(hasFlag(['build', '--force'], '--force'), true);
        assert.equal(hasFlag(['build'], '--force'), false);
    });

    it('positional — strips flags', () => {
        assert.deepEqual(positional(['demo/001', '--force', '--bundle']), ['demo/001']);
        assert.deepEqual(positional(['--force']), []);
    });
});
