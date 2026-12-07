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
- `web/src/App.jsx` — known. The `App` component React draws first; right now it just shows the Lesson room.
- `web/src/LessonRoom.jsx` — known. The Lesson room screen, the main page of Tabi Room: its heading and the Log a mistake button.
- `web/vite.config.js` — known. Settings for the Vite dev server; turns on React support.
- `web/public/` — known. Files served as-is (the tab icon).
- `web/eslint.config.js` — parked. Settings for ESLint, a tool that checks code for mistakes; comes up when we start using it.
- `web/README.md` — parked. Vite's generic readme; ours later.
- `web/.gitignore` — parked. Files Git should ignore; due in "Save your working app in Git" (section 2).
- `web/src/App.css`, `web/src/index.css`, `web/src/assets/` — parked. Vite's demo styles and images (`App.css` is no longer used by anything); replaced when we style the shell ("Link the screens with a navigation bar").
- `web/node_modules/` — known. Machine-made by `npm install`: the code of every package the app uses, plus their own dependencies. Never edit; delete it and `npm install` rebuilds it.
- `web/package-lock.json` — known. The exact version of every installed package, so a second install on another computer matches. Machine-written; never edit by hand.
