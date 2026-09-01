import fs from "fs";
import path from "path";
import {fileURLToPath} from "url";

const webappRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const viewRoot = path.join(webappRoot, "view");

function walk(dir, out = []) {
    for (const ent of fs.readdirSync(dir, {withFileTypes: true})) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) walk(full, out);
        else if (ent.name === "index.vue" && path.basename(path.dirname(full)) === "a") out.push(full);
    }
    return out;
}

/**
 * Regex heuristic (not AST): same indentation suggests siblings.
 * Pattern: line with v-if at indent I, then later a span/help/unit line at indent I,
 * then later a v-else line at indent I — without another v-if/v-else-if at indent I in between closing the chain properly.
 */
const candidates = [];
for (const file of walk(viewRoot).sort()) {
    const src = fs.readFileSync(file, "utf8");
    const tm = src.match(/<template(\s[^>]*)?>/i);
    if (!tm) continue;
    const start = tm.index + tm[0].length;
    const end = src.lastIndexOf("</template>");
    const tmpl = src.slice(start, end);
    const lineOffset = src.slice(0, start).split(/\r?\n/).length;
    const lines = tmpl.split(/\r?\n/);

    for (let i = 0; i < lines.length; i++) {
        const mIf = lines[i].match(/^([ \t]*)<([a-zA-Z0-9-]+)([^>]*\bv-if\b[^>]*)/);
        if (!mIf || /\bv-else-if\b/.test(lines[i])) continue;
        const indent = mIf[1];
        const indentRe = new RegExp("^" + indent.replace(/\t/g, "\\t") + "<");

        let inter = null;
        for (let j = i + 1; j < lines.length; j++) {
            const L = lines[j];
            // deeper indent = nested inside v-if block (or other); skip for sibling detection
            if (L.trim() === "") continue;
            const lead = L.match(/^([ \t]*)/)[1];
            if (lead.length > indent.length) continue; // nested
            if (lead.length < indent.length) break; // left the parent

            // same indent = sibling candidate
            if (!indentRe.test(L) && lead.length === indent.length && L.trim().startsWith("</")) {
                // closing tag of parent-ish; keep scanning siblings after? actually close of v-if element
                continue;
            }
            if (lead.length !== indent.length) continue;

            if (/\bv-else-if\b/.test(L)) {
                inter = null; // chain continues
                continue;
            }
            if (/\bv-else\b/.test(L) && !/\bv-else-if\b/.test(L)) {
                if (inter) {
                    candidates.push({
                        file,
                        vIfLine: lineOffset + i,
                        interveningLine: inter.line,
                        intervening: inter.snippet,
                        vElseLine: lineOffset + j,
                        vElse: L.trim().slice(0, 140),
                    });
                }
                break;
            }
            // intervening sibling: span or help/unit
            if (
                /<span\b/i.test(L) ||
                /\bclass\s*=\s*["'][^"']*\b(help|unit)\b/i.test(L) ||
                /<(?:[a-zA-Z0-9-]*help|[a-zA-Z0-9-]*unit)\b/i.test(L)
            ) {
                if (!/\bv-if\b/.test(L) && !/\bv-else\b/.test(L) && !inter) {
                    inter = {line: lineOffset + j, snippet: L.trim().slice(0, 140)};
                }
            } else if (/^([ \t]*)<[a-zA-Z0-9-]+/.test(L) && !L.trim().startsWith("</")) {
                // other sibling breaks chain for our pattern; record only span/help/unit per request
                // if we already have inter and then another sibling before v-else, still valid for "preceded by"
                // if no inter yet, a non-matching sibling means v-else won't match our specific pattern
                if (!inter) {
                    // reset search from this point? stop this v-if's look-ahead for this pattern
                    // keep going in case span appears later before v-else
                }
            }
        }
    }
}

console.log("Regex same-indent adjacency candidates:", candidates.length);
for (const c of candidates) {
    console.log(`\n${c.file}:${c.vIfLine}`);
    console.log(`  intervening @${c.interveningLine}: ${c.intervening}`);
    console.log(`  v-else @${c.vElseLine}: ${c.vElse}`);
}
if (!candidates.length) console.log("None.");
