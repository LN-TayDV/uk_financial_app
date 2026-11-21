import re, json
from pathlib import Path
base=Path('.claude')
evo=base/'work'/'book-research-evolution'
reg=(base/'work'/'evidence'/'book-research'/'evidence-registry.md').read_text(encoding='utf-8',errors='ignore')
# extract table rows from section 3 (BR-02 actual) up to section 4 header
m=re.search(r"## 3\. Bản ghi BR-02 .*?\n(.*?)\n---\n\n## 4\.", reg, re.S)
rows=[]
if m:
    block=m.group(1)
    for line in block.splitlines():
        if line.startswith('| BR-02') or line.startswith('| BR-02-'):
            parts=[p.strip() for p in line.strip().strip('|').split('|')]
            if len(parts)>=10:
                rows.append(parts)
# also addendum 3b
m2=re.search(r"### 3b\. Bản ghi BR-02 .*?\n(.*?)\n\n> \*\*Change record", reg, re.S)
if m2:
    for line in m2.group(1).splitlines():
        if line.startswith('| BR-02'):
            parts=[p.strip() for p in line.strip().strip('|').split('|')]
            if len(parts)>=10:
                rows.append(parts)
# build seed entries (unique by evidence_id)
seen=set(); seeds=[]
for p in rows:
    eid=p[0]
    if eid in seen or eid=='evidence_id': continue
    seen.add(eid)
    book=p[1]; chapter=p[2]; page=p[4] if len(p)>4 else ''; content=p[5] if len(p)>5 else ''
    vstatus=p[6] if len(p)>6 else ''
    linked=p[7] if len(p)>7 else ''
    test=p[8] if len(p)>8 else ''
    val=p[9] if len(p)>9 else ''
    # disposition heuristic
    disp='INTEGRATE_EXISTING_DOMAIN'
    target_dom=''; target_scr=''
    txt=(content+' '+linked).lower()
    if 'wacc' in txt or 'capm' in txt or 'dcf' in txt or 'gordon' in txt or 'irr' in txt or 'cagr' in txt or 'leverage' in txt or 'dupont' in txt:
        target_dom='CFN/FRM/TSX'
    if 'portfolio' in txt or 'var-cov' in txt or 'gmvp' in txt or 'efficient' in txt or 'sharpe' in txt or 'treynor' in txt or 'drawdown' in txt or 'var' in txt or 'sortino' in txt or 'correlation' in txt:
        target_dom=('ANL/PFL' if not target_dom else target_dom+';ANL/PFL')
    if 'backtest' in txt or 'kelly' in txt or 'cppi' in txt or 'stop loss' in txt:
        target_dom='ANL/ORD/Risk'
    if 'cash' in txt or 'scenario' in txt or 'probability of negative' in txt or 'working' in txt or 'dso' in txt or 'ccc' in txt:
        target_dom=('CAS/APA/CFN' if not target_dom else target_dom+';CAS/APA')
    if 'no_evid' in eid.lower() or val.upper() in ('NO_EVIDENCE','DO-NOT-TRACE'):
        disp='REFERENCE_WITH_JUSTIFICATION'
    elif 'domain_gap' in (val+ ' '+content).lower():
        disp='ADD_BUSINESS_CAPABILITY'
    elif 'not_applicable' in (val+' '+vstatus).lower():
        disp='REFERENCE_WITH_JUSTIFICATION'
    elif 'out_of_scope' in (val+' '+content).lower():
        disp='REFERENCE_WITH_JUSTIFICATION'
    seeds.append({'eid':eid,'book':book,'chapter':chapter,'page':page,'content':content,'vstatus':vstatus,'linked':linked,'test':test,'val':val,'disp':disp,'dom':target_dom})

# write knowledge disposition seed table (append below header)
disp_path=evo/'KNOWLEDGE_DISPOSITION_REGISTER.md'
base_md=disp_path.read_text(encoding='utf-8',errors='ignore')
# keep header up to table header
header = base_md.split('\n| knowledge_id |')[0]
lines=[header, '| knowledge_id | book | chapter/section | page/evidence | summary | disposition | target_domain | target_capability/screen | rationale | status | linked_evidence_id |', '|---|---|---|---|---|---|---|---|---|---|---|']
for idx,s in enumerate(seeds,1):
    kid=f"KI-BR02-{idx:04d}"
    summ=s['content'].replace('|','/').replace('\n',' ')[:180]
    book=s['book'].replace('|','/')[:120]
    chap=str(s['chapter']).replace('|','/')
    page=str(s['page']).replace('|','/')
    rat=(s['val'] or s['vstatus'] or 'seeded from BR-02 evidence').replace('|','/')[:160]
    status='SEEDED_NEEDS_DEEP_REVIEW'
    lines.append(f"| {kid} | {book} | {chap} | {page} | {summ} | {s['disp']} | {s['dom'] or 'TBD'} | TBD (map to capability/screen in B3+) | {rat} | {status} | {s['eid']} |")
disp_path.write_text('\n'.join(lines)+'\n', encoding='utf-8')

# utilization matrix seed
util=evo/'KNOWLEDGE_UTILIZATION_MATRIX.md'
uhead=util.read_text(encoding='utf-8',errors='ignore').split('\n| knowledge_id |')[0]
ul=[uhead,'| knowledge_id | topic | source_book(s) | disposition | domain/context | capability | screen/spec impact | calculation/model impact | data/rule impact | status | notes |','|---|---|---|---|---|---|---|---|---|---|---|']
for idx,s in enumerate(seeds,1):
    kid=f"KI-BR02-{idx:04d}"
    topic=s['content'].split(',')[0].replace('|','/')[:80]
    ul.append(f"| {kid} | {topic} | {s['book'].replace('|','/')[:60]} | {s['disp']} | {s['dom'] or 'TBD'} | TBD | TBD | TBD | TBD | SEEDED | {s['eid']} {s['val'][:40].replace('|','/')} |")
util.write_text('\n'.join(ul)+'\n',encoding='utf-8')

# traceability seed
tr=evo/'KNOWLEDGE_TO_DOMAIN_TRACEABILITY.md'
thead=tr.read_text(encoding='utf-8',errors='ignore').split('\n| knowledge_id |')[0]
tl=[thead,'| knowledge_id | evidence_id | book | chapter | page/section | disposition | domain | bounded_context | capability | entity/rule/calc/analytics | screen_id/spec_section | justification (if reference) | status |','|---|---|---|---|---|---|---|---|---|---|---|---|---|']
for idx,s in enumerate(seeds,1):
    kid=f"KI-BR02-{idx:04d}"
    just=''
    if s['disp']=='REFERENCE_WITH_JUSTIFICATION':
        just=(s['val'] or s['vstatus'] or 'reference')[:120].replace('|','/')
    tl.append(f"| {kid} | {s['eid']} | {s['book'].replace('|','/')[:80]} | {str(s['chapter']).replace('|','/')} | {str(s['page']).replace('|','/')} | {s['disp']} | {s['dom'] or 'TBD'} | TBD | TBD | TBD | TBD | {just} | SEEDED |")
tr.write_text('\n'.join(tl)+'\n',encoding='utf-8')

print('seeded',len(seeds))
