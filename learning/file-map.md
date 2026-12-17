# File map

Why each file in this project exists. `known` = you can explain it; `parked` = not yet, with when it comes due.

- `.altitude` — known. Links this folder to your Altitude journey so lessons save to your account. Never edit by hand.
- `DESIGN.md` — known. How Tabi Room looks: colours, fonts, spacing, and the parts each screen holds. Every screen we build follows it.
- `learning/plan.md` — known. Your journey's plan, regenerated from Altitude each lesson; edits here don't sync.
- `learning/file-map.md` — known. This file.
- `learning/scratch/` — known. Your drill files from every lesson: small practice programs you wrote and ran on the lesson page. Yours to keep.

## web/ — the React app (made by Vite's project creator)

- `web/package.json` — known. The app's name, its scripts (`dev` starts Vite), and the packages it needs (`dependencies`) or only uses while building (`devDependencies`).
- `web/index.html` — known. The one page the browser loads: an empty `#root` div that React fills, and a module script at the end of the body that loads `src/main.jsx`.
- `web/src/main.jsx` — known. Finds `#root` and tells React to draw the app inside it.
- `web/src/App.jsx` — known. The `App` component React draws first. It keeps the current address in state (`path`), `goTo` changes the address bar and that state without a reload, and `pageFor` picks the one page that matches. The Back button doesn't switch pages yet; that comes with the navigation bar.
- `web/src/NotFound.jsx` — known. The friendly page for an address Tabi Room doesn't have, with a button back to the Lesson room.
- `web/src/LessonRoom.jsx` — known. The Lesson room screen, the main page of Tabi Room: its heading and the Log a mistake button.
- `web/src/Placeholder.jsx` — known. One labelled box standing in for one part of a screen, until a later lesson builds the real part. Gets its text through the `label` prop.
- `web/src/Screen.jsx` — known. The frame every page shares: `main` with the page title (`h1`) and summary, and an "On this screen" `section` with one `Placeholder` per item in its `parts` prop.
- `web/src/Homework.jsx`, `Corrections.jsx`, `Drills.jsx`, `NextAgenda.jsx` — known. One file per page: each keeps its list of parts from `DESIGN.md` in an array and hands it to `Screen` with its title and summary.
- `web/vite.config.js` — known. Settings for the Vite dev server; turns on React support.
- `web/public/` — known. Files served as-is (the tab icon).
- `web/eslint.config.js` — parked. Settings for ESLint, a tool that checks code for mistakes; comes up when we start using it.
- `web/README.md` — parked. Vite's generic readme; ours later.
- `web/.gitignore` — parked. Files Git should ignore; due in "Save your working app in Git" (section 2).
- `web/src/index.css` — parked, except the `.placeholder` style at the bottom (the dashed box outline), which comes due with the rest in "Link the screens with a navigation bar".
- `web/src/App.css`, `web/src/assets/` — parked. Vite's demo styles and images (`App.css` is no longer used by anything); replaced when we style the shell ("Link the screens with a navigation bar").
- `web/node_modules/` — known. Machine-made by `npm install`: the code of every package the app uses, plus their own dependencies. Never edit; delete it and `npm install` rebuilds it.
- `web/package-lock.json` — known. The exact version of every installed package, so a second install on another computer matches. Machine-written; never edit by hand.
