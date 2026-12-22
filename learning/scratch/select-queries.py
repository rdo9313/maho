import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE words (id INTEGER PRIMARY KEY, lesson_id integer, word text, meaning text, added_on text)")
db.execute("""
  INSERT INTO words VALUES
    (1, 1, 'eki', 'station', '2026-03-01'),
    (2, 2, 'mizu', 'water', '2026-03-08'),
    (3, 1, 'kippu', 'ticket', '2026-03-05'),
    (4, 1, 'densha', 'train', '2026-03-03')
""")

rows = db.execute("SELECT word, meaning FROM words WHERE lesson_id = 1 ORDER BY added_on DESC LIMIT 2;")
for row in rows:
   print(row)