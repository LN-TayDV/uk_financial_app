import psycopg2
from psycopg2.extras import RealDictCursor

conn = psycopg2.connect(host='localhost', port=5432, user='postgres', password='admin', database='finora')
cur = conn.cursor(cursor_factory=RealDictCursor)

# Check WACC profile
cur.execute('SELECT * FROM cost_of_capital_profiles')
cocs = cur.fetchall()
print('=== COC Profiles ===')
for c in cocs:
    print('  {} - WACC: {} - CoE: {} - Beta: {} - Industry: {}'.format(c['company_name'], c['wacc'], c['cost_of_equity'], c['levered_beta'], c['industry']))

# Check valuations
cur.execute('SELECT * FROM firm_valuations')
vals = cur.fetchall()
print('\n=== Firm Valuations ===')
for v in vals:
    print('  {} - {} - {}'.format(v['company_name'], v['valuation_date'], v['status']))

# Check projections
cur.execute('SELECT * FROM fcff_projections')
projs = cur.fetchall()
print('\n=== FCFF Projections ({} rows) ==='.format(len(projs)))
for p in projs[:3]:
    print('  Year {}: Revenue={}, FCFF={}, PV={}'.format(p['year'], p['revenue'], p['fcff'], p['pv_fcff']))
if len(projs) > 3:
    print('  ... and {} more rows'.format(len(projs)-3))

# Check reconciliation
cur.execute('SELECT * FROM reconciliation_results')
recons = cur.fetchall()
print('\n=== Reconciliation Results ({} rows) ==='.format(len(recons)))
for r in recons:
    print('  Valuation: {} - Reconciled: {} - Diff: {}%'.format(r['valuation_id'], r['is_reconciled'], r['fcff_eva_diff_pct']))

# Check reference data
cur.execute('SELECT * FROM industry_beta_references')
betas = cur.fetchall()
print('\n=== Industry Betas ({} rows) ==='.format(len(betas)))
for b in betas[:3]:
    print('  {}: beta_u={}'.format(b['industry_name'], b['beta_unlevered']))

cur.execute('SELECT * FROM country_erp_references')
erps = cur.fetchall()
print('\n=== Country ERPs ({} rows) ==='.format(len(erps)))
for e in erps[:3]:
    print('  {} ({}): ERP={}'.format(e['country_name'], e['country_code'], e['equity_risk_premium']))

cur.execute('SELECT * FROM synthetic_rating_entries')
ratings = cur.fetchall()
print('\n=== Synthetic Ratings ({} rows) ==='.format(len(ratings)))
for r in ratings[:5]:
    print('  Firm: {} - ICR: {} - Rating: {} - Spread: {}'.format(r['firm_type'], r['icr_threshold'], r['rating'], r['default_spread_bps']))

cur.close()
print('\nData verification complete')