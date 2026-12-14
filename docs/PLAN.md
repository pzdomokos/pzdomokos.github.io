# Portfolio site plan

Working notes for pzdomokos.github.io. This folder is excluded from the Jekyll build (`exclude: docs` in `_config.yml`), so nothing here is published.

**Target:** Relativity Space, Data & Control Systems Engineer Intern (see `../Interviews/Relativity/job-posting.md`); site is for the second-round interview.

## 1. Goal

Within 30 seconds, an interviewer should see that Peter builds real hardware: sensors, wiring, data acquisition, and control logic. Each project page doubles as Peter's outline for the interview's project deep-dive, where interviewers keep asking "why".

## 2. Technical approach

- **Jekyll on GitHub Pages.** Pages builds it on push; no CI is needed. Publish from `main` / root, not `/docs`.
- **One Markdown file per project** in `_projects/`. Adding a project means copying a file and editing the text.
- **Custom layouts** and one CSS file, with no third-party theme.

```
_config.yml           site name, links, collection settings
_data/stages.yml      the signal-chain stages shown on the home page
_layouts/default.html page shell (header, footer)
_layouts/project.html project page template
_projects/*.md        one file per project
assets/css/site.css
assets/js/site.js     signal-chain filter on the home page
assets/img/projects/<slug>/   photos per project
assets/Peter-Domokos-Resume.pdf
index.html            home: hero, signal chain, project list
about.md              bio, skills, contact
docs/                 this plan, the content guide (not published)
```

## 3. Design

- **Signal chain.** The home page centres on the chain Sense → Condition → Acquire → Control → Actuate, which is the job's sensor-to-valve path. Each stage is a button that filters the project list.
- **Title block.** Project facts (context, dates, team, role, result, stages covered) appear in a block styled like an engineering drawing's title block.
- **Palette.** Cool paper (#F3F5F6), ink (#1B2433), graphite (#5A6470), rules (#C9D1D8). Safety yellow (#F2B705) is used only as a fill, never for text.
- **Type.** Archivo only: an expanded width for headings, normal width for body text.

## 4. Project page template

The sections follow the prep guide's deep-dive worksheet.

| Section | Content |
|---|---|
| Title block | Context, dates, team size, Peter's role, key result, signal-chain stages |
| Hero photo | Best overall shot of the finished build |
| The problem | Goal, and what "done" meant |
| System overview | Block diagram: sensor → conditioning → DAQ/MCU → software → actuator |
| Key decisions | 2–3 choices, each with the rejected alternative and why |
| What went wrong | One debugging story: symptom, cause, fix |
| Verification | How he knew the measurements were right |
| Results | At least one number |
| Next time | What he'd change with two more weeks |
| Build photos | Gallery with captions that say what to notice |

**Order:** most job-relevant first. Aim for 3–5 strong projects, not filler.

## 5. Photos

- About 1600 px on the long edge, under ~400 KB; covers 1200×900 (4:3).
- **Strip EXIF** (GPS location).
- Every image gets alt text and a caption.
- Check for teammates' faces, confidential hardware, sponsor logos.

## 6. Content needed

Per project: photos, rough notes on what it was and what Peter did, answers to the §4 questions, any schematics / plots / code links.

Site-wide: résumé PDF, email, LinkedIn, confirmed name / major / year, optional headshot.

## 7. Phases

- [x] **1. Scaffold.** Jekyll, layouts, CSS, placeholder projects.
- [~] **2. Content intake (Peter).** Résumés, notes for all four lab/coursework projects, and photos for every project except the toothpick dispenser received (`docs/raw/`); open questions in `docs/QUESTIONS-FOR-PETER.md`.
- [~] **3. Write and process.** All 5 projects, About, and diagrams written from Peter's notes (2026-12-13). No `[bracketed]` placeholders left on the site: sections without facts were dropped, not guessed. Answers to the open questions go back in as new sections.
- [ ] **4. Review (Peter).** Everything in his own words; he must be able to explain every sentence.
- [ ] **5. Polish.** Mobile check, links, page speed, social preview image. Put the URL on the résumé.
- [ ] **6. Interview tie-in.** Rehearse the deep-dive using the project page as the outline.
