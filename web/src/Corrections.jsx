// The Corrections page: read the model's marks on your work and her edits to them.
// For now it shows a labelled placeholder for each part listed in DESIGN.md.

import Screen from "./Screen.jsx";

// Every part the Corrections screen holds, in the order DESIGN.md lists them.
const correctionsHolds = [
  "Homework title and submitted date",
  "Review status pill (waiting or all reviewed)",
  "Your work with inline struck mistakes and fixes",
  "Marks panel",
  "Mark with model's mark vs her version and status",
  "Her review controls: Edit mark and Keep the mark",
  "Her edit field with Save her edit",
  "Review saved confirmation",
  "Other marked homework list",
  "Marks feed your drills, Practise link",
];

function Corrections() {
  return (
    <Screen
      title="Corrections"
      summary="Read the model's marks on your work and her edits to them"
      parts={correctionsHolds}
    />
  );
}

export default Corrections;
