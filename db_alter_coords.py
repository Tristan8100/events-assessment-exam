import psycopg2
import os
from dotenv import load_dotenv

load_dotenv('./events-app-backend/.env')

DATABASE_URL = os.getenv('DATABASE_URL')

conn = psycopg2.connect(DATABASE_URL)
cursor = conn.cursor()

# Create table if not exists
cursor.execute('''
    CREATE TABLE IF NOT EXISTS events_entries (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        lat DOUBLE PRECISION NOT NULL,
        lng DOUBLE PRECISION NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
    );
''')

# Create indexes for lat and lng
cursor.execute('CREATE INDEX IF NOT EXISTS idx_events_lat ON events_entries(lat);')
cursor.execute('CREATE INDEX IF NOT EXISTS idx_events_lng ON events_entries(lng);')

# Normalize coords to DD format (6 decimal places)
cursor.execute('''
    UPDATE events_entries
    SET 
        lat = ROUND(lat::numeric, 6),
        lng = ROUND(lng::numeric, 6),
        updated_at = NOW()
    WHERE lat IS NOT NULL AND lng IS NOT NULL;
''')

conn.commit()
cursor.close()
conn.close()

print("db_alter_coords.py executed successfully!")
print("- Table events_entries ready")
print("- Indexes on lat and lng created")
print("- Coords normalized to DD format")