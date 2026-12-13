---
title: Sensor frame and LiDAR mount for an autonomous boat
order: 2
summary: "I designed and built an 80/20 aluminum sensor-array frame and LiDAR mount for Propagator, the lab's autonomous surface vessel, so its sensors get an unobstructed 360° view."
context: Machine Intelligence Lab, RobotX team
dates: "2026"
team: Mechanical team, working with the electrical and software teams
role: "Designed, iterated, and built the sensor frame and LiDAR mount; agreed mounting, wiring, and sensor-placement interfaces with the electrical and software teams."
result: "5 CAD-driven prototype iterations, 66% more sensor mounting capacity, and unobstructed 360° sensing."
stages: [sense]
skills: ["Fusion 360", "80/20 aluminum framing", "Velodyne Puck LiDAR", "Sensor integration", "Prototyping"]
cover: /assets/img/projects/propagator-sensor-frame/cover.jpg
cover_alt: "A Velodyne Puck LiDAR seated in an orange 3D-printed mount on top of a box frame of silver 80/20 aluminum extrusion, bolted to the vehicle's hull, with a GNSS antenna behind it."
gallery:
  - src: /assets/img/projects/propagator-sensor-frame/01.jpg
    alt: "The 80/20 aluminum frame seen from above: the LiDAR mount bolts across the top rails, and orange printed clamps lower in the frame hold a clear cylindrical enclosure with a cable connector on its end cap."
    caption: "The frame in April 2026. The LiDAR sits at the top of the frame, and the lower rails carry more mounting points."
---

<!-- Peter: check every sentence. Replace each [bracketed] question with your own answer, or delete it. Confirm the April 2026 photo shows your frame, and which of the 5 iterations it is. What is in the clear tube held by the orange clamps lower in the frame? A CAD screenshot would also help. -->

## The problem

Propagator is the lab's autonomous surface vessel for the RobotX competition. It finds its way using sensors such as a Velodyne Puck LiDAR and cameras, and they only work if nothing on the boat blocks their view. The sensors need a rigid mount at the right height, with room for every sensor the software team wants.

"Done" meant a frame that held the full sensor suite, gave the LiDAR a clear 360° view, and held up to [conditions: waves, transport, vibration?].

## System overview

![Block diagram: Velodyne Puck LiDAR, then a custom LiDAR mount, then the 80/20 aluminum sensor-array frame, then the vehicle hull and electronics]({{ '/assets/img/projects/propagator-sensor-frame/diagram.svg' | relative_url }})

The LiDAR sits on a custom mount at the top of an 80/20 aluminum frame. The frame bolts to the hull and carries [which other sensors?]. Cable runs and connector positions were agreed with the electrical team in a shared Fusion 360 assembly.

## Key decisions

- **80/20 extrusion instead of a welded or printed frame.** [Why: easy to adjust while sensor positions were still changing? What else did you consider?]
- **Five prototype iterations.** [What changed between versions, and what made you start the next one?]
- **Interfaces agreed in one shared CAD model.** Working in the same Fusion 360 assembly as the electrical and software teams meant mounting points, wire paths, and sensor positions were settled before parts were cut.

## What went wrong

[One real story from the iterations: a clash, an obstructed view, a vibration problem, a part that did not fit.]

## How I checked it

[How did you confirm the 360° view was unobstructed: a LiDAR point cloud with no gaps, a check in CAD? How was it tested on the water?]

## Results

Five CAD-driven prototype iterations, a 66% increase in sensor mounting capacity, and unobstructed 360° sensing during robotics mission tasks. [How did you measure the 66%: number of mounting positions before and after?]

## Next time

[What would you change with two more weeks?]
