---
title: Acoustic modem housing for an underwater robot
order: 4
summary: "I designed a fully waterproof housing for an acoustic modem PCB, plus a transducer mount, for Subjugator, the lab's autonomous underwater vehicle."
context: Machine Intelligence Lab, RoboSub team
dates: "2026"
team: Mechanical team, working with the electrical team
role: "Designed the housing and transducer mount in Fusion 360, printed them, and improved them through repeated underwater testing."
result: "6+ months of underwater mission testing."
stages: [sense]
skills: ["Fusion 360", "3D printing", "Waterproof enclosure design", "Acoustic transducers"]
cover: /assets/img/projects/acoustic-modem-housing/diagram.svg
cover_alt: "Block diagram: acoustic modem PCB, then a waterproof printed housing, then a transducer mount, then the Subjugator underwater vehicle."
---

<!-- Peter: check every sentence. Replace each [bracketed] question with your own answer, or delete it. Photos of the housing (open and closed) would help a lot. -->

## The problem

Subjugator is the lab's autonomous underwater vehicle for RoboSub. Radio does not travel through water, so the submarine and Propagator, the team's surface boat, communicate through acoustic modems. The boat's transducer hangs below the waterline from the [sensor array]({{ '/projects/02-propagator-sensor-frame/' | relative_url }}) I built. On Subjugator, the modem's PCB has to stay completely dry, and its transducer has to sit in the water in a fixed position.

"Done" meant a housing that did not leak during mission testing and a mount that held the transducer steady.

## System overview

![Block diagram: acoustic modem PCB, then a waterproof printed housing, then a transducer mount, then the Subjugator underwater vehicle]({{ '/assets/img/projects/acoustic-modem-housing/diagram.svg' | relative_url }})

The PCB sits inside a 3D-printed housing that I designed in Fusion 360. The transducer mount fixes the transducer to the vehicle. [How do the cables get out of the housing: penetrators, potting, a connector?]

## Key decisions

- **How to seal it.** [O-rings, potting, an epoxy coating on the print? Printed parts can be porous, so how did you make sure water could not seep through the walls?]
- **Printing instead of machining.** [Why: faster iterations, a complex shape? Which material?]
- **Transducer position.** [What decided where the transducer goes?]

## What went wrong

[One real story from testing: a leak, a crack, a fit problem, and how you fixed it in the next version.]

## How I tested it

[Pressure or dunk tests before putting the PCB inside? How deep does the vehicle go?]

## Results

The housing has been through more than 6 months of underwater mission testing, with design improvements between rounds.

## Next time

[What would you change with two more weeks?]
