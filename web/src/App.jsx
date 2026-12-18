import { useState, useEffect } from "react";
import LessonRoom from "./LessonRoom.jsx";
import Homework from "./Homework.jsx";
import Corrections from "./Corrections.jsx";
import Drills from "./Drills.jsx";
import NextAgenda from "./NextAgenda.jsx";
import NotFound from "./NotFound.jsx";
import NavBar from "./NavBar.jsx";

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

  // Listen for the browser's Back and Forward buttons, once, when App first appears.
  // (`useEffect` is how React runs setup like this; it's taught properly in
  // "Show the real lesson title and time". For now it's the frame around your code.)
  useEffect(() => {
    function handleBackOrForward() {
      setPath(window.location.pathname);
    }
    window.addEventListener("popstate", handleBackOrForward);
    return () => window.removeEventListener("popstate", handleBackOrForward);
  }, []);

  return (
    <div className="app">
      <NavBar currentPath={path} onNavigate={goTo} />
      {pageFor(path, goTo)}
    </div>
  );
}

export default App;
