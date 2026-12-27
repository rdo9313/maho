// Everything the app asks our own server about lessons, in one place.

export async function getLatestLesson() {
  const response = await fetch("http://localhost:8000/lessons/latest");
  console.log(response.status);
  if (!response.ok) return null;
  return response.json();
}
