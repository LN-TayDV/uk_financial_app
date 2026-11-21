// @ts-check
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { describe, it } = require('node:test');

const {
    htmlHasVueImportMap,
    assertGeneratedHtmlHasVueImportMap,
} = require('../cli/lib/assert-generated-importmap.cjs');

describe('assert-generated-importmap', () => {
    it('htmlHasVueImportMap — requires importmap + vue key', () => {
        assert.equal(htmlHasVueImportMap('<html></html>'), false);
        assert.equal(
            htmlHasVueImportMap('<script type="importmap">{"imports":{"vue":"/x.js"}}</script>'),
            true,
        );
        assert.equal(
            htmlHasVueImportMap('<script type="importmap">{"imports":{"react":"/x.js"}}</script>'),
            false,
        );
    });

    it('assertGeneratedHtmlHasVueImportMap — skip missing root', () => {
        // Live hub may exist; function should not throw when all files ok or empty walk
        const result = assertGeneratedHtmlHasVueImportMap({ fail: false });
        assert.equal(typeof result.ok, 'boolean');
        assert.ok(Array.isArray(result.missing));
    });
});
