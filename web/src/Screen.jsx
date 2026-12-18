// The frame every page shares: the page's title, a one-line summary,
// and an area holding a placeholder box for each part of the page.
// Anything written between <Screen> and </Screen> (`children`) is drawn
// under the summary, before the placeholders.

import Placeholder from "./Placeholder.jsx";

function Screen({ title, summary, parts, children }) {
  return (
    <main>
      <h1>{title}</h1>
      <p>{summary}</p>
      {children}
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
