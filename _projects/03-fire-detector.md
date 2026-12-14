---
title: Arduino forest fire detector
order: 4
summary: "In a team of five, I did the wiring and the threshold logic for a small Arduino device that watches the local temperature and raises an alarm when it passes 46 °C, as an early warning for forest fires."
context: Engineering coursework project, University of Florida
dates: Aug 2024 – Dec 2024
team: Five students
role: "Wired the temperature sensor, LEDs, and buzzer to the Arduino, and wrote the threshold logic that triggers the alarm."
result: "Alarm triggers above 46 °C, from sensor reading to blinking outputs."
stages: [sense, acquire, control, actuate]
skills: ["Arduino", "Arduino code", "Temperature sensor", "Threshold logic", "Wiring"]
cover: /assets/img/projects/fire-detector/cover.jpg
cover_alt: "An Arduino with a prototyping shield and a small breadboard carrying a green LED, a red LED, and a buzzer, next to an open blue 3D-printed box with a 9 V battery inside."
gallery:
  - src: /assets/img/projects/fire-detector/01.jpg
    alt: "Two photos side by side. Left: the Arduino from above, with a 9 V battery plugged in and jumper wires running to a green LED, a red LED, and a buzzer on the breadboard. Right: the same board in front of its open blue 3D-printed enclosure."
    caption: "The finished circuit on its 9 V battery, and next to the box it goes into."
  - src: /assets/img/projects/fire-detector/02.jpg
    alt: "Flowchart: Start, then the decision 'Temperature greater than 46 °C?'. If true, pins 2 and 4 go high and pin 3 low, then pin 2 pulses 100 ms on and 100 ms off while pin 4 pulses 600 ms on and 200 ms off. If false, pins 2 and 4 go low, pin 3 goes high for 1 second, then low for 4 seconds. Both branches return to the temperature check."
    caption: "The detector's logic as a flowchart. Above 46 °C two outputs pulse fast at different rates; below it, one output blinks once every five seconds."
---

## The problem

Forest fires are an ongoing problem both in Florida, around Gainesville, and in California. Our team of five wanted a safety and environmental project, so we chose a small device that could be placed throughout a forest, measure the temperature locally, and sound an alarm when it spikes.

My part was the wiring and the threshold logic. "Done" meant the alarm went off whenever the temperature passed the threshold, and stayed quiet below it.

## System overview

![Block diagram: temperature sensor, then Arduino, then threshold logic at 46 °C, then LED and buzzer]({{ '/assets/img/projects/fire-detector/diagram.svg' | relative_url }})

This project covers the whole signal chain in miniature: a temperature sensor, an Arduino that reads it, logic that compares the reading with a threshold, and outputs that signal the result: a green LED, a red LED, and a buzzer. A 9 V battery powers it, and it sits in a 3D-printed box.

## How the logic works

The Arduino checks the temperature in a loop.

- **Above 46 °C:** two outputs (pins 2 and 4) switch on and pulse at different rates: one 100 ms on and 100 ms off, the other 600 ms on and 200 ms off.
- **At or below 46 °C:** those outputs stay off, and a third output (pin 3) blinks for 1 second every 5 seconds.

After either branch, it checks the temperature again.

## Key decisions

- **The 46 °C threshold.** I looked up the average high temperature in California and set the threshold above it.
- **Wiring checked before assembly.** I laid out the wiring first and made sure it worked, then wrote the code, and only then put it together on the actual Arduino.

## Results

The finished device reads the temperature, and above 46 °C it switches from its slow idle blink to the alarm.
