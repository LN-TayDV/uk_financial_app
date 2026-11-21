// @ts-check
/** uk.cjs CLI 引数ヘルパー */

/** @param {string[]} args @param {string} flag */
function hasFlag(args, flag) {
    return args.includes(flag);
}

/** @param {string[]} args */
function positional(args) {
    return args.filter((a) => !a.startsWith('--') && !isAppFlagValue(args, a));
}

/** @param {string[]} args @param {string} token */
function isAppFlagValue(args, token) {
    const idx = args.indexOf('--app');
    return idx >= 0 && args[idx + 1] === token;
}

/**
 * --app fn|at|com|all → UK_WEBAPP env
 * @param {string[]} args
 * @returns {string[]}
 */
function stripWebAppArg(args) {
    const idx = args.indexOf('--app');
    if (idx < 0) {
        return args;
    }
    const appId = args[idx + 1];
    if (appId) {
        process.env.UK_WEBAPP = appId;
    }
    const next = args.slice();
    next.splice(idx, appId ? 2 : 1);
    return next;
}

module.exports = { hasFlag, positional, stripWebAppArg };
