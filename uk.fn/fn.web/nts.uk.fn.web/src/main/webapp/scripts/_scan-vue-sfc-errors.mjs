import fs from "fs";
import path from "path";
import {fileURLToPath} from "url";
import {createRequire} from "module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webappRoot = path.resolve(__dirname, "..");
const viewRoot = path.join(webappRoot, "view");
const compilerPath =
    "C:\\Users\\tay.dv_3si\\Documents\\Financial-app\\financial-app\\financial-app\\uk.vue\\src\\main\\webapp\\node_modules\\@vue\\compiler-sfc";

const require = createRequire(
    path.join(
        "C:\\Users\\tay.dv_3si\\Documents\\Financial-app\\financial-app\\financial-app\\uk.vue\\src\\main\\webapp\\node_modules",
        "package.json"
    )
);
const {parse, compileTemplate} = require("@vue/compiler-sfc");
const pkg = require("@vue/compiler-sfc/package.json");

function walk(dir, out = []) {
    for (const ent of fs.readdirSync(dir, {withFileTypes: true})) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) walk(full, out);
        else if (ent.isFile() && ent.name === "index.vue") {
            if (path.basename(path.dirname(full)) === "a") out.push(full);
        }
    }
    return out;
}

function formatErr(e) {
    if (!e) return String(e);
    if (typeof e === "string") return e;
    const loc = e.loc?.start
        ? ` (line ${e.loc.start.line}, col ${e.loc.start.column})`
        : "";
    return `${e.message || e.msg || String(e)}${loc}`;
}

function compileErrorsForFile(file) {
    const source = fs.readFileSync(file, "utf8");
    const errors = [];
    let descriptor;
    try {
        const parsed = parse(source, {filename: file, sourceMap: false});
        descriptor = parsed.descriptor;
        for (const e of parsed.errors || []) errors.push(formatErr(e));
    } catch (e) {
        return [formatErr(e)];
    }

    if (descriptor?.template) {
        try {
            const result = compileTemplate({
                source: descriptor.template.content,
                filename: file,
                id: "x" + Buffer.from(file).toString("hex").slice(0, 8),
                compilerOptions: {
                    onError(err) {
                        const msg = formatErr(err);
                        if (!errors.includes(msg)) errors.push(msg);
                    },
                },
            });
            for (const e of result.errors || []) {
                const msg = formatErr(e);
                if (!errors.includes(msg)) errors.push(msg);
            }
        } catch (e) {
            errors.push(formatErr(e));
        }
    }
    return errors;
}

