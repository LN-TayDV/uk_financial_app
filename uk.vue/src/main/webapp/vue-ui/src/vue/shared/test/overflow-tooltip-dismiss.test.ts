import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {loadHappyDom} from '../../../test/test-harness';
import {bindOverflowTooltipDismiss, collectScrollTargets,} from '../overflow-tooltip-dismiss';

loadHappyDom();

function scrollablePane(className: string): HTMLElement {
    const pane = document.createElement('div');
    pane.className = className;
    pane.style.overflow = 'auto';
    pane.style.height = '100px';
    pane.style.width = '200px';
    Object.defineProperty(pane, 'scrollHeight', {value: 400, configurable: true});
    Object.defineProperty(pane, 'clientHeight', {value: 100, configurable: true});
    Object.defineProperty(pane, 'scrollWidth', {value: 200, configurable: true});
    Object.defineProperty(pane, 'clientWidth', {value: 200, configurable: true});
    const inner = document.createElement('div');
    inner.style.height = '400px';
    inner.textContent = 'content';
    pane.appendChild(inner);
    return pane;
}

describe('collectScrollTargets', () => {
    it('láº¥y pháº§n tá»­ overflow:auto khi scrollHeight > clientHeight', () => {
        const root = document.createElement('div');
        document.body.appendChild(root);
        const pane = scrollablePane('ui-igtree-scrollbody');
        root.appendChild(pane);

        const targets = collectScrollTargets(root);
        assert.equal(targets.length, 1);
        assert.ok(targets[0].classList.contains('ui-igtree-scrollbody'));
    });

    it('bá» qua pháº§n tá»­ overflow:visible', () => {
        const root = document.createElement('div');
        const plain = document.createElement('div');
        plain.textContent = 'plain';
        root.appendChild(plain);
        document.body.appendChild(root);

        assert.deepEqual(collectScrollTargets(root), []);
    });
});

describe('bindOverflowTooltipDismiss', () => {
    it('unbind â€” gá»¡ listener scroll', () => {
        const root = document.createElement('div');
        document.body.appendChild(root);
        const pane = scrollablePane('ui-igtree-scrollbody');
        root.appendChild(pane);

        let dismissed = 0;
        const handle = bindOverflowTooltipDismiss(root, () => {
            dismissed += 1;
        });

        handle.unbind();
        pane.dispatchEvent(new Event('scroll'));
        assert.equal(dismissed, 0);
    });

    it('scroll â€” gá»i onDismiss qua container cuá»™n', () => {
        const root = document.createElement('div');
        document.body.appendChild(root);
        const pane = scrollablePane('ui-igtree-scrollbody');
        root.appendChild(pane);

        let dismissed = 0;
        const handle = bindOverflowTooltipDismiss(root, () => {
            dismissed += 1;
        });

        pane.dispatchEvent(new Event('scroll'));
        assert.equal(dismissed, 1);

        handle.unbind();
        pane.dispatchEvent(new Event('scroll'));
        assert.equal(dismissed, 1);
    });

    it('refreshScrollTargets â€” theo dÃµi vÃ¹ng cuá»™n thÃªm sau', () => {
        const root = document.createElement('div');
        document.body.appendChild(root);

        let dismissed = 0;
        const handle = bindOverflowTooltipDismiss(root, () => {
            dismissed += 1;
        });

        const pane = scrollablePane('late-scroll');
        root.appendChild(pane);
        handle.refreshScrollTargets();

        pane.dispatchEvent(new Event('scroll'));
        assert.equal(dismissed, 1);

        handle.unbind();
    });
});
