---
title: Low-Cost EEG Electrode for Brain-Computer Interfaces
outcome: Initiated the partnership with NeuroPawn Biotechnologies, wrote the proposal and IRB protocol that made it an approved senior capstone, and lead the five-person team building and validating the electrode.
status: active
period: 2026 - 2027
order: 3
audiences: [neurotech, bigtech]
context: NeuroPawn Biotechnologies, senior capstone at New Mexico State University
role: Team lead, 5-person team
tags: [EEG, Dry Electrodes, BCI, Signal Processing, Materials, Additive Manufacturing]
metrics:
  - { value: "5", label: "person team led across four disciplines" }
  - { value: "7", label: "electrode parameters benchmarked against the incumbent" }
  - { value: "10", label: "design concepts, down-selected by weighted scoring" }
  - { value: "IRB", label: "human-subjects protocol authored" }
artifacts: []
figure: image
figureData:
  caption: "Capstone meet and greet, recruiting the team and running the NeuroPawn headset live at the poster."
  # Transparent photo that fades into the page: /neuropawn-poster-{700,1400}.{avif,webp}
  blend: "/neuropawn-poster"
  widths: [700, 1400]
  alt: "Cabe Robertson wearing a NeuroPawn EEG headset beside a poster titled Design and Validation of a Low-Cost EEG Electrode for Brain-Computer Interfaces, with live EEG traces on the laptop in front of him"
  width: 1400
  height: 1050
---

## Problem and context

Dry EEG electrodes are what make a brain-computer interface usable outside a
lab: no gel, no long prep, no cleanup. They are also the part that most limits
signal quality, and the good ones are expensive enough to keep BCI work out of
reach for students and early-stage researchers. NeuroPawn Biotechnologies
builds affordable EEG hardware for exactly that audience, so the cost of the
electrode sits directly on top of their mission.

## Getting the project to exist

The project did not come down from a faculty list. I approached NeuroPawn,
proposed the work, and wrote the proposal that got it approved as a senior
capstone, along with the IRB protocol that governs testing on human subjects.

I lead a five-person team spanning four disciplines: electrical engineering,
engineering technology, mechanical engineering, and mechanical engineering
technology. That spread is deliberate. The electrode is simultaneously a
materials problem, a manufacturing problem, and an instrumentation problem, and
no single discipline covers it.

## Scope and method

The new electrode is measured against NeuroPawn's incumbent commercial
electrode on seven parameters: **contact impedance, contact area, DC offset,
noise, frequency response, shielding, and durability**. Materials work centers
on human-safe conductive silicones and plastic-embedded silicone methods, with
SLA and FDM printing for the substrate.

Before anything was built, I wrote the requirements matrix, the test plan, and
the risk register, and the design was chosen from **ten concepts** by weighted
scoring against those requirements.

Bench numbers alone would not settle whether the electrode is actually usable,
so the team is also building a proof-of-concept BCI that steers an **electric
wheelchair using eye-movement signals**, and running it on both the new and the
incumbent electrodes. The comparison is the point: the same task, the same
pipeline, one variable changed.

## Where it stands

In progress. The team is assembled, the test plan is written, and a design has
been selected, but no measurements are published here yet. Results go on this
page when there are results, not before.
