function LessonRoom() {
  function handleLogMistake() {
    console.log("Mistake logged");
  }

  return (
    <main>
      <h1>Lesson room</h1>
      <button onClick={handleLogMistake}>Log a mistake</button>
    </main>
  );
}

export default LessonRoom;
