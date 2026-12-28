// The Lesson room's heading: the lesson's title, and when it started
// in the time zone of whoever is looking.

// "2026-03-14T13:30:00+00:00" becomes "Saturday 14 March, 9:30am" in New York.
function formatStart(startedAt) {
  const start = new Date(startedAt);
  const day = start.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = start.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${day}, ${time.replace(/\s/, "").toLowerCase()}`;
}

function LessonHeader({ title, startedAt }) {
  return (
    <header className="lesson-header">
      <h2>{title}</h2>
      <time dateTime={startedAt}>{formatStart(startedAt)}</time>
    </header>
  );
}

export default LessonHeader;
