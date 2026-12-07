# Tabi Room — design

One shared page for your Japanese lessons: her live notes, homework, drills and the next agenda.

This file is how the app looks. It comes from the clickable prototype designed in Altitude, which stays there as the visual target. Follow it whenever a screen is built or changed: use these colours, fonts and spacing, and give each screen the parts listed for it. The prototype is a picture, not code — build every screen in this project's own code. The app shell comes first: every screen as its own page, the navigation between them and this look, with a clearly labelled placeholder for each part a screen holds. Later tasks replace the placeholders with the real parts, one task at a time.

## Device

A website in a desktop browser window. Design for a 1280px-wide window first; narrower windows may stack the same parts.

## Look

- Name: Ginza Line — Calm, clear and on the move: every lesson is one more stop toward the trip.
- Mode: light
- Direction: A Tokyo metro line map turned into a lesson notebook: calm platform neutrals, one confident line colour, and her handwriting voice set in serif.
- Signature element: The lesson route line: a bold orange metro line across the top where every past lesson is a station named for its travel situation, the live lesson is the big lit station, and the next situation waits as a dashed stop.
- Who and where: An evening video lesson: the learner at a desk lamp with the call in one window and Tabi Room in the other, the tutor in a bright Tokyo morning typing into the same page, so it must read crisply in plain room light.

## Colours

Restrained with one committed accent: cool platform-white neutrals, and Ginza-line orange committed at region scale as the lesson route line across the top and the primary actions; red and green are reserved for her corrections.

| Name | Hex | Used for |
|---|---|---|
| Platform white | `#F4F5F2` | Page background, cool station-tile neutral |
| Surface | `#FFFFFF` | Backgrounds, borders, focus rings, selected states and text |
| Ink | `#1B1D22` | Primary text, nav, headings |
| Ink 2 | `#565B66` | Text (a lighter Ink) |
| Ink 3 | `#7A7F88` | Text (a lighter Ink) |
| Ginza orange | `#F39700` | Lesson route line, current station, primary button fill |
| Ginza orange soft | `#FDEBCF` | Focus rings, backgrounds, text selection, the current navigation item and hover states (a pale tint of Ginza orange) |
| Kiln | `#8F5100` | Orange-family text and links on light surfaces |
| Correction red | `#C8303F` | What the learner said wrong, struck through |
| Correction red soft | `#FBE7E9` | Backgrounds (a pale tint of Correction red) |
| Fixed green | `#227A5B` | Her correction and resolved states |
| Fixed green soft | `#E3F2EC` | Backgrounds (a pale tint of Fixed green) |
| Hair | `#E4E6E1` | Borders |

As CSS custom properties:

```css
:root {
  --bg: #F4F5F2; /* Platform white */
  --surface: #FFFFFF;
  --ink: #1B1D22;
  --ink-2: #565B66;
  --ink-3: #7A7F88;
  --line: #F39700; /* Ginza orange */
  --line-soft: #FDEBCF; /* Ginza orange soft */
  --kiln: #8F5100;
  --mark: #C8303F; /* Correction red */
  --mark-soft: #FBE7E9; /* Correction red soft */
  --fix: #227A5B; /* Fixed green */
  --fix-soft: #E3F2EC; /* Fixed green soft */
  --hair: #E4E6E1;
}
```

## Fonts

Free Google Fonts families under the SIL Open Font License: use them in the app, self-host them, or load them from Google Fonts.

- **Hanken Grotesk** — UI, headings, labels, station names; signage-like grotesk. Weights 400, 600, 800. Get it: https://fonts.google.com/specimen/Hanken+Grotesk
- **Source Serif 4** — The tutor's own words: lesson summary and mistake notes. Weights 400, 600. Get it: https://fonts.google.com/specimen/Source+Serif+4

