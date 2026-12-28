// The Lesson room, the main page of Tabi Room: the live lesson, where she
// writes the summary and logs mistakes while you talk.

import { useState, useEffect } from "react";
import Screen from "./Screen.jsx";
import LessonHeader from "./LessonHeader.jsx";
import { getLatestLesson } from "./lessons.js";

// Every part the Lesson room holds, in the order DESIGN.md lists them.
const lessonRoomHolds = [
  "Lesson route line with past stations",
  "Next station on the route (dashed stop)",
  "She is writing live indicator",
  "Her notes summary and to prepare",
  "Add to her notes with Save note and Note saved state",
  "Mistakes logged panel with count",
  "Mistake row: said, correction, why, time, repeat count",
  "Log a mistake button with Logged state",
  "Homework she set panel",
  "Attached worksheet file",
  "Submit my work button, becomes View my submission",
  "One-email hint: waiting, submitted, emailed states",
  "Next stop agenda preview",
  "Drills waiting count with Practise",
];

function LessonRoom() {
  const [lesson, setLesson] = useState(null);
  const [problem, setProblem] = useState(null);

  useEffect(() => {
    getLatestLesson()
      .then((loaded) => setLesson(loaded))
      .catch((error) => setProblem(error.message));
  }, []);

  function handleLogMistake() {
    console.log("Mistake logged");
  }

  return (
    <Screen
      title="Lesson Room"
      summary="The live lesson: she writes the summary and
      logs mistakes while you talk"
      parts={lessonRoomHolds}
    >
      {problem && <p role="alert">{problem}</p>}
      {lesson && <LessonHeader title={lesson.title} startedAt={lesson.started_at} />}
      <button onClick={handleLogMistake}>Log a mistake</button>
    </Screen>
  );
}

export default LessonRoom;
