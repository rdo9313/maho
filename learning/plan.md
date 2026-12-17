<!-- altitude:generated from your journey — local edits don't sync; park ideas in a lesson or edit on the web -->

# Tabi Room: one shared page for every lesson before your trip

A web app you and your tutor keep open during lessons. She types her notes and the mistakes you make straight into it. She can also assign homework as written instructions or an attached worksheet. You submit your work against her assignment and work through a drill set. Once both the homework and the whole drill set are done, she gets one email. A language model writes practice drills from the mistakes she has logged across all your lessons, plus its own past corrections. It marks corrections on your homework and drills, and she reviews and edits them. There are no scores anywhere. From her notes and those corrections, the model drafts a next-lesson agenda around a new everyday tourist situation, such as ordering at a ramen shop or buying a train ticket. It never repeats a topic.

## Locked decisions

## Build brief
### Stack
- React
- FastAPI (Python)
- Supabase Postgres
- Supabase Auth
- Supabase Storage
### Features
- Tutor writes lesson notes live
- Tutor assigns homework, one email when all done
- Next-lesson agenda with a new travel situation
- Sign in as tutor or student
### Design
- Build every screen to `DESIGN.md` at the project root: the colours, fonts, spacing and screens of your Altitude prototype, the visual target. The app shell section sets up every screen as its own page, with the navigation, the look and a clearly labelled placeholder for each part; later tasks fill the placeholders. Each task that builds or changes a screen brings the file and writes it if it is missing or out of date.

## 00 · Click through every screen of Tabi Room
Your own React app runs in the browser with all five screens (Lesson room, Homework, Corrections, Drills, Next agenda), a shared navigation bar that marks the current page, the prototype's colours and fonts, and a labelled placeholder for every part.

- [x] Create the React app and open it
  You install the React project's packages, start the dev server from your terminal, and see your own Tabi Room page title load at a local address in the browser.

- [x] Build the Lesson room page as a component
  A Lesson room component you wrote renders its heading and a button that responds when clicked, and you can point to the page elements it creates in the browser.

- [x] Add the other four pages with labelled placeholders
  Homework, Corrections, Drills and Next agenda each exist as a component that receives its list of parts and shows a clearly labelled placeholder box for each one, inside proper headings and sections.

- [x] Give every screen its own address
  Typing /homework, /corrections, /drills or /agenda into the address bar shows the matching page, and an unknown address shows a friendly not-found message instead of a blank screen.

- [ ] Link the screens with a navigation bar ← you are here
  A persistent navigation bar on every screen moves between all five pages without a reload, marks the current one with aria-current in Ink on Ginza orange soft, and the whole app uses the prototype's colours, fonts and spacing.

## 01 · A server, a database and sign-in that know who is who
Your FastAPI server answers with a real past lesson stored in Supabase, you can explain why this is a full-stack app, and you and your tutor sign in as student or tutor.

- [ ] Try Python and set up the server's environment
  In the Python REPL you write a small function that formats one of her real mistake entries, and a project environment with FastAPI installed runs without touching your system Python.

- [ ] Start FastAPI and decide why the app needs a server
  Your FastAPI server returns a lesson as JSON at its own endpoint, and you write a short note on why a full-stack app fits: shared data you both see during the lesson, and a server that will hold the model and email keys a browser page cannot.

- [ ] Store real lessons and notes in Supabase
  Supabase holds tables for lessons, notes and mistakes linked to each other, seeded with one real past lesson copied from her Google Doc, and you can find that row in the table editor.

- [ ] Serve the real lesson from Supabase
  Visiting your FastAPI endpoint returns her actual notes and mistakes from that seeded lesson, read through the Supabase client in its own module with the key loaded from an environment variable.

- [ ] Sign in as tutor or student
  On the Homework screen the Signed in panel shows who you are, the Student or tutor role switch shows your role from Supabase Auth, and the Signed-in account note names the account; your FastAPI server rejects requests without a valid sign-in token.

