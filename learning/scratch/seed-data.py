import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.execute("CREATE TABLE trips (id INTEGER PRIMARY KEY, name text NOT NULL)")
db.execute("CREATE TABLE stops (id INTEGER PRIMARY KEY, trip_id integer NOT NULL REFERENCES trips(id), name text NOT NULL)")

seed = """
  DELETE FROM stops;
  DELETE FROM trips;
  INSERT INTO trips VALUES (1, 'Cancun');
  INSERT INTO stops VALUES (1, 1, 'Japan'), (2, 1, 'Hawaii');
"""

db.executescript(seed)
db.executescript(seed)  # run it a second time

for row in db.execute("SELECT name FROM stops"):
    print(row)