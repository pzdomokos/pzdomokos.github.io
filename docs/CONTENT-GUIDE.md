# How to add or edit a project

Not published (the `docs/` folder is excluded from the site build).

## Add a project

1. Copy a file in `_projects/`, e.g. `03-fire-detector.md`, and rename it `NN-short-name.md`. The file name becomes the URL: `/projects/NN-short-name/`.
2. Put photos in `assets/img/projects/short-name/` (`cover.jpg`, `01.jpg`, `02.jpg`…).
3. Fill in the front matter between the `---` lines:

| Field | What to write |
|---|---|
| `title` | Plain name of the project |
| `order` | Position on the home page; 1 = most relevant to the job |
| `summary` | One sentence: what it does and why it mattered |
| `context` | Class, student team, lab, or job |
| `dates` | e.g. `Jan 2026 – Apr 2026` |
| `team` | `Solo` or `4 people` |
| `role` | What Peter personally did, starting with a verb |
| `result` | One concrete number |
| `stages` | Any of `sense condition acquire control actuate` |
| `skills` | 3–5 short tags |
| `cover`, `cover_alt` | Path to the cover photo and a description of it |
| `gallery` | List of `src`, `alt`, `caption` |

4. Write the body under the headings. Keep each section short; the interviewer will ask for more.
5. No photos yet? Use the project's `diagram.svg` (4:3) as the cover until there are.

## Photo prep

- Long edge about 1600 px; cover photos cropped to 4:3 (1200 × 900).
- Under ~400 KB each (JPEG quality ~80).
- Strip EXIF metadata. Phone photos can carry GPS location.
- No teammates' faces without asking; nothing an employer or sponsor considers confidential.

## Questions to answer for each project

1. What was the goal, and what did "done" look like?
2. Which part was yours?
3. Why that sensor / microcontroller / supply voltage? What else did you consider?
4. Sample rate and resolution, and why that was enough.
5. What went wrong, and how did you find the cause?
6. How did you know the measurements were correct?
7. What would fail first at ten times the scale?
8. What would you change with two more weeks?

## Preview locally

With Docker, using the same Jekyll version as GitHub Pages (from the repo folder, in Git Bash):

```
MSYS_NO_PATHCONV=1 docker run --rm -it -p 4000:4000 -v "$(pwd -W):/srv/jekyll" -w /srv/jekyll ruby:3.3 \
  bash -c "gem install -N github-pages webrick && jekyll serve --host 0.0.0.0"
```

Then open http://localhost:4000. The first run takes a few minutes while the gems install.