/** Tokenize template into open/close/self-close with line numbers (file-absolute). */
function tokenize(template, lineOffset) {
    const tokens = [];
    const re =
        /<!--[\s\S]*?-->|<\/([a-zA-Z0-9-]+)\s*>|<([a-zA-Z0-9-]+)([^>]*?)\s*(\/?)\s*>/g;
    let m;
    while ((m = re.exec(template))) {
        const absLine = lineOffset + template.slice(0, m.index).split(/\r?\n/).length - 1;
        if (m[0].startsWith("<!--")) continue;
        if (m[0].startsWith("</")) {
            tokens.push({type: "close", tag: m[1].toLowerCase(), line: absLine, raw: m[0]});
            continue;
        }
        const tag = m[2].toLowerCase();
        const attrs = m[3] || "";
        const self =
            m[4] === "/" ||
            /^(img|input|br|hr|meta|link|area|base|col|embed|source|track|wbr|nts-form-label|nts-button)$/i.test(
                tag
            );
        const hasVif = /\bv-if\s*=/.test(attrs) || /(^|\s)v-if(\s|=|$)/.test(attrs);
        const hasVelseif = /\bv-else-if\s*=/.test(attrs);
        const hasVelse = /\bv-else\b/.test(attrs) && !hasVelseif;
        tokens.push({
            type: self ? "self" : "open",
            tag,
            attrs,
            line: absLine,
            raw: m[0].slice(0, 160),
            hasVif,
            hasVelseif,
            hasVelse,
            isIntervening:
                tag === "span" ||
                /\bclass\s*=\s*["'][^"']*\b(help|unit)\b/i.test(attrs) ||
                /\b(help|unit)\b/i.test(tag),
        });
    }
    return tokens;
}

/**
 * Find v-else whose immediately preceding sibling (same parent depth) is NOT
 * a v-if / v-else-if element — classic broken adjacency when a span/help/unit
 * sibling sits between v-if and v-else.
 */
function adjacencyCandidates(file, source) {
    const tmplMatch = source.match(/<template(\s[^>]*)?>/i);
    if (!tmplMatch) return [];
    const start = tmplMatch.index + tmplMatch[0].length;
    // Find matching </template> — last one at root is fine for SFCs with one template
    const end = source.lastIndexOf("</template>");
    if (end < start) return [];
    const template = source.slice(start, end);
    const lineOffset = source.slice(0, start).split(/\r?\n/).length;
    const tokens = tokenize(template, lineOffset);

    // Walk with depth; record siblings lists per parent depth stack frame
    const stack = [{children: []}];
    for (const t of tokens) {
        if (t.type === "open") {
            const node = {...t, children: []};
            stack[stack.length - 1].children.push(node);
            stack.push(node);
        } else if (t.type === "self") {
            stack[stack.length - 1].children.push({...t, children: []});
        } else if (t.type === "close") {
            // pop until matching tag or root
            while (stack.length > 1) {
                const top = stack.pop();
                if (top.tag === t.tag) break;
            }
        }
    }

    const hits = [];

    function walkNodes(nodes) {
        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (n.hasVelse) {
                // look backward for nearest conditional sibling
                let j = i - 1;
                // skip text-less; our tree only has elements
                while (j >= 0) {
                    const prev = nodes[j];
                    if (prev.hasVif || prev.hasVelseif) {
                        // adjacent — OK
                        break;
                    }
                    if (prev.isIntervening || prev.tag === "span") {
                        // Find earlier v-if in sibling list
                        let k = j - 1;
                        while (k >= 0 && !(nodes[k].hasVif || nodes[k].hasVelseif)) k--;
                        if (k >= 0 && (nodes[k].hasVif || nodes[k].hasVelseif)) {
                            hits.push({
                                file,
                                vIfLine: nodes[k].line,
                                interveningLine: prev.line,
                                intervening: prev.raw.replace(/\s+/g, " ").trim(),
                                vElseLine: n.line,
                                vElse: n.raw.replace(/\s+/g, " ").trim(),
                            });
                        }
                        break;
                    }
                    // other intervening element also breaks adjacency
                    let k = j - 1;
                    while (k >= 0 && !(nodes[k].hasVif || nodes[k].hasVelseif)) k--;
                    if (k >= 0 && (nodes[k].hasVif || nodes[k].hasVelseif)) {
                        // only report if intervening matches span/help/unit pattern
                        if (prev.isIntervening || prev.tag === "span") {
                            hits.push({
                                file,
                                vIfLine: nodes[k].line,
                                interveningLine: prev.line,
                                intervening: prev.raw.replace(/\s+/g, " ").trim(),
                                vElseLine: n.line,
                                vElse: n.raw.replace(/\s+/g, " ").trim(),
                            });
                        }
                    }
                    break;
                }
            }
            if (n.children?.length) walkNodes(n.children);
        }
    }

    walkNodes(stack[0].children);
    return hits;
}

// Sanity: intentional broken adjacency must error
{
    const bad = `<template>\n<div v-if="a">x</div>\n<span class="unit">y</span>\n<div v-else>z</div>\n</template>`;
    const p = parse(bad, {filename: "sanity.vue"});
    const r = compileTemplate({
        source: p.descriptor.template.content,
        filename: "sanity.vue",
        id: "sanity",
    });
    console.log("compiler-sfc version:", pkg.version);
    console.log(
        "sanity broken adjacency errors:",
        (r.errors || []).map((e) => e.message || String(e))
    );
}

const files = walk(viewRoot).sort();
const failing = [];
const allAdj = [];

for (const file of files) {
    const source = fs.readFileSync(file, "utf8");
    const errs = compileErrorsForFile(file);
    if (errs.length) failing.push({file, errors: errs});
    const adj = adjacencyCandidates(file, source);
    for (const a of adj) allAdj.push(a);
}

console.log("\n=== SCAN SUMMARY ===");
console.log(`Files scanned: ${files.length}`);
console.log(`Files with compile errors: ${failing.length}`);
console.log(`Adjacency candidates (span/help/unit sibling): ${allAdj.length}`);

if (failing.length === 0) {
    console.log("\nCOMPILE: 0 errors — all SFCs parse+compileTemplate cleanly.");
} else {
    console.log("\n=== COMPILE ERRORS ===");
    for (const f of failing) {
        console.log(`\nFILE: ${f.file}`);
        for (const e of f.errors) console.log(`  ERROR: ${e}`);
    }
}

console.log("\n=== V-ELSE ADJACENCY CANDIDATES ===");
if (!allAdj.length) console.log("None found.");
else {
    for (const a of allAdj) {
        console.log(
            `\n${a.file}:${a.vIfLine}` +
            `\n  intervening @${a.interveningLine}: ${a.intervening}` +
            `\n  v-else @${a.vElseLine}: ${a.vElse}`
        );
    }
}

fs.writeFileSync(
    path.join(__dirname, "_scan-vue-sfc-errors-report.json"),
    JSON.stringify({scanned: files.length, compiler: pkg.version, failing, adjacency: allAdj}, null, 2)
);
