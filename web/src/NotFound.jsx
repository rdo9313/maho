// The page drawn for an address Tabi Room doesn't have, like /banana.
// Gets the address that was asked for through the `path` prop, and
// `onGoHome`, which runs when the button is clicked.

function NotFound({ path, onGoHome }) {
  return (
    <main>
      <h1>No stop called {path}</h1>
      <p>This line doesn't go there. Check the address, or head back to the Lesson room.</p>
      <button onClick={onGoHome}>Take me to the Lesson room</button>
    </main>
  );
}

export default NotFound;