## 02 · Her real notes appear in the Lesson room, for the right people
Your work is saved in Git, and the Lesson room shows the real lesson header, her notes and her logged mistakes from Supabase, with loading and error states, visible only to her and you.

- [ ] Save your working app in Git
  Your project has its first commits, and before committing an agent-made change you read its diff and stage only the files you meant to change.

- [ ] Fetch the latest lesson and hit the browser's wall
  Your React app requests the latest lesson from FastAPI, devtools shows the request blocked by the browser, and you can explain why a page on one port cannot freely read another.

- [ ] Show the real lesson title and time
  After allowing your React app's address on the server, the Lesson title and time in the Lesson room show the real seeded lesson, loaded when the page opens.

- [ ] Show her notes and mistakes with loading and error states
  Her notes summary and to prepare, the Mistakes logged panel with count, and each Mistake row (said, correction, why) show real data; stopping the server shows a clear error message instead of a blank panel.

- [ ] Let only her and her student see a lesson
  Signed in as a second test student you see no lessons, and as yourself or the tutor you see this one, enforced by Supabase row-level policies rather than by hiding it in React.

## 03 · She writes notes and logs mistakes live
During a lesson your tutor types notes and logs mistakes straight into the Lesson room, each saved to Supabase with a time and a repeat count, with no Google Doc copying.

- [ ] Build the Add to her notes form
  The Add to her notes box in the Lesson room has a text field and Save note button that send her note to your server as a POST request.

- [ ] Trace one request through your server
  You follow a single Save note request from the browser into FastAPI's route, through your function and back as a response, and can name each step from your server's terminal output.

- [ ] Save her note with a typed request model
  FastAPI reads her note through a request model with typed fields, rejects a missing lesson ID on its own, and the saved note appears in her notes summary after a refresh.

- [ ] Show Note saved and her writing indicator
  An empty note is refused with a clear message, Save note shows Saving then Note saved, the notes list updates without a reload, and the She is writing live indicator shows while she types.

- [ ] Log a mistake in one click with a repeat count
  The Log a mistake button saves what you said, her correction and why, switches to Logged, and each Mistake row shows the lesson time in your time zone and how many lessons that mistake has come back in.

## 04 · She assigns homework and you submit against it
Your tutor sets homework with instructions, a due date and an optional worksheet, and you submit your dialogue and worksheet photo against that exact assignment and see your past submissions.

- [ ] Let her set homework with instructions and a due date
  As tutor she fills a labelled form with title, instructions and due date; missing fields show clear messages, and the Homework she set panel and the Assignment title, due date and submission status plus Her instructions show it to you.

- [ ] Attach her worksheet file
  On a new branch, she uploads a worksheet PDF to Supabase Storage through your server, and the Attached worksheet file opens from both the Lesson room and Homework screens.

- [ ] Submit your work against her assignment
  In Your work panel with line count you type into the Dialogue text field, Attach worksheet photo or PDF, and press Submit my work, which becomes Work submitted; in the Lesson room Submit my work becomes View my submission, and a double-click never creates two submissions.

- [ ] List your past submissions
  The Past submissions list with count shows every submission newest first in a stable order, each with its Submission status pill, and you merge the homework branch after reading its diff.

## 05 · The model marks corrections and she has the final word
A language model marks corrections on your submitted homework, you judge its marks against her real corrections, and she keeps or edits each mark before it stands. No scores anywhere.

- [ ] Choose a model provider and call it from the server
  You weigh two providers on price, Japanese quality and data terms, store your key only on the server, and a FastAPI endpoint sends one real submitted dialogue and returns the model's reply; a missing key gives a readable error.

- [ ] Get marks back as structured corrections
  The model returns each mark as said, fix and why in JSON grounded in her logged mistakes; malformed replies are retried or refused, an instruction hidden in your homework text is ignored, and Your work with inline struck mistakes and fixes, the Marks panel and each Mark item show the result.

- [ ] Judge the model's marks against real examples
  You collect ten sentences she already corrected in her Google Doc, run them through the model several times, and checks report where its marks match hers and where they drift between runs.

