---
# PLACEHOLDER. Replace every [bracketed] value. See docs/CONTENT-GUIDE.md.
title: "[Project title: the sensor or DAQ project]"
order: 1                       # position on the home page; most job-relevant = 1
summary: "[One sentence: what it does and why it mattered. Example shape: A 16-channel logger that recorded X during Y so the team could Z.]"
context: "[Class / student team / research lab / job]"
dates: "[Month Year – Month Year]"
team: "[Solo, or N people]"
role: "[What Peter personally did, in one sentence starting with a verb.]"
result: "[One number: channels, sample rate, accuracy, hours saved, tests run.]"
stages: [sense, condition, acquire]   # any of: sense condition acquire control actuate
skills: ["[Sensor type]", "[MCU / DAQ]", "[Language]"]
cover: /assets/img/placeholder-photo.svg
cover_alt: "[Describe the photo: what the finished build looks like.]"
gallery:
  - src: /assets/img/placeholder-photo.svg
    alt: "[What is in the photo]"
    caption: "[What to notice, e.g. shielded cable runs from the load cells to the amplifier board.]"
  - src: /assets/img/placeholder-photo.svg
    alt: "[What is in the photo]"
    caption: "[A screen capture of real data from a test.]"
---

## The problem

[What needed measuring or controlling, and why. What did "done" look like?]

## System overview

![Block diagram placeholder]({{ '/assets/img/placeholder-diagram.svg' | relative_url }})

[Walk through the diagram left to right: sensor, signal conditioning, acquisition, software, output.]

## Key decisions

- **[Decision, e.g. the sensor chosen].** [What else was considered, and why this won.]
- **[Decision, e.g. the sample rate].** [Why that rate was enough for the signal.]
- **[Decision, e.g. the supply voltage or grounding scheme].** [The trade-off.]

## What went wrong

[One real debugging story. The symptom, how the cause was found, and the fix.]

## How I checked the data

[Calibration, comparison against a known reference, a sanity check against physics.]

## Results

[What it achieved, with at least one number.]

## Next time

[What Peter would change with two more weeks, or at ten times the scale.]
