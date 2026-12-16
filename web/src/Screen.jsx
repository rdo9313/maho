// The frame every page shares: the page's title, a one-line summary,
// and an area holding a placeholder box for each part of the page.

import Placeholder from "./Placeholder.jsx";

function Screen({ title, summary, parts }) {
  return (
    <main>
      <h1>{title}</h1>
      <p>{summary}</p>
      <section>
        <h2>On this screen</h2>
        {parts.map((part) => (
          <Placeholder label={part} key={part} />
        ))}
      </section>
    </main>
  );
}

export default Screen;
