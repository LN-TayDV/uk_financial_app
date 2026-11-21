// @ts-check
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
    isVerbose,
    formatSec,
    viteLogLevel,
    PREFIX,
    parseLayerReports,
    printBuildSummary,
} = require('../cli/lib/build-log.cjs');

describe('build-log', () => {
    it('formatSec', () => {
        assert.equal(formatSec(1500), '1.5s');
    });

    it('viteLogLevel default is error', () => {
        const prev = process.env.UK_BUILD_VERBOSE;
        delete process.env.UK_BUILD_VERBOSE;
        assert.equal(viteLogLevel(), 'error');
        process.env.UK_BUILD_VERBOSE = prev;
    });

    it('PREFIX', () => {
        assert.equal(PREFIX, '[uk.build]');
    });

    it('parseLayerReports', () => {
        const stdout = [
            '__UK_LAYER__ ui skip',
            '__UK_LAYER__ runtime ok 3200',
            '__UK_LAYER__ screens ok 5100 built=2 skip=2',
        ].join('\n');
        const rows = parseLayerReports(stdout);
        assert.equal(rows.length, 3);
        assert.equal(rows[0].status, 'skip');
        assert.equal(rows[1].ms, 3200);
        assert.equal(rows[2].built, 2);
        assert.equal(rows[2].skip, 2);
    });

    it('isVerbose when UK_BUILD_VERBOSE=1', () => {
        const prev = process.env.UK_BUILD_VERBOSE;
        process.env.UK_BUILD_VERBOSE = '1';
        assert.equal(isVerbose(), true);
        process.env.UK_BUILD_VERBOSE = prev;
    });
});

describe('printBuildSummary', () => {
    it('formats one line summary', () => {
        const lines = [];
        const orig = console.log;
        console.log = (msg) => lines.push(msg);
        try {
            printBuildSummary(
                [
                    { name: 'ui', status: 'skip' },
                    { name: 'runtime', status: 'ok', ms: 1200 },
                    { name: 'screens', status: 'ok', ms: 3400, built: 2, skip: 2 },
                ],
                4600,
            );
        } finally {
            console.log = orig;
        }
        assert.match(lines[0], /\[uk\.build\] done 4\.6s/);
        assert.match(lines[0], /ui skip/);
        assert.match(lines[0], /runtime 1\.2s/);
        assert.match(lines[0], /screens 3\.4s \(2 built, 2 cached\)/);
    });
});
