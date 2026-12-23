// The Homework page's account panel: a sign-in form when nobody is signed in,
// and who you are (with your role) when somebody is.

import { useState, useEffect } from "react";
import { supabase } from "./supabase.js";
import { signIn, signOut, roleOf } from "./auth.js";

// Shows which of the two roles you have. It isn't clickable: the role comes from
// your account in Supabase Auth, where only the server can change it.
function RoleSwitch({ role }) {
  return (
    <ul className="role-switch" aria-label="Your role">
      <li aria-current={role === "student" ? "true" : undefined}>Student</li>
      <li aria-current={role === "tutor" ? "true" : undefined}>Tutor</li>
    </ul>
  );
}

function SignInForm() {
  const [message, setMessage] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    setMessage(await signIn(details.get("email"), details.get("password")));
  }

  return (
    <form className="sign-in" onSubmit={handleSubmit}>
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <button type="submit">Sign in</button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}

function SignedInPanel() {
  const [user, setUser] = useState(null);

  // Supabase calls this function when the page opens and whenever someone signs in or out.
  // (`useEffect` is taught in "Show the real lesson title and time".)
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session ? session.user : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!user) {
    return (
      <section className="panel">
        <h2>Sign in</h2>
        <SignInForm />
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>Signed in</h2>
      <RoleSwitch role={roleOf(user)} />
      <p className="account-note">
        {user.email} is signed in as the {roleOf(user)}.
      </p>
      <button className="quiet" onClick={signOut}>Sign out</button>
    </section>
  );
}

export default SignedInPanel;
