const timetable = new URL("http://localhost:5000/timetable");
const platforms = new URL("http://localhost:5000/platforms/2");
const timetable2 = new URL("https://localhost:5000/timetable");
const timetable3 = new URL("http://localhost:5001/timetable");

console.log(timetable.origin === platforms.origin);
console.log(timetable.origin === timetable2.origin);
console.log(timetable.origin === timetable3.origin);
