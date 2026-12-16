// The Drills page: practise the points that keep coming back before the next lesson.
// For now it shows a labelled placeholder for each part listed in DESIGN.md.

import Screen from "./Screen.jsx";

// Every part the Drills screen holds, in the order DESIGN.md lists them.
const drillsHolds = [
  "Drills header with drills-left pill",
  "Drill set panel",
  "Drills waiting count",
  "Note that she reviews every mark",
  "Drill item with number, prompt and source",
  "Answer field",
  "Check answer button",
  "Model mark on an answer",
  "Set finished box with email outcome",
  "Her email panel",
  "Homework submitted line",
  "Drills checked line",
  "One email hint, then was emailed confirmation",
  "Submit my homework link",
  "Where these come from panel with See corrections",
  "Next stop panel with Open the draft agenda",
];

function Drills() {
  return (
    <Screen
      title="Drills"
      summary="Practise the points that keep coming back before the next lesson"
      parts={drillsHolds}
    />
  );
}

export default Drills;
