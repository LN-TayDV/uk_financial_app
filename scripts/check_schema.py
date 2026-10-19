import psycopg2
from psycopg2.extras import RealDictCursor

conn = psycopg2.connect(host='localhost', port=5432, user='postgres', password='admin', database='finora')
cur = conn.cursor(cursor_factory=RealDictCursor)

cur.execute("""
    SELECT column_name, data_type, is_nullable, column_default
    FROM information_schema.columns
    WHERE table_name = 'firm_valuations'
    ORDER BY ordinal_position
""")
cols = cur.fetchall()
for c in cols:
    print(c['column_name'], c['data_type'], c['is_nullable'], c['column_default'])

cur.close()