// The Lesson room's panel of her notes: the summary of the lesson,
// and what to prepare for the next one.

function NotesPanel({ notes }) {
  const summaries = notes.filter((note) => note.kind === "summary");
  const preparations = notes.filter((note) => note.kind === "prepare");

  return (
    <section className="panel lesson-panel">
      <h2>Her notes</h2>

      <h3>Summary</h3>
      <ul className="rows">
        {summaries.map((note) => (
          <li key={note.id} className="her-words">
            {note.body}
          </li>
        ))}
      </ul>

      <h3>To prepare</h3>
      <ul className="rows">
        {preparations.map((note) => (
          <li key={note.id} className="her-words">
            {note.body}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default NotesPanel;
