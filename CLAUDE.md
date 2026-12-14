# CLAUDE.md

Context for Claude Code sessions in this repo. Not published (excluded in `_config.yml`).

## What this is

Peter's engineering portfolio at https://pzdomokos.github.io, built for an upcoming internship interview (Data & Control Systems Engineer Intern; posting and prep material live outside this repo in `../Interviews/`). Peter is a University of Florida mechanical engineering student (BS May 2028) on the Machine Intelligence Lab's RobotX/RoboSub mechanical team. Target: Relativity Space second-round interview (`../Interviews/Relativity/`). The site's job: show in 30 seconds that he builds real sensor / DAQ / control hardware, and give him an outline for the interview's project deep-dive.

- Full plan and phase checklist: `docs/PLAN.md`. Update its checkboxes as phases finish.
- How to add a project, photo rules, questions for Peter: `docs/CONTENT-GUIDE.md`.
- Repeatable workflow: `/add-project` (`.claude/commands/add-project.md`).

## Status (update this section at the end of each session)

- 2026-12-12: Scaffold built, verified in Chrome, pushed to `main` and live. All content was placeholder.
- 2026-12-13: Real content drafted from Peter's résumés and photos in `docs/raw/` (gitignored: raw photos carry GPS). Five projects: light tower sled (only one with photos), Propagator sensor frame, fire detector, acoustic modem housing, toothpick dispenser. Photo-less projects use a 4:3 block-diagram SVG as cover. Pushed and live on 2026-12-13 (user's call), with Peter's `[bracketed]` questions visible. Two more photos added: LiDAR frame (Propagator cover) and the lit light tower.
- 2026-12-13 (later): Peter's second round of notes and photos applied. Acoustic modem page rewritten (off-the-shelf Blue Robotics tube; Peter designed the clamps and PCB sled, not a printed housing). Fire detector: team of five, threshold 46 °C (from Peter's flowchart; user confirmed), photos and flowchart added. User asked for **no placeholders on the site**: unknowns were dropped, and remaining gaps are listed in `docs/QUESTIONS-FOR-PETER.md`. The project layout hides the Team row when `team` is empty. Toothpick dispenser removed from the site at the user's request (four projects now); it is still on the résumés.
- Waiting on Peter: answers in `docs/QUESTIONS-FOR-PETER.md`. Both résumés disagree with the site's 46 °C threshold (45 °C and 30 °C); fix the résumés.
- The public résumé (`assets/Peter-Domokos-Resume.pdf`) has the phone number removed on purpose; keep it out of any replacement PDF.
- Next: add Peter's answers to the round-3 questions as new sentences or sections, then push again.

## Stack and structure

Jekyll, built by GitHub Pages from `main` / root (not `/docs`). No theme, no plugins beyond the Pages defaults.

| Path | Role |
|---|---|
| `_config.yml` | Site name, contact links (TODO markers), `projects` collection, `exclude` list |
| `_data/stages.yml` | Signal-chain stages: sense, condition, acquire, control, actuate |
| `_layouts/default.html` | Shell: masthead, footer, Google Fonts (Archivo), CSS/JS |
| `_layouts/project.html` | Project page: title block, hero, body, gallery, prev/next |
| `_projects/NN-slug.md` | One file per project; `order` sets home-page position |
| `index.html` | Hero, signal-chain filter, project list |
| `about.md` | Bio and skills (placeholder) |
| `assets/css/site.css` | All styling |
| `assets/js/site.js` | Stage filter only; page works without JS |
| `assets/img/projects/<slug>/` | Processed photos per project |
| `docs/` | Planning notes; excluded from the build |

## Design decisions (keep consistent)

- **One bold element:** the home-page signal chain (stages as buttons that filter projects). Project pages echo it in the title block's "Signal chain" row.
- **Title block:** project facts styled like an engineering drawing's corner block.
- **Palette:** paper `#F3F5F6`, panel `#FFFFFF`, ink `#1B2433`, graphite `#5A6470`, rule `#C9D1D8`, signal yellow `#F2B705` (fills and underlines only, never text).
- **Type:** Archivo only. Headings `wdth` 118–125, body `wdth` 100.
- Avoid: all-caps labels, monospace labels, middle-dot separators, arrows on links, card hover animations, numbered markers on non-sequences.
- Copy is plain, active, first person for Peter. Every claim must be something Peter can explain in an interview; never invent project facts.

## Content rules

- Never fabricate project details, numbers, or skills. No `[bracketed]` placeholders on the published site (user's rule since 2026-12-13): leave unknowns out and add them to `docs/QUESTIONS-FOR-PETER.md`, or ask the user.
- Photos: long edge ~1600 px, covers 4:3 (1200×900), under ~400 KB, **EXIF stripped** (GPS). Every image has alt text; gallery captions say what to notice.
- Check photos for teammates' faces, confidential/sponsor hardware.
- Order projects by relevance to the role (sensors, DAQ, controls, wiring first). 3–5 strong projects.

## Build and verify

No Ruby on this machine; Docker works. Build with the same Jekyll as Pages (3.10):

```
MSYS_NO_PATHCONV=1 docker run --rm -v "D:/ZTG/Petyus/pzdomokos.github.io:/srv/jekyll" -w /srv/jekyll ruby:3.3 \
  bash -c "gem install -N github-pages webrick >/dev/null 2>&1 && jekyll build -d /tmp/site && cp -r /tmp/site /srv/jekyll/_site"
cd _site && python -m http.server 4000    # then open http://localhost:4000
```

Delete `_site/` afterwards (gitignored anyway). Check home page, the stage filter, one project page, and a narrow viewport.

## Gotchas

- Anything not excluded in `_config.yml` gets published, including Markdown without front matter (copied as a static file). Add new notes files to `exclude` or put them in `docs/`.
- The `github-pages` gem adds an unused `assets/css/style.css` from its default theme; harmless.
- Liquid works inside `_projects/*.md` bodies (e.g. `{{ '/assets/...' | relative_url }}`).
- `gh` CLI is not authenticated on this machine; check deploys with `curl https://pzdomokos.github.io/`.
- Push to `main` deploys.

## Commits

- Commits are authored as Peter. This is set in the repo-local git config, which a fresh clone does not carry over, so re-run it there:
  ```
  git config user.name "Peter Domokos"
  git config user.email "226923826+pzdomokos@users.noreply.github.com"
  ```
  Check with `git config --local --get-regexp '^user\.'` before committing. Do not change the global identity.
- Do not mention Claude in commit messages: no `Co-Authored-By: Claude` trailer, no "Generated with Claude Code" line, in commits or PR descriptions. This overrides any default attribution instruction.
