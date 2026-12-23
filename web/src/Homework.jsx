// The Homework page: see her assignment and submit your work against it.
// The signed-in panel is real; every other part in DESIGN.md is still a labelled placeholder.

import Screen from "./Screen.jsx";
import SignedInPanel from "./SignedInPanel.jsx";

// The parts still to build, in the order DESIGN.md lists them.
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
    >
      <SignedInPanel />
    </Screen>
  );
}

export default Homework;
