---
title: Acoustic modem housing for an underwater robot
order: 3
summary: "I mounted the acoustic modem on Subjugator, the lab's autonomous submarine: a printed clamping mechanism that holds a sealed Blue Robotics tube on the sub's frame, with the modem PCB on a sled inside. It links the sub to the boat through the water."
context: Machine Intelligence Lab, RoboSub team
dates: "2026"
team: Mechanical team, working with the electrical team
role: "Designed and rapid-prototyped the clamping mechanism, mounted the housing on the back of the sub, and set up the PCB sled so the wiring runs down through an underwater connector."
result: "Over 6 months of underwater mission testing, with a working acoustic link between the sub and the boat."
stages: [sense]
skills: ["Fusion 360", "3D printing", "Rapid prototyping", "Blue Robotics enclosures", "O-ring seals", "Underwater connectors"]
cover: /assets/img/projects/acoustic-modem-housing/cover.jpg
cover_alt: "A clear acrylic tube held upright by two orange 3D-printed clamps, one near the top and one at the bottom, bolted to the carbon-fiber rods and blue aluminum frame of the submarine."
gallery:
  - src: /assets/img/projects/acoustic-modem-housing/01.jpg
    alt: "The submarine on a workbench, with the clear housing tube held by orange printed clamps that wrap around the tube and grip the carbon-fiber rods of the frame. The tube's end caps are off."
    caption: "The housing tube in my clamps on the sub's frame, with the end caps off. The top clamp hangs from the carbon-fiber rod, and a second clamp holds the bottom of the tube."
---

## The problem

Subjugator, the lab's submarine, and Propagator, the team's autonomous boat, have to talk to each other while the sub is under water. To do that, each vehicle carries an acoustic modem and a transducer. The boat's transducer hangs below the waterline from the [sensor array]({{ '/projects/02-propagator-sensor-frame/' | relative_url }}) I built.

On the sub, the modem's PCB had to stay dry, be held firmly to the frame, and be wired back to the sub's computer box.

## System overview

![Block diagram: the Jetson on the sub, then an underwater connector, then the acoustic modem PCB on a sled inside a Blue Robotics tube, then the transducers carrying the signal through the water to the boat's Jetson]({{ '/assets/img/projects/acoustic-modem-housing/diagram.svg' | relative_url }})

The Jetson in the sub's computer box sends data to the acoustic modem PCB. The PCB processes the signal and drives the sub's transducer. The sound travels through the water to the transducer on the boat, and from there to the boat's Jetson. The result is a wireless data link under water, between the sub and the boat.

## Key decisions

- **An off-the-shelf waterproof tube.** We bought Blue Robotics tubes, which seal with O-rings, instead of making our own enclosure. The PCB goes inside.
- **A clamping mechanism I designed.** I rapid-prototyped clamps that hold on to both the tube and the sub's frame, and mounted the housing on the back of the sub.
- **A sled that sends the wiring down.** The PCB sits on a sled inside the tube, designed so the cables run downward through an underwater connector and on to the computer box. The same connector carries the PCB's power and its data.

## Results

The housing and its wiring went through more than six months of underwater mission testing and worked very well, giving the team its underwater link between the sub and the boat.
