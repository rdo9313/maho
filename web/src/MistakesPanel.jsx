// The Lesson room's panel of logged mistakes: how many there are, and for
// each one what you said, her correction, and why.

function MistakesPanel({ mistakes }) {
  return (
    <section className="panel lesson-panel">
      <h2>Mistakes logged ({mistakes.length})</h2>

      <ul className="rows">
        {mistakes.map((mistake) => (
          <li key={mistake.id}>
            <s className="said">{mistake.said}</s>
            <span className="correction">{mistake.correction}</span>

            {mistake.reason && <p className="her-words">{mistake.reason}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MistakesPanel;
