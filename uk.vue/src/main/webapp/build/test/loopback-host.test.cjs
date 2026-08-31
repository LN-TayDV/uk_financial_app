// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const { DEV_HOST, loopbackHttpOptions, devBaseUrl } = require('../cli/lib/paths.cjs');

describe('loopback host', () => {
    it('DEV_HOST là IPv4 — không DNS localhost / ::1', () => {
        assert.equal(DEV_HOST, '127.0.0.1');
        assert.equal(devBaseUrl(8085), 'http://127.0.0.1:8085');
    });

    it('loopbackHttpOptions — family 4, host không bị extra ghi đè', () => {
        const opts = loopbackHttpOptions(8082, '/healthz', { host: 'localhost', family: 6, timeout: 9000 });
        assert.equal(opts.host, '127.0.0.1');
        assert.equal(opts.family, 4);
        assert.equal(opts.port, 8082);
        assert.equal(opts.path, '/healthz');
        assert.equal(opts.timeout, 9000);
    });
});
