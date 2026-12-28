// Everything the app asks our own server about lessons, in one place.

import { supabase } from "./supabase.js";

export async function getLatestLesson() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error("Please sign in");
  }

  let response;
  try {
    response = await fetch("http://localhost:8000/lessons/latest", {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });
  } catch (err) {
    throw new Error("Unable to connect. Please try again.", { cause: err });
  }

  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}
