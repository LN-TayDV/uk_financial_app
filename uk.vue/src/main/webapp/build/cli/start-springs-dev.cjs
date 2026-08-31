// @ts-check
/**
 * RETIRED (Mandate B3 / Wave 5) — Spring/JVM product BE deleted.
 * Use: uk.vue/.../build/cli/run-be.cjs or uk.core `python manage.py runserver`.
 */
const RETIRED_MSG =
    'start-springs-dev retired — use run-be.cjs / uk.core python (manage.py runserver). '
    + 'Unset UK_BE_BACKEND or use UK_BE_BACKEND=python.';

function retired() {
    throw new Error(RETIRED_MSG);
}

async function startSpringsDev() {
    retired();
}

module.exports = { startSpringsDev, retired };
