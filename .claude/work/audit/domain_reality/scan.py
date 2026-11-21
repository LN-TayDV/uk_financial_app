import os, re, json

ROOT = r"C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/screens"
VIEWS = os.path.join(ROOT, "prototype/src/views")
SRC   = os.path.join(ROOT, "prototype/src")
OUT = os.path.dirname(os.path.abspath(__file__))

TYPES = ("DISPLAY","NAV","NAVIGATION","SELECT","FILTER","COMMAND","STATUS","KPI",
         "ANALYSIS","FEEDBACK","INPUT","OUTPUT","DATA","TABLE","CHART","ACTION",
         "ENTITY","VALUE OBJECT","DOMAIN EVENT","SERVICE","RULE","METRIC","REUSED")

def read(p):
    try: return open(p, encoding='utf-8', errors='replace').read()
    except Exception: return ""

def strip_comments(src):
    src = re.sub(r"/\*.*?\*/", " ", src, flags=re.S)
    src = re.sub(r"(?m)^\s*//.*$", " ", src)
    src = re.sub(r"(?<![:'\"\w])//[^\n]*", " ", src)
    src = re.sub(r"<!--.*?-->", " ", src, flags=re.S)
    return src

def read_code(d, skip_tests=True):
    raw = ""; code = ""
    for fn in sorted(os.listdir(d)):
        p = os.path.join(d, fn)
        if os.path.isfile(p) and fn.endswith((".vue", ".ts")):
            if skip_tests and fn.endswith(".test.ts"):
                continue
            s = read(p); raw += "\n" + s
            code += "\n" + strip_comments(s)
    return raw, code

def read_code_recursive(d, skip_tests=True):
    raw = ""; code = ""
    for dp, dn, fns in os.walk(d):
        for fn in sorted(fns):
            if fn.endswith((".vue", ".ts")):
                if skip_tests and fn.endswith(".test.ts"):
                    continue
                s = read(os.path.join(dp, fn)); raw += "\n" + s
                code += "\n" + strip_comments(s)
    return raw, code

STOP = set("""id name type value status date amount total code key field fields description note notes label currency unit level icon color tag action title text row rows data list items item index count detail details source target from to page size sort order group kind path url link number string boolean object any null true false undefined display table filter chart button tab modal column columns classname uuid
""".split())

def uniq(seq):
    out=[]; seen=set()
    for x in seq:
        if x not in seen: seen.add(x); out.append(x)
    return out

def sections(txt, titles):
    for m in re.finditer(r"(?ms)^##+\s*(?:\d+[.)]\s*)?(?:" + titles + r")[^\n]*$(.*?)(?=^##\s|\Z)", txt):
        yield m.group(1)

def head_names(section, levels=r"#{2,4}"):
    return [m.group(1) for m in re.finditer(r"(?m)^" + levels + r"\s*`?([A-Za-z][A-Za-z0-9_]{2,})`?", section)]

# ---- extractors (same as validated scan.py) ----
def extract_entities(etxt, dtxt):
    e = []
    for m in re.finditer(r"(?m)^##+\s*Entities?\s*[:\-]\s*`?([A-Za-z0-9_]+)`?", etxt): e.append(m.group(1))
    for m in re.finditer(r"(?m)^##+\s*Entity\s*:\s*`?([A-Za-z0-9_]+)`?", etxt): e.append(m.group(1))
    for src in (etxt, dtxt):
        for s in sections(src, r"Entity & Aggregate Root|Entity and Aggregate Root|Entity Model|Entities?"):
            for x in re.finditer(r"(?m)^#{2,4}\s*(?:\d+(?:\.\d+)*[.)]?\s*)?`?([A-Z][A-Za-z0-9_]{2,})`?\s*(?:\(Aggregate Root\))?", s): e.append(x.group(1))
        for x in re.finditer(r"(?m)^#{2,4}\s*(?:\d+(?:\.\d+)*[.)]?\s*)?`?([A-Z][A-Za-z0-9_]{2,})`?\s*\((?:Aggregate Root|Entity|Read-only projection)[^)]*\)", src): e.append(x.group(1))
    for s in sections(etxt, r"Entities|Entity\s*\(|Entity List|Entity Fields|Entity & Aggregate Root|Entity and Aggregate Root|Aggregate Root"):
        e += head_names(s, r"#{3,4}")
    for s in sections(etxt, r"Tables"):
        e += [m.group(1) for m in re.finditer(r"(?m)^###\s*`?([a-z][a-z0-9_]{2,})`?", s)]
    for m in re.finditer(r"(?m)^\|\s*`([A-Z][A-Za-z0-9_]{2,})`\s*\|\s*Aggregate Root", dtxt + etxt): e.append(m.group(1))
    for s in sections(dtxt, r"Entities|Core Entities|Entity Model|Entity & Aggregate Root|Entity and Aggregate Root|Aggregate Root"):
        e += head_names(s, r"#{3,4}")
    return uniq([x for x in e if x])

