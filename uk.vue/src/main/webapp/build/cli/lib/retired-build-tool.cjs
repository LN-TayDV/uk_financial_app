// @ts-check
/// <reference types="node" />
/**
 * Retired — former JVM build-tool bridge from npm.
 * Use: npm run / uk.core python (manage.py runserver).
 */

const RETIRED_MSG = 'Gradle retired — use npm run / uk.core python';

/**
 * @param {string[]} [_args]
 * @returns {never}
 */
function runRetiredBuildTool(_args) {
    console.error(RETIRED_MSG);
    process.exit(1);
}

module.exports = { runRetiredBuildTool, RETIRED_MSG };
