import sqlite3

conn = sqlite3.connect("vizyon.db")
cursor = conn.cursor()

cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = cursor.fetchall()

print("TABLES IN SQLITE:")
for t in tables:
    print("-", t[0])