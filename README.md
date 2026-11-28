# NEET Study & 1-4-7 Revision Tracker

A lightweight, distraction-free static web app (HTML, CSS, vanilla JavaScript) for NEET UG aspirants to track daily study hours, complete the latest NMC NEET UG syllabus, and automate **1:4:7 spaced repetition** revisions — with zero build steps and 100% browser-local storage.

## Features

- **Two-Panel Dashboard (Desktop) & Tabbed View (Mobile):**
  - **Today's Target (Left):** Quick-select study hours (`6h` to `12h+`) + custom input, automatic **9h+ Daily Goal** badge, consecutive **day streak** counter, and a searchable, collapsible NMC NEET UG syllabus accordion ordered by **Biology (Botany & Zoology)**, **Chemistry (Physical, Organic, Inorganic)**, and **Physics**.
  - **Today's Revision (Right):** Automatically schedules **4th Day Revision** (`Day 1 + 3 days`) and **7th Day Revision** (`Day 1 + 6 days`) whenever a chapter is marked studied. Missed revisions remain visible under **Pending / Overdue Revisions** until checked off.
- **Calendar & History Log:** Monthly calendar color-coded for `<9 hrs`, `9–11 hrs`, and `12+ hrs`, with upcoming scheduled revision badges and a day-by-day detail inspector.
- **Syllabus Progress Bars:** Live overall and subject-wise completion percentages for Biology, Chemistry, and Physics.
- **Offline-First & Portable Backups:** Auto-saves to `localStorage` with one-click **Export Backup (.json)** and **Import Backup (.json)** in the header.
- **Dark Mode by Default:** Warm, low-glare dark palette with a light mode toggle.

## Project Structure

```text
├── index.html    # App structure and semantic layout
├── style.css     # Dark/light themes, responsive grid, and touch-friendly controls
├── syllabus.js   # Complete pre-loaded NMC NEET UG syllabus (easily editable JS array)
├── app.js        # Hours tracker, 1:4:7 date engine, calendar, localStorage, JSON backup
└── README.md     # Setup and GitHub Pages deployment guide
```

## Quick Deploy on GitHub Pages

1. **Extract** all files from the `.zip` archive.
2. Create a new public repository on [GitHub](https://github.com/new) (for example, `neet-147-tracker`).
3. Click **Add file → Upload files**, drag and drop `index.html`, `style.css`, `syllabus.js`, `app.js`, and `README.md` into the repository root, and click **Commit changes**.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **main** (folder: `/ (root)`), and click **Save**.
6. Wait ~1 minute and open your live link at `https://<your-username>.github.io/<repo-name>/`.

## Editing the Syllabus

Open `syllabus.js` and edit any chapter title, class level, unit, or topic keywords inside `window.NEET_SYLLABUS`. Keep each chapter's `id` unique so previously saved progress stays linked.
