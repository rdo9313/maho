import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, name text NOT NULL, packed integer NOT NULL)")

db.execute("""
  INSERT INTO items (name, packed) VALUES ('passport', 0), ('umbrella', 0), ('charger', 0);
""")

db.execute("""
  UPDATE items SET packed = 1 WHERE name = 'passport';
""")

db.execute("""
  DELETE FROM items WHERE name = 'umbrella';
""")

for row in db.execute("SELECT * FROM items"):
    print(row)