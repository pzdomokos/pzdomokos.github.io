---
title: Sensor array for an autonomous boat
order: 2
summary: "I designed and built the 80/20 aluminum sensor array on Propagator, the lab's autonomous boat: a LiDAR mount on top, a dual fisheye camera setup below it, and the mount for the underwater acoustic modem transducer."
context: Machine Intelligence Lab, RobotX team
dates: "2026"
team: Mechanical team, working with the electrical and software teams
role: "Designed the frame and mounts in Fusion 360, cut and assembled the frame on the boat, and agreed mounting, wiring, and sensor-placement interfaces with the electrical and software teams."
result: "5 CAD-driven prototype iterations, 66% more sensor mounting capacity, and unobstructed 360° sensing."
stages: [sense]
skills: ["Fusion 360", "80/20 aluminum framing", "Velodyne Puck LiDAR", "Dell fisheye cameras", "Acoustic transducer", "Sensor integration"]
cover: /assets/img/projects/propagator-sensor-frame/cover.jpg
cover_alt: "A Velodyne Puck LiDAR seated in an orange 3D-printed mount on top of a box frame of silver 80/20 aluminum extrusion, bolted to the boat's hull, with a GNSS antenna behind it."
gallery:
  - src: /assets/img/projects/propagator-sensor-frame/01.jpg
    alt: "The 80/20 aluminum frame seen from above: the LiDAR mount bolts across the top rails, and orange printed clamps lower in the frame hold a clear cylindrical enclosure with a cable connector on its end cap."
    caption: "The array in April 2026. The LiDAR sits on top so nothing blocks its scan; the space below it holds the other mounts."
---

## The problem

Propagator is the lab's autonomous surface vessel for the RobotX competition. It senses its surroundings with a LiDAR and cameras, and talks to the team's submarine through an acoustic modem. Before this frame, the boat only had mounts for its GPS and the light tower. It needed more mounting interfaces for all of these sensors, and each one has its own needs: the LiDAR must see all the way around, the cameras need to face forward and back, and the modem transducer has to sit under water.

"Done" meant one frame that held the LiDAR, the cameras, and the transducer, with a clear 360° view for the LiDAR.

## System overview

![Block diagram: a Velodyne Puck LiDAR on top, dual fisheye cameras front and back, and an acoustic modem transducer below the waterline, all mounted on an 80/20 aluminum frame on Propagator's hull]({{ '/assets/img/projects/propagator-sensor-frame/diagram.svg' | relative_url }})

I designed a custom 80/20 aluminum frame in a shared Fusion 360 workspace, then cut the extrusion and assembled it onto the boat.

- **Top:** a mount I designed for the Velodyne Puck LiDAR, which gives the boat 360° environmental detection.
- **Below the LiDAR:** space and mounting for a 360° dual camera setup. Two small Dell cameras with fisheye lenses, one facing forward and one back, connect over USB to the Jetson, the boat's central processor.
- **Below the waterline:** the mount for the acoustic modem transducer, which links the boat to the submarine.

## Key decisions

- **80/20 extrusion.** It is very light, which matters most on a boat. It is also easy to cut, resists corrosion, and is modular, so mounts can be added or moved.
- **LiDAR at the highest point.** Anything above or beside the LiDAR shows up as a blind spot in its scan, so it goes on top.
- **Two fisheye cameras, front and back.** The cameras needed to see as much as possible to the front and the back of the boat, so each one gets a wide lens and faces one way.
- **Interfaces agreed in one shared CAD model.** Working in the same Fusion 360 assembly as the electrical and software teams meant mounting points, wire paths, and sensor positions were settled before I cut anything.

## A design disagreement

Another member of the mechanical team and I disagreed on how to mount the LiDAR. We settled it by comparing which design would mount more securely. My design was used: I had designed the frame, so my LiDAR mount fit it better.

## Results

Five CAD-driven prototype iterations, a 66% increase in sensor mounting capacity, and unobstructed 360° sensing during robotics mission tasks. The frame now carries the LiDAR, the cameras, and the modem transducer, where before there was only the GPS and the light tower.

## Next time

I would use fewer vertical beams and make the frame thinner, so the cameras have a clearer view.