- [ ] Let her keep or edit each mark
  Signed in as tutor she sees Her review controls with Edit mark and Keep the mark, saves changes in Her edit field with Save her edit, sees Review saved confirmation, and the Review status pill reads waiting until every mark is reviewed; a student cannot edit.

- [ ] Open any marked homework from your history
  Each Submission row on Homework opens its corrections, the Homework title and submitted date heads the Corrections screen, and the Other marked homework list moves between past submissions.

## 06 · Drills from her logged mistakes, and one email when all is done
The model writes a drill set from mistakes across all your lessons and her reviewed marks, marks your drill answers for her review, and she receives exactly one email once your homework and the whole drill set are done.

- [ ] Generate a drill set from your whole lesson history
  Your server gathers every logged mistake and reviewed mark, the model writes drills from them, and the Drills screen shows the header with drills-left pill, Drill set panel, Drills waiting count, Note that she reviews every mark, each Drill item with its source, and Where these come from with See corrections; the Lesson room shows Drills waiting with Practise, and Corrections shows the Practise link.

- [ ] Answer a drill and see the model's mark
  You type in the Answer field, press Check answer, and the Model mark on an answer appears as a suggestion waiting for her review; Homework shows Drills checked count and Finish my drills, and Drills shows Submit my homework.

- [ ] Check drills against her real mistakes
  Pytest checks confirm every generated drill traces back to a logged mistake or reviewed mark and that a bad model reply raises a clear error, and you read ten drills beside her notes and record which ones miss.

- [ ] Email her once when homework and drills are both done
  When your homework is submitted and the last drill is checked, the Set finished box shows the email outcome, Her email panel ticks the Homework submitted and Drills checked lines, the one-email hints in Drills, Lesson room and Homework move from waiting to emailed, and one email lands in her real inbox even if you resubmit.

- [ ] Prove the email goes out exactly once
  Tests with a fake email sender show one send when both are done, none when only one is, and none on a repeat, and a regression test pins the double-send bug you found.

## 07 · The next-lesson agenda around a new travel situation
The model drafts the next lesson's agenda from her notes and corrections across all lessons, around a tourist situation you have never covered, and she can edit the draft.

- [ ] Draft the agenda from your whole lesson history
  A database view gathers every lesson's notes and reviewed corrections, the model drafts a ranked agenda with reasons, and the Draft agenda panel, Points carried from past lessons, Why this situation note and Draft status chip show it, previewed in the Next stop panels on Lesson room and Drills.

- [ ] Never repeat a travel situation
  A unique index in Supabase refuses a situation already used, a repeated suggestion from the model is sent back for another, and the Situations already covered list, both Lesson route lines and the dashed Next station show your trip so far.

- [ ] Show phrases to prepare in Japanese
  Phrases to prepare with translations show kana and kanji correctly under the Next lesson title and time, and the Practise and back buttons lead to Drills and the Lesson room.

- [ ] Check agendas and let her edit the draft
  A second model call grades sample agendas against your rules (new situation, built on logged mistakes), you compare its verdicts with your own on five real drafts, and she can edit the draft before it becomes the agenda.

## 08 · Live for your real lessons
Tabi Room runs at a live URL, its critical path is tested end to end, and you and your tutor use it for a real lesson, then you write up the decisions you can defend in an interview.

- [ ] Push to GitHub and open a pull request
  Your code is on GitHub, and a release-checklist change you specified to your coding agent with the right files as context arrives as a pull request you review before merging.

- [ ] Deploy the React app and FastAPI server separately
  The React app and FastAPI server each run at their own live address with keys set in the host's environment, and the live site loads real lessons from Supabase without CORS errors.

- [ ] Test the critical path end to end
  An end-to-end test signs in, logs a mistake, submits homework and finishes drills against a test project, and a health check confirms the live server and database are reachable.

- [ ] Run a real lesson and record your decisions
  You and your tutor run a real lesson at the live URL, server errors are logged in a form you can read, and you write decision records for the stack, her review step, the one-email rule and non-repeating topics.
