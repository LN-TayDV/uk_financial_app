// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const { createPhaseTimer } = require('../cli/lib/phase-timer.cjs');

describe('phase-timer', () => {
    it('formatMs — ms / sec / min', () => {
        const timer = createPhaseTimer('test');
        assert.equal(timer.formatMs(500), '500ms');
        assert.equal(timer.formatMs(1500), '1.5s');
        assert.equal(timer.formatMs(125000), '2m 5.0s');
    });

    it('run — records phase', () => {
        const timer = createPhaseTimer('test');
        let ran = false;
        timer.run('step', () => {
            ran = true;
        });
        assert.equal(ran, true);
    });

    it('begin/end — records phase', () => {
        const timer = createPhaseTimer('test');
        const end = timer.begin('async-step');
        end();
    });
});