To load them from Google Fonts:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;800&family=Source+Serif+4:wght@400;600&display=swap">
```

## Spacing, corners and shadows

- Spacing: 4 / 8 / 12 / 16 / 24 / 32 / 48 px; tight inside a mistake row, 32 between panels
- Corners: 6px chips and inputs, 10px buttons, 16px panels, full circles for route stations
- Shadows: `0 1px 2px rgba(40,36,20,.06), 0 8px 24px -12px rgba(40,36,20,.14)`

## Icons

Simple line icons drawn in the text colour (2px stroke, 1em square), never emoji. The prototype uses: pencil, plus, file-text, upload, mail, check, refresh-cw, chevron-right, hourglass, clock, lock, eye, star, list-checks, info, dumbbell, arrow-left, calendar, mail-check, check-circle. Any open-source line icon set with these icons works.

## Navigation

- The persistent navigation reaches: Lesson room, Homework, Corrections, Drills, Next agenda. It shows on every screen.
- The item for the screen you are on is marked as current (`aria-current="page"`): its text in Ink (`#1B1D22`), a Ginza orange soft (`#FDEBCF`) background.

## Screens

Main screen first: the one people look at most. Locally the app runs at localhost:3000.

### Lesson room (main screen)

The live lesson: she writes the summary and logs mistakes while you talk

Holds:
- Lesson route line with past stations
- Next station on the route (dashed stop)
- Lesson title and time
- She is writing live indicator
- Her notes summary and to prepare
- Add to her notes with Save note and Note saved state
- Mistakes logged panel with count
- Mistake row: said, correction, why, time, repeat count
- Log a mistake button with Logged state
- Homework she set panel
- Attached worksheet file
- Submit my work button, becomes View my submission
- One-email hint: waiting, submitted, emailed states
- Next stop agenda preview
- Drills waiting count with Practise

Opens: Next agenda, Homework, Drills

Features it shows:
- Tutor writes lesson notes live
- Tutor assigns homework, one email when all done
- Next-lesson agenda with a new travel situation

### Homework

See her assignment and submit your work against it

Holds:
- Assignment title, due date and submission status
- Her instructions
- Attached worksheet file
- Your work panel with line count
- Dialogue text field
- Attach worksheet photo or PDF
- Submit my work button, becomes Work submitted
- One-email readiness line
- Drills checked count, links to drills
- Submitted confirmation: email waiting or sent
- Finish my drills link
- Signed in panel
- Student or tutor role switch
- Signed-in account note
- Past submissions list with count
- Submission row opening its corrections
- Submission status pill

Opens: Drills, Corrections

Features it shows:
- Tutor assigns homework, one email when all done
- Sign in as tutor or student

### Corrections

Read the model's marks on your work and her edits to them

Holds:
- Homework title and submitted date
- Review status pill (waiting or all reviewed)
- Your work with inline struck mistakes and fixes
- Marks panel
- Mark with model's mark vs her version and status
- Her review controls: Edit mark and Keep the mark
- Her edit field with Save her edit
- Review saved confirmation
- Other marked homework list
- Marks feed your drills, Practise link

Opens: Drills

Features it shows:
- Model marks corrections, tutor edits them

### Drills

Practise the points that keep coming back before the next lesson

Holds:
- Drills header with drills-left pill
- Drill set panel
- Drills waiting count
- Note that she reviews every mark
- Drill item with number, prompt and source
- Answer field
- Check answer button
- Model mark on an answer
- Set finished box with email outcome
- Her email panel
- Homework submitted line
- Drills checked line
- One email hint, then was emailed confirmation
- Submit my homework link
- Where these come from panel with See corrections
- Next stop panel with Open the draft agenda

Later (parked for after your first version — don't build these yet):
- Save for the trip link

Opens: Homework, Corrections, Next agenda

Features it shows:
- Drills from her logged mistakes and past corrections
- Model marks corrections, tutor edits them
- Tutor assigns homework, one email when all done
- Save favorite phrases for the trip (not in your first version: parked for later)

### Next agenda

Open the next lesson's plan around a new travel situation

Holds:
- Lesson route line with lesson 15 lit
- Next lesson title and time
- Draft status chip
- Draft agenda panel
- Phrases to prepare with translations
- Points carried from past lessons
- Why this situation note
- Practise and back buttons
- Situations already covered list

Later (parked for after your first version — don't build these yet):
- Trip countdown

Opens: Lesson room, Drills

Features it shows:
- Next-lesson agenda with a new travel situation
- Countdown to your Japan trip (not in your first version: parked for later)
