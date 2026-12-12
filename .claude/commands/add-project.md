---
description: Turn Peter's notes and photos for one project into a finished project page
argument-hint: <folder with photos/notes, or project name>
---

Add or update one portfolio project from: $ARGUMENTS

Follow CLAUDE.md and docs/CONTENT-GUIDE.md.

1. Read every note and look at every photo in the source. Ask Peter (via the user) for anything the template needs that the notes don't answer; never invent facts or numbers.
2. Pick a short slug. Create or update `_projects/NN-slug.md` with all front-matter fields; set `order` by relevance to the data/controls role and renumber others if needed.
3. Process photos into `assets/img/projects/<slug>/`: strip EXIF, long edge ~1600 px, `cover.jpg` cropped 4:3 at 1200×900, each under ~400 KB. Write alt text and a caption that says what to notice.
4. Draw the block diagram as an SVG in the same folder, matching `assets/img/placeholder-diagram.svg` styling (ink strokes, Archivo labels).
5. Write the body sections in plain first-person language Peter could say out loud. Keep each section short.
6. Remove one placeholder project once the real ones outnumber it, and update `_data/stages.yml` text only if a stage description is wrong.
7. Build and check in the browser (commands in CLAUDE.md). Then update the Status section in CLAUDE.md and the checklist in docs/PLAN.md.
8. Show the user what changed and ask before committing and pushing.
