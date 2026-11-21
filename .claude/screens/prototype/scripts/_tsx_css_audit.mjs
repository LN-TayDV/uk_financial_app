import {readFileSync, readdirSync, existsSync} from 'node:fs'
import {join, dirname} from 'node:path'

const SRC = 'src'
const screens = []
function walk(dir) {
    for (const e of readdirSync(dir, {withFileTypes: true})) {
        const p = join(dir, e.name)
        if (e.isDirectory()) walk(p)
        else if (e.name === 'index.vue' && p.includes(join('views', 'tsx'))) screens.push(p)
    }
}
walk(join(SRC, 'views', 'tsx'))

function classesIn(tpl) {
    const set = new Set()
    for (const m of tpl.matchAll(/class="([^"{]*)"/g)) {
        for (const c of m[1].split(/\s+/)) if (c) set.add(c)
    }
    for (const m of tpl.matchAll(/:class="([^"]*)"/g)) {
        for (const cm of m[1].matchAll(/'([^']*)'/g)) {
            for (const c of cm[1].split(/\s+/)) if (c && !c.includes('{') && !c.includes('}')) set.add(c)
        }
    }
    return set
}
function definedIn(css) {
    const set = new Set()
    for (const m of css.matchAll(/\.([a-zA-Z0-9_-]+)/g)) set.add(m[1])
    return set
}

const shared = definedIn(readFileSync(join(SRC, 'views/tsx/tsx.shared.css'), 'utf8'))
const compDefined = definedIn(readFileSync(join(SRC, 'components/tsx/tsxMetricDetail.style.css'), 'utf8'))

let totalMissing = 0
for (const s of screens) {
    const vue = readFileSync(s, 'utf8')
    const tpl = vue.slice(0, vue.indexOf('<script'))
    const used = classesIn(tpl)
    const m = vue.match(/<style[^>]*src="\.\/([^"]+)"/)
    let own = new Set()
    if (m) {
        const p = join(dirname(s), m[1])
        if (existsSync(p)) own = definedIn(readFileSync(p, 'utf8'))
    }
    const missing = [...used].filter(c => !shared.has(c) && !own.has(c) && !compDefined.has(c)).sort()
    totalMissing += missing.length
    console.log('\n' + s + '  (own:' + own.size + ')')
    console.log(missing.length ? '  MISSING: ' + missing.join(', ') : '  OK - all defined')
}
console.log('\nTOTAL MISSING:', totalMissing)
