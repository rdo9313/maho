// The Lesson room, the main page of Tabi Room: the live lesson, where she
// writes the summary and logs mistakes while you talk.

import Screen from "./Screen.jsx";
import { getLatestLesson } from "./lessons.js";

// Every part the Lesson room holds, in the order DESIGN.md lists them.
const lessonRoomHolds = [
  "Lesson route line with past stations",
  "Next station on the route (dashed stop)",
  "Lesson title and time",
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
  function handleLogMistake() {
    console.log("Mistake logged");
  }

  function handleLoadLesson() {
    getLatestLesson()
    .then((resp) => console.log(resp));
  }

  return (
    <Screen
      title="Lesson Room"
      summary="The live lesson: she writes the summary and
      logs mistakes while you talk"
      parts={lessonRoomHolds}
    >
      <button onClick={handleLogMistake}>Log a mistake</button>
      <button onClick={handleLoadLesson}>Load latest lesson</button>
    </Screen>
  );
}

export default LessonRoom;
