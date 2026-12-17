import { useState } from "react";
import LessonRoom from "./LessonRoom.jsx";
import Homework from "./Homework.jsx";
import Corrections from "./Corrections.jsx";
import Drills from "./Drills.jsx";
import NextAgenda from "./NextAgenda.jsx";
import NotFound from "./NotFound.jsx";

function pageFor(path, goTo) {
  switch (path) {
    case "/":
      return <LessonRoom />;
    case "/homework":
      return <Homework />;
    case "/corrections":
      return <Corrections />;
    case "/drills":
      return <Drills />;
    case "/agenda":
      return <NextAgenda />;
    default:
      return <NotFound path={path} onGoHome={() => goTo("/")} />;
  }
}

// The app: draws only the page that matches the address bar.
function App() {
  const [path, setPath] = useState(window.location.pathname);
  function goTo(newPath) {
    window.history.pushState({}, "", newPath);
    setPath(newPath);
  }

  return pageFor(path, goTo);
}

export default App;
