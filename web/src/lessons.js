// Everything the app asks our own server about lessons, in one place.

import { supabase } from "./supabase.js";

export async function getLatestLesson() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error("Please sign in");
  }
  const response = await fetch("http://localhost:8000/lessons/latest", {
    headers: {
      Authorization: `Bearer ${session.access_token}`,
    },
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}
