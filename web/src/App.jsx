import LessonRoom from "./LessonRoom.jsx";
import Homework from "./Homework.jsx";
import Corrections from "./Corrections.jsx";
import Drills from "./Drills.jsx";
import NextAgenda from "./NextAgenda.jsx";

// For now every page is shown, one under another.
// "Give every screen its own address" replaces this with one page per address.
function App() {
  return (
    <>
      <LessonRoom />
      <Homework />
      <Corrections />
      <Drills />
      <NextAgenda />
    </>
  );
}

export default App;
