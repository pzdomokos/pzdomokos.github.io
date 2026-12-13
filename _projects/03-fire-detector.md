---
title: Arduino forest fire detector
order: 3
summary: "I built and programmed the sensor subsystem of an Arduino early-warning device that sounds a buzzer and lights an LED when the temperature passes a threshold."
context: Engineering coursework project, University of Florida
dates: Aug 2024 – Dec 2024
team: "[Solo, or N people?]"
role: "Wired the temperature sensor to the Arduino and wrote the threshold logic that triggers the alarms."
result: "Alarm triggers at 45 °C, from sensor reading to LED and buzzer."
stages: [sense, acquire, control, actuate]
skills: ["Arduino", "Temperature sensor", "Embedded C/C++", "Threshold logic", "Wiring"]
cover: /assets/img/projects/fire-detector/diagram.svg
cover_alt: "Block diagram: temperature sensor, then Arduino, then threshold logic at 45 °C, then LED and buzzer."
---

<!-- Peter: check every sentence. Replace each [bracketed] question with your own answer, or delete it. Your two résumés give different thresholds (30 °C and 45 °C); this page uses 45 °C. Use the right one here and on both résumés. -->

## The problem

The goal was a small device that warns early when a fire starts nearby. My part was the sensor subsystem: measuring temperature and deciding when to raise the alarm.

"Done" meant the device sounded the alarm every time the temperature passed the threshold, and stayed quiet below it.

## System overview

![Block diagram: temperature sensor, then Arduino, then threshold logic at 45 °C, then LED and buzzer]({{ '/assets/img/projects/fire-detector/diagram.svg' | relative_url }})

This project covers the whole signal chain in miniature: a sensor, an Arduino that reads it, logic that compares the reading with a threshold, and two outputs (an LED and a buzzer).

## Key decisions

- **The sensor.** [Which temperature sensor (for example a TMP36, DHT11, or thermistor), and why? Analog or digital output?]
- **The 45 °C threshold.** [Why that number? High enough to ignore a hot day, low enough to catch a fire early?]
- **How often to read.** [How often did the code read the sensor, and why was that fast enough?]

## What went wrong

[Any wrong readings, false alarms, or wiring mistakes, and how you found them.]

## How I checked the readings

[Did you compare against a thermometer, or warm the sensor with your hand or a hair dryer and watch the serial monitor?]

## Results

The alarm triggers at 45 °C, lighting the LED and sounding the buzzer.

## Next time

[With two more weeks: add hysteresis so the alarm does not flicker around the threshold, add a smoke or gas sensor, or log readings to an SD card?]
