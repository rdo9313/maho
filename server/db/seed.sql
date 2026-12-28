-- Fills Tabi Room's tables with one real past lesson.
-- Clears all three tables first, so only run it while they hold nothing but this lesson.

DELETE FROM mistakes;
DELETE FROM notes;
DELETE FROM lessons;

INSERT INTO lessons (title, situation, started_at) VALUES ('Road to Tokyo', 'On a train', '2026-03-14 09:30-04');

INSERT INTO notes (lesson_id, body, kind) VALUES ((SELECT id FROM lessons WHERE title='Road to Tokyo'), 'good job', 'summary');
INSERT INTO notes (lesson_id, body, kind) VALUES ((SELECT id FROM lessons WHERE title='Road to Tokyo'), 'review next lesson', 'prepare');

INSERT INTO mistakes (lesson_id, said, correction, reason) VALUES ((SELECT id FROM lessons WHERE title='Road to Tokyo'), 'konichiwa', 'konnichiwa', 'spelling');
INSERT INTO mistakes (lesson_id, said, correction, reason) VALUES ((SELECT id FROM lessons WHERE title='Road to Tokyo'), 'kyou', 'kyo', NULL);
