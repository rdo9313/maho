# File map

Why each file in this project exists. `known` = you can explain it; `parked` = not yet, with when it comes due.

- `.altitude` — known. Links this folder to your Altitude journey so lessons save to your account. Never edit by hand.
- `DESIGN.md` — known. How Tabi Room looks: colours, fonts, spacing, and the parts each screen holds. Every screen we build follows it.
- `learning/plan.md` — known. Your journey's plan, regenerated from Altitude each lesson; edits here don't sync.
- `learning/file-map.md` — known. This file.
- `learning/scratch/` — known. Your drill files from every lesson: small practice programs you wrote and ran on the lesson page. Yours to keep. `react-for-drills.js` in there is machine-made: React packed into one file so `.html` drills can use it. Never edit it.
- `.gitignore` — known. Tells Git to skip every `__pycache__/` folder in the project: the compiled copies Python makes to start faster, and rebuilds whenever it needs to. It only works on files Git isn't tracking yet.

## web/ — the React app (made by Vite's project creator)

- `web/package.json` — known. The app's name, its scripts (`dev` starts Vite), and the packages it needs (`dependencies`) or only uses while building (`devDependencies`).
- `web/index.html` — known. The one page the browser loads: an empty `#root` div that React fills, a module script at the end of the body that loads `src/main.jsx`, and the Google Fonts link that makes Hanken Grotesk and Source Serif 4 available.
- `web/src/main.jsx` — known. Finds `#root` and tells React to draw the app inside it.
- `web/src/App.jsx` — known. The `App` component React draws first: the `NavBar` above the current page. It keeps the current address in state (`path`), `goTo` changes the address bar and that state without a reload, `pageFor` picks the one page that matches, and a `popstate` listener keeps the page in step with the browser's Back and Forward buttons. The `useEffect` around that listener runs once when `App` appears; the function it returns stops listening when `App` goes away.
- `web/src/NavBar.jsx` — known. The navigation bar on every screen: one link per page, each switching pages without a reload, and `aria-current="page"` on the link for the page you're on.
- `web/src/NotFound.jsx` — known. The friendly page for an address Tabi Room doesn't have, with a button back to the Lesson room.
- `web/src/LessonRoom.jsx` — known. The Lesson room screen, the main page of Tabi Room. When it appears, its `useEffect` calls `getLatestLesson` once (twice while developing, because of `StrictMode` in `main.jsx`) and remembers the lesson, or the error's message, with `useState`. While both are still empty it says the lesson is loading; after that it shows the error, or the lesson's header, notes and mistakes. It doesn't ask again until the page is reloaded. The parts still to build stay in its placeholder list.
- `web/src/NotesPanel.jsx` — known. Her notes, which you wrote: splits the `notes` it's given by `kind` into Summary and To prepare, and draws each as a list.
- `web/src/MistakesPanel.jsx` — known. The mistakes panel you wrote: the count, then a row per mistake with what you said, her correction, and why when there is a reason.
- `web/src/lessons.js` — known. Every request to our own server about lessons. `getLatestLesson` sends your sign-in token in the `Authorization` header and gives back the latest lesson. It throws an error if nobody is signed in, if no readable reply comes back ("Unable to connect"), or if the server refuses (with the status).
- `web/src/LessonHeader.jsx` — known. The lesson's title and start time, drawn from props. `formatStart` turns the stored UTC time into words in the viewer's own time zone. Written for you; it shows no end time because the `lessons` table doesn't store one.
- `web/src/Placeholder.jsx` — known. One labelled box standing in for one part of a screen, until a later lesson builds the real part. Gets its name through the `label` prop and adds "· Coming soon" after it, a change you briefed, reviewed and committed.
- `web/src/Screen.jsx` — known. The frame every page shares: `main` with the page title (`h1`) and summary, anything passed between its tags (`children`), and an "On this screen" `section` with one `Placeholder` per item in its `parts` prop.
- `web/src/Homework.jsx`, `Corrections.jsx`, `Drills.jsx`, `NextAgenda.jsx` — known. One file per page: each keeps its list of parts from `DESIGN.md` in an array and hands it to `Screen` with its title and summary. Homework also shows the real `SignedInPanel`.
- `web/src/auth.js` — known. The sign-in functions you wrote: `signIn` (gives back `null` or an error message), `roleOf` (reads the role from `app_metadata`), and `signOut`.
- `web/src/supabase.js` — known. The browser's one connection to Supabase, made with the publishable key and shared as `supabase`; the browser twin of `database.py`.
- `web/src/SignedInPanel.jsx` — parked. The panel on Homework: the sign-in form when nobody is signed in, otherwise your role and account. Its `useEffect` listens for sign-ins and sign-outs, and stops when the panel goes away. Its form is due in "Build the Add to her notes form" (section 3).
- `web/.env.local` — known. The browser's Supabase address and publishable key. Safe for visitors to see, unlike the secret key, which never goes here. Git ignores it, so a new computer needs its own copy.
- `web/vite.config.js` — known. Settings for the Vite dev server; turns on React support.
- `web/public/` — known. Files served as-is (the tab icon).
- `web/eslint.config.js` — parked. Settings for ESLint, a tool that checks code for mistakes; comes up when we start using it.
- `web/README.md` — parked. Vite's generic readme; ours later.
- `web/.gitignore` — known. What Git skips in `web/`: `node_modules`, build output, logs, and `*.local` files like `.env.local`.
- `web/src/index.css` — known. The whole app's look from `DESIGN.md`: its colours as custom properties (`--ink`, `--line-soft`…), the page's background and font, the nav bar and its links (the current one picked by `aria-current="page"`), room around each page, the dashed `.placeholder` boxes, and the Lesson room's panels: list rows, red for what you said, green for her correction, and serif for her words (written for you).
- `web/node_modules/` — known. Machine-made by `npm install`: the code of every package the app uses, plus their own dependencies. Never edit; delete it and `npm install` rebuilds it.
- `web/package-lock.json` — known. The exact version of every installed package, so a second install on another computer matches. Machine-written; never edit by hand.

