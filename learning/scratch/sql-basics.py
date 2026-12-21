import sqlite3

db = sqlite3.connect(":memory:")  # a throwaway database

db.execute("""
    CREATE TABLE phrases (
        id INTEGER PRIMARY KEY,
        japanese text NOT NULL,
        english text
    );
""")

db.execute("INSERT INTO phrases VALUES (1, '今日', 'Today'), (2, 'さようなら', NULL);")

rows =  db.execute("""
SELECT japanese FROM phrases WHERE english IS NULL;
""")

for row in rows:
    print(row)
