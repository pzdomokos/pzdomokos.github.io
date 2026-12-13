---
title: Waterproof light tower for boat-to-drone signalling
order: 1
summary: "I built the light tower that lets Propagator, the lab's autonomous boat, show a colour sequence to the team's drone: a NeoPixel LED matrix driven by a Raspberry Pi Pico, sealed in a clear tube on a 3D-printed sled I designed and then redesigned after heat failures."
context: Machine Intelligence Lab, RobotX team
dates: "2026"
team: Mechanical team, working with the electrical and software teams
role: "Chose the NeoPixel and Pico, prototyped and redesigned the sled, reworked the wiring, and built the waterproof penetrator from epoxy and off-the-shelf parts."
result: "25% more heat resistance after the redesign: PETG to ABS, lower microcontroller power, and a thermal gap."
stages: [control, actuate]
skills: ["Raspberry Pi Pico", "NeoPixel LEDs", "Fusion 360", "3D printing (PETG, ABS)", "Waterproofing", "Thermal design"]
cover: /assets/img/projects/light-tower/cover.jpg
cover_alt: "A clear sealed tube mounted upright on the boat's mast with an orange printed clamp. Inside, a black matrix of addressable RGB LEDs wraps around an orange printed sled."
gallery:
  - src: /assets/img/projects/light-tower/01.jpg
    alt: "The light tower lying on a workbench. Below the LED matrix, the orange sled holds the wiring, and the cables leave through a sealed penetrator in the black end cap."
    caption: "The lower end on the bench. The cables leave through the bottom, through the waterproof penetrator I made from epoxy and off-the-shelf parts. That joint is where water would get in first."
  - src: /assets/img/projects/light-tower/02.jpg
    alt: "The light tower mounted on Propagator's mast, with orange printed brackets holding it to the aluminum frame and cables running down to the hull."
    caption: "Mounted on Propagator's mast, above the aluminum frame, where the drone can see it."
  - src: /assets/img/projects/light-tower/03.jpg
    alt: "Close-up of the bottom of the tube: an orange clamp with a bolt and nut holds the tube, and red, black, blue, and yellow wires exit through the sealed end cap."
    caption: "The clamp and the sealed cable exits in the bottom end cap."
  - src: /assets/img/projects/light-tower/04.jpg
    alt: "Looking up at the end of the clear tube on the mast, lit red from inside, with the orange clamp around it and cables running out of the bottom."
    caption: "The tower lit red on the mast in September 2026, seen from below. [Is this the version before the wiring rework? If so, say what changed.]"
---

<!-- Peter: check every sentence. Replace each [bracketed] question with your own answer, or delete it. -->

## The problem

In one RobotX task, Propagator has to watch a sequence of coloured lights (red, green, and blue) and then pass that sequence on to the team's unmanned aerial vehicle. The boat's cameras and sensors read the sequence. My job was the display that passes it on: a light the drone can read from the air.

It rides on an open boat, so the electronics inside had to stay completely dry. "Done" meant a sealed light that showed the sequence the Jetson asked for, and held together on the water.

## System overview

![Block diagram: Propagator's cameras and sensors, then the Jetson central processor, then an epoxy-sealed penetrator, then the Raspberry Pi Pico on the sled, then the NeoPixel LED matrix that shows the colour sequence to the drone]({{ '/assets/img/projects/light-tower/diagram.svg' | relative_url }})

Propagator's cameras and sensors watch the sequence. The Jetson, the boat's central processor, decides which colours to show and sends them to the Raspberry Pi Pico [over USB or serial?]. The cables enter the sealed tube from the bottom, through an epoxy penetrator. The Pico sits on a 3D-printed sled inside the tube and drives the NeoPixel matrix wrapped around it.

## Key decisions

- **A NeoPixel matrix and a Pico.** Every LED in the matrix is addressable RGB, so one data line from the Pico can show any of the three colours, bright enough to read from the drone. The Pico is small enough to fit on a sled inside the tube and takes its commands from the Jetson. [What else did you consider?]
- **A sled inside a sealed tube.** I prototyped a printed sled that carries the Pico and holds the matrix in place, so the whole assembly slides into a clear tube and seals at the end caps.
- **A home-made penetrator.** I made the waterproof cable penetration from epoxy and off-the-shelf parts. [Which parts, and why not buy a ready-made penetrator?]

## What went wrong

The first sled had mounting failures. The microcontroller's heat was trapped in the sealed tube with no airflow, and the PETG parts could not take it. [What did the failure look like: did the sled warp, or did the matrix come loose?]

I fixed it three ways:

- Switched the printed parts from PETG to ABS, which tolerates higher temperatures.
- Reduced the microcontroller's power output. [What exactly: LED brightness, duty cycle?]
- Designed a thermal gap between the microcontroller and the enclosure.

Together these raised heat resistance by 25%. I also reworked the wiring so it leaves through the bottom of the tube. [Why the bottom: so water cannot run down the cable into the joint, or for cleaner routing?]

## How I tested it

[How did you check that it stayed dry: a dunk test, time on the water? How did you measure the 25%? Did the drone read the colours correctly?]

## Results

After the redesign, heat resistance was 25% higher, and the tower runs sealed on Propagator. [Hours on the water without a leak, or competition results, if you know them.]

## Next time

[What would you change with two more weeks? For example, a temperature sensor inside the tube so the Pico could dim the LEDs before the sled overheats.]
