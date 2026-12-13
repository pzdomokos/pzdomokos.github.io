---
title: Waterproof light tower sled
order: 1
summary: "I redesigned the 3D-printed sled that holds a Raspberry Pi Pico and a NeoPixel LED panel inside a sealed tube, so the robot's status light stays dry and copes with the heat it makes."
context: Machine Intelligence Lab, RobotX/RoboSub team
dates: "2026"
team: Mechanical team, working with the electrical and software teams
role: "Redesigned the internal sled, the waterproof enclosure details, and the cable potting, then solved the heat problem."
result: "25% more heat resistance, from a higher-temperature filament, lower microcontroller power, and a thermal gap."
stages: [control, actuate]
skills: ["Fusion 360", "3D printing", "Cable potting", "Raspberry Pi Pico", "Thermal design"]
cover: /assets/img/projects/light-tower/cover.jpg
cover_alt: "A clear sealed tube mounted upright on the robot's mast with an orange printed clamp. Inside, a black panel of addressable RGB LEDs wraps around an orange printed sled."
gallery:
  - src: /assets/img/projects/light-tower/01.jpg
    alt: "The light tower lying on a workbench. Below the LED panel, the orange sled holds the wiring, and white potting compound seals the cables where they leave the black end cap."
    caption: "The lower end on the bench. Notice the white potting where the cables leave the end cap: that is where water would get in first."
  - src: /assets/img/projects/light-tower/02.jpg
    alt: "The light tower mounted on the vehicle's mast, with orange printed brackets holding it to the aluminum frame and cables running down to the hull."
    caption: "Mounted on the vehicle's mast, above the aluminum frame."
  - src: /assets/img/projects/light-tower/03.jpg
    alt: "Close-up of the bottom of the tube: an orange clamp with a bolt and nut holds the tube, and red, black, blue, and yellow wires exit through the potted end cap."
    caption: "The clamp and the potted cable exits in the end cap."
  - src: /assets/img/projects/light-tower/04.jpg
    alt: "Looking up at the end of the clear tube on the mast, lit red from inside, with the orange clamp around it and cables running out of the bottom."
    caption: "The tower lit up on the mast in September 2026, seen from below. [Is this the old version, before the redesign? If so, say what changed.]"
---

<!-- Peter: check every sentence. Replace each [bracketed] question with your own answer, or delete it. -->

## The problem

The vehicle carries a light tower: a NeoPixel LED panel driven by a Raspberry Pi Pico, all sealed inside a clear tube. The electronics inside must never get wet.

The older 3D-printed sled that holds the boards inside the tube was not good enough. [What failed: did water get in, did the sled soften from heat, or both?] "Done" meant a sled that kept the electronics dry and did not deform from the heat that builds up inside a sealed tube.

## System overview

![Block diagram: vehicle wiring harness, then a potted cable penetrator through the end cap, then the Raspberry Pi Pico on the printed sled, then the NeoPixel LED panel]({{ '/assets/img/projects/light-tower/diagram.svg' | relative_url }})

Power and signal come from the vehicle's harness, pass through a potted penetrator in the end cap, and reach the Pico on the printed sled. The Pico drives the LED panel wrapped around the sled. [What tells the Pico which colour or pattern to show?]

## Key decisions

- **Potting the cable exits.** Cable penetrations are the usual leak path in a sealed enclosure, so I potted the cables where they leave the end cap. [Which compound, and what else did you consider?]
- **A higher-temperature filament.** A sealed tube has no airflow, so the sled sits in its own heat. Switching filament raised the temperature it can take. [Which filament did you switch from and to?]
- **Less heat at the source, and a thermal gap.** I reduced the microcontroller's power output and designed a gap between the Pico and the enclosure so heat does not go straight into the printed parts. [What exactly was reduced: LED brightness, duty cycle, or something else?]

## What went wrong

[One real story. What was the first sign of trouble, how did you find the cause, and what fixed it?]

## How I tested it

[How did you check that it stayed dry: a dunk test, time in the pool, a spray test? How did you measure the 25% heat improvement?]

## Results

Heat resistance went up by 25%, and the tower runs sealed on the vehicle. [Hours or test days without a leak, if you know them.]

## Next time

[What would you change with two more weeks? For example, a temperature sensor inside the tube so the software could dim the LEDs before the sled overheats.]