def extract_vos(etxt, dtxt):
    v = []
    for src in (etxt, dtxt):
        for s in sections(src, r"Value Objects?|VOs?\b"):
            v += head_names(s, r"#{2,4}")
        for s in sections(src, r"Core Domain Concepts|Ubiquitous Language|Business Concepts"):
            for x in re.finditer(r"(?m)^\|\s*`?([A-Za-z][A-Za-z0-9_]{2,})`?\s*\|\s*Value ?Object", s): v.append(x.group(1))
    return uniq(v)

def extract_enums(etxt, dtxt):
    e = []
    for src in (etxt, dtxt):
        for s in sections(src, r"Enums?|Value Enums"):
            e += head_names(s, r"#{2,4}")
    return uniq(e)

def extract_events(dtxt):
    ev = []
    for s in sections(dtxt, r"[^\n]*Domain Events?|Events?|Domain Event List"):
        for m in re.finditer(r"(?m)^\|\s*`?([A-Z][A-Za-z0-9_]{3,})`?\s*\|", s): ev.append(m.group(1))
    for m in re.finditer(r"(?m)^\|\s*\*\*(?:Domain )?Events?\*\*\s*\|(.*)$", dtxt):
        for mm in re.finditer(r"`([A-Z][A-Za-z0-9_]{3,})`", m.group(1)): ev.append(mm.group(1))
    return uniq([x for x in ev if x not in ("Event","Events","Domain","Event Name","Domain Event")])

def extract_service_methods(dtxt):
    mm = []
    for m in re.finditer(r"(?ms)class\s+(\w*Service\w*)\s*\{(.*?)\n\}", dtxt):
        for x in re.finditer(r"(?m)^\s*(?:public\s+|private\s+|protected\s+|static\s+|async\s+|readonly\s+)*([a-z][A-Za-z0-9_]{2,})\s*\(", m.group(2)): mm.append(x.group(1))
    for m in re.finditer(r"(?m)^\|\s*ALGO-\d+\s*\|(.*)$", dtxt):
        for x in re.finditer(r"`([a-z][A-Za-z0-9_]{2,})`", m.group(1)): mm.append(x.group(1))
    for m in re.finditer(r"(?m)^\|\s*\*\*(?:Service|Domain Service|Service Method|Method)\*\*\s*\|(.*)$", dtxt):
        for x in re.finditer(r"`([a-z][A-Za-z0-9_]{2,})`", m.group(1)): mm.append(x.group(1))
    for s in sections(dtxt, r"(?:\d+[.)]\s*)?(?:Domain )?Services?\b"):
        for x in re.finditer(r"(?m)^\s*(?:async\s+)?([a-z][A-Za-z0-9_]{2,})\s*\([^)]*\)\s*:", s): mm.append(x.group(1))
    for x in re.finditer(r"(?m)^\s*(?:async\s+)?([a-z][A-Za-z0-9_]{2,})\s*\([^)]*\)\s*:\s*[A-Z]", dtxt): mm.append(x.group(1))
    for m in re.finditer(r"(?ms)(?:export\s+)?interface\s+\w+\s*\{(.*?)\n\}", dtxt):
        for x in re.finditer(r"(?m)^\s*(?:readonly\s+)?([a-z][A-Za-z0-9_]{2,})\s*\(", m.group(1)): mm.append(x.group(1))
    for x in re.finditer(r"(?m)^\s*(?:public\s+|private\s+|static\s+|async\s+)*([a-z][A-Za-z0-9_]{2,})\s*\([^)]*\)\s*[:{]", dtxt): mm.append(x.group(1))
    return uniq(mm)

def extract_dto_fields(dtxt, etxt):
    f = set()
    for line in dtxt.splitlines():
        if not line.strip().startswith("|"): continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if not any(c.upper() in TYPES for c in cells): continue
        for c in cells:
            for x in re.finditer(r"\b([A-Z][A-Za-z0-9_]*)\.([a-z][A-Za-z0-9_]*)", c):
                f.add(x.group(2))   # field name only
                f.add(x.group(0))   # Type.field
    for src in (etxt, dtxt):
        for s in sections(src, r"DTOs?|Request/Response"):
            for x in re.finditer(r"(?m)^\|\s*`?([a-z][A-Za-z0-9_]{1,})`?\s*\|", s):
                if x.group(1) not in STOP: f.add(x.group(1))
    for src in (etxt, dtxt):
        for m in re.finditer(r"(?:export\s+)?interface\s+(\w*(?:Request|Response|DTO|VO|VM|Payload|Result|Input|Output|Item|Entity|Query|Command))\b[^{]*\{(.*?)\n\}", src):
            for x in re.finditer(r"(?m)^\s*(?:readonly\s+)?([a-z][A-Za-z0-9_]{1,})\??\s*:", m.group(2)):
                if x.group(1) not in STOP: f.add(x.group(1))
    return sorted(f)

