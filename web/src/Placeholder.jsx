// A labelled box that stands in for one part of a screen,
// until a later lesson builds the real part.

function Placeholder({ label }) {
  return <div className="placeholder">{label}</div>;
}

export default Placeholder;
