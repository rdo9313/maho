// The Homework page: see her assignment and submit your work against it.
// For now it shows a labelled placeholder for each part listed in DESIGN.md.

import Screen from "./Screen.jsx";

// Every part the Homework screen holds, in the order DESIGN.md lists them.
const homeworkHolds = [
  "Assignment title, due date and submission status",
  "Her instructions",
  "Attached worksheet file",
  "Your work panel with line count",
  "Dialogue text field",
  "Attach worksheet photo or PDF",
  "Submit my work button, becomes Work submitted",
  "One-email readiness line",
  "Drills checked count, links to drills",
  "Submitted confirmation: email waiting or sent",
  "Finish my drills link",
  "Signed in panel",
  "Student or tutor role switch",
  "Signed-in account note",
  "Past submissions list with count",
  "Submission row opening its corrections",
  "Submission status pill",
];

function Homework() {
  return (
    <Screen
      title="Homework"
      summary="See her assignment and submit your work against it"
      parts={homeworkHolds}
    />
  );
}

export default Homework;
