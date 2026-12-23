// The browser's connection to Supabase. Other files import `supabase` from here.
// It uses the publishable key, which is safe to show; the secret key stays on the server.

import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
);
