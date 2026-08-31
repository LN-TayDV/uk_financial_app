// @ts-check
/// <reference types="node" />
/**
 * CLI build/start module — retired (former JVM WAR lifecycle).
 * Use: npm run / uk.core python.
 */
const { line } = require('./lib/build-log.cjs');
const { RETIRED_MSG } = require('./lib/retired-build-tool.cjs');

const rawArgs = process.argv.slice(2);
const args = rawArgs.filter((a) => !a.startsWith('--'));
const [cmd] = args;

if (cmd) {
    console.error(RETIRED_MSG);
    console.error('  module WAR lifecycle removed — use npm run uk -- build / npm run dev');
    console.error('  BE: cd uk.core && python manage.py runserver 8082');
    process.exit(1);
}

line('uk-module — retired (no WAR / JVM build)');
line('  FE: npm run uk -- build | npm run uk -- dev <module>');
line('  BE: cd uk.core && python manage.py runserver 8082');
process.exit(0);
