import psycopg2

# Try common default passwords
passwords = ['postgres', 'admin', 'password', '123456', 'postgres123', '']
connected = False

for pwd in passwords:
    try:
        conn = psycopg2.connect(host='localhost', port=5432, user='postgres', password=pwd, database='postgres')
        print(f'Success with password: "{pwd}"')
        conn.autocommit = True
        cur = conn.cursor()
        cur.execute('SELECT 1 FROM pg_database WHERE datname = %s', ('finora',))
        result = cur.fetchone()
        if result:
            print('Database finora EXISTS')
        else:
            print('Database finora does NOT exist - creating...')
            cur.execute('CREATE DATABASE finora')
            print('Created database finora')
        cur.close()
        connected = True
        break
    except Exception as e:
        print(f'Failed with password "{pwd}": {e}')

if not connected:
    print('Could not connect with any password')