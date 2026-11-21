// @ts-check
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { parseBeanScreen } = require('../codegen/parse-screen-bean.cjs');

describe('parse-screen-bean — defineScreenRegistration', () => {
    it('@Bean(REG) với defineScreenRegistration — vẫn parse path', () => {
        const code = `
import { Bean, defineScreenRegistration, ScreenModel } from '@common/screen';

const FFR001_A_REG = defineScreenRegistration({
    path: 'ffr/001/a',
    layout: { screenTitle: 'FFR 001' },
});

@Bean(FFR001_A_REG)
export class Ffr001A extends ScreenModel {
    init() {}
    mount() {}
    destroy() {}
}
`;
        const parsed = parseBeanScreen(code);
        assert.ok(parsed);
        assert.equal(parsed.path, 'ffr/001/a');
        assert.equal(parsed.className, 'Ffr001A');
    });
});
