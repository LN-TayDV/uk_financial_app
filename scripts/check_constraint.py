import psycopg2
from psycopg2.extras import RealDictCursor

conn = psycopg2.connect(host='localhost', port=5432, user='postgres', password='admin', database='finora')
cur = conn.cursor(cursor_factory=RealDictCursor)

# Check if unique constraint exists
cur.execute("""
    SELECT conname, contype, conrelid::regclass
    FROM pg_constraint
    WHERE conrelid = 'firm_valuations'::regclass
    AND contype = 'u'
""")
constraints = cur.fetchall()
for c in constraints:
    print(c)

cur.close()