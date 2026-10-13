/**
 * UI-MSG-002 â€” Warning / ui-notification layout owned by the component,
 * not page CSS or legacy absolute #operation-general-info.
 */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {describe, it} from 'node:test';

import {uiSrcRoot} from '../../../test/test-harness';

function declarationsOf(file: string): string {
    return readFileSync(join(uiSrcRoot(), file), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/(^|\s)\/\/.*$/gm, '$1');
}

const notification = declarationsOf('vue/feedback/NtsNotification.vue');
const opInfoLayout = declarationsOf('vue/style/shared/_operation-general-info.layout.scss');
const masterNotif = declarationsOf('vue/layout/UiMasterNotification.vue');
const frameShim = declarationsOf('vue/style/shims/frame-shim.scss');

describe('ui-notification CSS isolation (UI-MSG-002)', () => {
    it('owns flex strip (icon | message | close); in-page has no fixed #operation-general-info', () => {
        assert.match(notification, /class="ui-notification nts-ui-notification"/);
        assert.match(notification, /masterChrome được 'operation-info'/);
        assert.match(notification, /display:\s*flex/);
        assert.match(notification, /\.ui-notification__text\s*\{[\s\S]*?flex:\s*1\s+1\s+auto/);
        assert.match(notification, /\.ui-notification__close\s*\{[\s\S]*?position:\s*static/);
        assert.match(notification, /height:\s*auto/);
        assert.doesNotMatch(notification, /id="operation-info"/);
    });

    it('master chrome mixin is flex strip â€” not absolute icon/close', () => {
        assert.match(opInfoLayout, /@mixin ui-notification-strip-layout/);
        assert.match(opInfoLayout, /display:\s*flex/);
        assert.match(opInfoLayout, /position:\s*static/);
        assert.doesNotMatch(opInfoLayout, /left:\s*85px/);
        assert.doesNotMatch(opInfoLayout, /padding-left:\s*140px/);
        assert.doesNotMatch(opInfoLayout, /line-height:\s*12px/);
    });

    it('UiMasterNotification opts into masterChrome; frame-shim scopes #operation-general-info to master-wrapper', () => {
        assert.match(masterNotif, /master-chrome/);
        assert.match(frameShim, /div#master-wrapper\s*>\s*div#operation-info/);
        assert.match(frameShim, /ui-notification-strip-layout/);
    });
});
