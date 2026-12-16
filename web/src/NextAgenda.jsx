// The Next agenda page: open the next lesson's plan around a new travel situation.
// For now it shows a labelled placeholder for each part listed in DESIGN.md.

import Screen from "./Screen.jsx";

// Every part the Next agenda screen holds, in the order DESIGN.md lists them.
const nextAgendaHolds = [
  "Lesson route line with lesson 15 lit",
  "Next lesson title and time",
  "Draft status chip",
  "Draft agenda panel",
  "Phrases to prepare with translations",
  "Points carried from past lessons",
  "Why this situation note",
  "Practise and back buttons",
  "Situations already covered list",
];

function NextAgenda() {
  return (
    <Screen
      title="Next agenda"
      summary="Open the next lesson's plan around a new travel situation"
      parts={nextAgendaHolds}
    />
  );
}

export default NextAgenda;
