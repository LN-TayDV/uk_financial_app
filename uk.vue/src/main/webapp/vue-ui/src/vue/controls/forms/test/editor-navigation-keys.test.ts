import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {isEditorNavigationKey} from '../editor-navigation-keys';

describe('editor-navigation-keys', () => {
    it('isEditorNavigationKey', () => {
        assert.equal(isEditorNavigationKey(9), true);
        assert.equal(isEditorNavigationKey(65), false);
    });
});
