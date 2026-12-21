import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")  # SQLite only checks links between tables when told to

db.execute("CREATE TABLE trips (id INTEGER PRIMARY KEY, name text NOT NULL)")

db.execute("""
  CREATE TABLE stops (
     name text NOT NULL,
     trip_id integer,  
     CONSTRAINT fk_trips 
        FOREIGN KEY (trip_id) REFERENCES trips(id)
  )
""")

db.execute("INSERT INTO trips (id, name) VALUES (1, 'Kyoto weekend')")

db.execute("INSERT INTO stops (name, trip_id) VALUES ('Nishiki Market', 1)")
print("first stop saved")

db.execute("INSERT INTO stops (name, trip_id) VALUES ('Tokyo Tower', 99)")
print("second stop saved")