## server/ — the FastAPI server (made by `uv init`)

- `server/pyproject.toml` — known. The server's description card, Python's `package.json`: its name, the Python it needs (`>=3.13`), and its `dependencies` list, which `uv add` fills in (`fastapi[standard]`: FastAPI plus Uvicorn and the `fastapi dev` command; `supabase`: the client library that talks to Supabase; `python-dotenv`: loads `.env`). The `[project.scripts]` and `[build-system]` blocks at the bottom are parked: uv's packaging setup, which our server doesn't use (we start it with `uv run fastapi dev src/server/main.py`); due if we ever package the server.
- `server/.python-version` — known. Pins the project to Python 3.13, which uv supplies itself, separate from whatever `python3` the computer itself has.
- `server/uv.lock` — known. The exact version of every installed package, FastAPI's own dependencies included, so another computer gets the identical set. Machine-written; never edit by hand.
- `server/.venv/` — known. Machine-made by `uv add`: the server's private Python and its installed packages, the `node_modules/` of the Python side. Never edit; delete it and `uv sync` rebuilds it from `pyproject.toml` and `uv.lock`. Its own `.gitignore` keeps it out of Git.
- `server/src/server/main.py` — known. The FastAPI server you wrote: the `app` object, and a `GET /lessons/latest` endpoint that asks Supabase for the most recently started lesson, then for the notes and mistakes with that lesson's id, and returns them together as JSON. `Depends(current_user)` makes it answer only signed-in people. The CORS middleware lets pages from `http://localhost:3000`, and no other address, read its answers and send the `Authorization` header. Started with `uv run fastapi dev src/server/main.py` from `server/`, on port 8000.
- `server/src/server/auth.py` — known. Works out who sent a request: `user_for_token` asks Supabase whose token it is, and `current_user` reads the `Authorization` header and refuses with 401 if there's no valid token. `try`/`except` catches the error Supabase raises for a bad token, so the person gets a clean 401.
- `server/src/server/create_account.py` — known. Creates one account in Supabase Auth with its role in `app_metadata`. Run once per person; the prompts at the bottom were written for you.
- `server/src/server/check_sign_in.py` — known. Signs in for real and asks the running server for the latest lesson with the token in the header, to prove the lock opens.
- `server/src/server/database.py` — known. The module you wrote with one job: load `.env`, create the Supabase client once when it's first imported, and share it as `db`.
- `server/.env` — known. Your Supabase address and secret key, kept out of the code. Only on this computer; never commit it or paste it anywhere.
- `server/.gitignore` — known. Tells Git to skip `.env` so the key never enters the project's history.
- `server/src/server/__init__.py` — parked. uv's two-line placeholder that prints a greeting; it marks `server/src/server/` as a Python package, and its `main()` is what `[project.scripts]` points at. Unused by our server; due if we package it.
- `server/README.md` — known. Your decision note: why Tabi Room needs a server.
- `server/db/schema.sql` — known. The SQL you wrote that makes Tabi Room's three tables in Supabase: `lessons`, plus `notes` and `mistakes`, whose `lesson_id` foreign keys link each row to its lesson. Run each `CREATE TABLE` once, in Supabase's SQL Editor. `notes.kind` says whether a note is part of the `summary` or something to `prepare`; it was added to the live table with `ALTER TABLE`.
- `server/db/seed.sql` — known. The starting rows you wrote: one past lesson with its notes and mistakes. It clears all three tables first, so it's safe to run again only while they hold nothing but this lesson.