def extract_dto_types(dtxt, etxt):
    n = set()
    for src in (etxt, dtxt):
        for x in re.finditer(r"(?:export\s+)?(?:interface|type|class)\s+([A-Z][A-Za-z0-9_]{2,})", src): n.add(x.group(1))
    return sorted(n)

def extract_entity_fields(etxt):
    fields = set()
    for line in etxt.splitlines():
        if not line.strip().startswith("|"): continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if not cells: continue
        c0 = cells[0].strip("`* ")
        if re.fullmatch(r"[a-z][a-z0-9_]*", c0) and len(c0) > 1 and c0 not in STOP: fields.add(c0)
        m0 = re.fullmatch(r"`([a-z][A-Za-z0-9_]*)`", cells[0].strip())
        if m0 and m0.group(1) not in STOP: fields.add(m0.group(1))
    return sorted(fields)

def norm_variants(name):
    """Return identifier variants to match across doc/code naming conventions."""
    out = [name]
    # snake_case <-> PascalCase
    if "_" in name:
        parts = [p for p in name.split("_") if p]
        out.append("".join(p[:1].upper() + p[1:] for p in parts))
        out.append("_".join(parts))
    # doc VO suffix: TaxLotVO -> TaxLot, TaxLiabilityVO -> TaxLiability
    if name.endswith("VO"):
        out.append(name[:-2])
    # plural <-> singular (readily): append 's' if ends in consonant + 'y'? keep simple
    if name.endswith("y"):
        out.append(name[:-1] + "ies")
    elif not name.endswith("s"):
        out.append(name + "s")
    return list(dict.fromkeys(out))

def hit(name, hay):
    for v in norm_variants(name):
        if re.search(r"(?<![A-Za-z0-9_$])" + re.escape(v) + r"(?![A-Za-z0-9_$])", hay):
            return True
    return False

# ---- global prototype code (non-test) ----
GLOBAL_RAW, GLOBAL_CODE = read_code_recursive(SRC, skip_tests=True)
SHARED_RAW, SHARED_CODE = read_code_recursive(os.path.join(SRC,"types"), skip_tests=True)

results = []
for dirpath, dirnames, filenames in os.walk(ROOT):
    if "prototype" in dirpath or "uk-html" in dirpath:
        dirnames[:] = []; continue
    rel = os.path.relpath(dirpath, ROOT).replace("\\","/")
    if rel == ".": continue
    dtxt = read(os.path.join(dirpath,"domain/design.md"))
    etxt = read(os.path.join(dirpath,"entity/design.md"))
    if not dtxt and not etxt: continue
    parts = rel.split("/")
    key = "/".join(parts[:3]) if len(parts) >= 3 else rel
    pdir = os.path.join(VIEWS, key.lower())
    if not os.path.isdir(pdir):
        results.append({"screen": key, "no_prototype": True}); continue
    lraw, lcode = read_code(pdir)
    arts = {
        "ent":  extract_entities(etxt, dtxt),
        "vo":   extract_vos(etxt, dtxt),
        "enum": extract_enums(etxt, dtxt),
        "ev":   extract_events(dtxt),
        "svc":  extract_service_methods(dtxt),
        "dto":  extract_dto_fields(dtxt, etxt),
        "dtype":extract_dto_types(dtxt, etxt),
        "efld": extract_entity_fields(etxt),
    }
    r = {"screen": key, "no_prototype": False,
         "pdir": os.path.relpath(pdir, ROOT).replace("\\","/"),
         "files": sorted(f for f in os.listdir(pdir) if f.endswith((".vue",".ts"))),
         "has_domain": bool(dtxt), "has_entity": bool(etxt)}
    for lab, names in arts.items():
        if not names:
            r[lab] = {"n":0,"local":[],"shared":[],"global":[],"miss":[]}; continue
        L=[];S=[];G=[];M=[]
        for n in names:
            if hit(n, lcode): L.append(n)
            elif hit(n, GLOBAL_CODE):
                if hit(n, SHARED_CODE): S.append(n)
                else: G.append(n)
            else: M.append(n)
        r[lab] = {"n":len(names),"local":L,"shared":S,"global":G,"miss":M}
    results.append(r)

json.dump(results, open(os.path.join(OUT,"raw.json"),"w",encoding="utf-8"), indent=1, ensure_ascii=False)
print("screens",len(results))
for k in ["ent","vo","enum","ev","svc","dto","efld","dtype"]:
    z=[r["screen"] for r in results if r[k]["n"]==0]
    print(k,"zero:",len(z))
