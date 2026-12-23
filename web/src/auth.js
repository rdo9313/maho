// Everything the app does with sign-in, in one place. Supabase Auth does the real work.

import { supabase } from "./supabase.js";

// Signs someone in. Gives back null if it worked, or a message to show if it didn't.
export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    return error.message;
  }
  return null;
}

// The person's role: "tutor" or "student".
export function roleOf(user) {
  return user.app_metadata.role;
}

// Signs out whoever is signed in.
export async function signOut() {
  await supabase.auth.signOut();
}
