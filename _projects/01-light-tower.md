---
title: Waterproof light tower for boat-to-drone signalling
order: 1
summary: "I built the light tower that lets Propagator, the lab's autonomous boat, show a colour sequence to the team's drone: a NeoPixel LED matrix driven by a Raspberry Pi Pico, sealed in a clear tube on a 3D-printed sled I designed and then redesigned after heat failures."
context: Machine Intelligence Lab, RobotX team
dates: "2026"
team: Mechanical team, working with the electrical and software teams
role: "Chose the NeoPixel and Pico, prototyped and redesigned the sled, reworked the wiring, and built the waterproof penetrator from epoxy and off-the-shelf parts. The software team reduced the microcontroller's power output."
result: "25% more heat resistance after the redesign, and over a month of real water testing on Propagator."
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
    caption: "The tower lit red on the mast in September 2026, seen from below."
---

## The problem

In one RobotX task, Propagator has to watch a sequence of coloured lights (red, green, and blue) and then pass that sequence on to the team's unmanned aerial vehicle. The boat's cameras and sensors read the sequence. My job was the display that passes it on: a light the drone can read from the air.

It rides on an open boat, so the electronics inside had to stay completely dry. "Done" meant a sealed light that showed the sequence the Jetson asked for, and held together on the water.

## System overview

![Block diagram: Propagator's cameras and sensors, then the Jetson central processor, then an epoxy-sealed penetrator, then the Raspberry Pi Pico on the sled, then the NeoPixel LED matrix that shows the colour sequence to the drone]({{ '/assets/img/projects/light-tower/diagram.svg' | relative_url }})

Propagator's cameras and sensors watch the sequence. The Jetson, the boat's central processor, decides which colours to show and sends them to the Raspberry Pi Pico. The cables enter the sealed tube from the bottom, through an epoxy penetrator, because the Jetson sits below the tower, inside the hull. The Pico sits on a 3D-printed sled inside the tube and drives the NeoPixel matrix wrapped around it.

## Key decisions

- **A NeoPixel matrix and a Pico.** Every LED in the matrix is addressable RGB, so one data line from the Pico can show any of the three colours, bright enough to read from the drone. The Pico is small enough to fit on a sled inside the tube and takes its commands from the Jetson.
- **A sled inside a sealed tube.** I prototyped a printed sled that carries the Pico and holds the matrix in place, so the whole assembly slides into a clear tube and seals at the end caps.
- **A home-made penetrator.** I made the waterproof cable penetration from epoxy and off-the-shelf parts.

## What went wrong

The first sled had mounting failures: the microcontroller's heat was trapped in the sealed tube with no airflow, and the PETG sled warped.

The fix came in three parts:

- I switched the printed parts from PETG to ABS, which tolerates higher temperatures.
- The software team reduced the microcontroller's power output.
- I designed a thermal gap between the microcontroller and the enclosure.

Together these raised heat resistance by 25%. I also reworked the wiring so it leaves through the bottom of the tube. The Jetson sits below the tower, inside the boat, so routing the cables downward gave a better path to it.

## How I tested it

The tower went through more than a month of real water testing on Propagator.

## Results

The redesigned tower has 25% more heat resistance than the first version.
