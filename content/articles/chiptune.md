---
title: "Chiptune"
slug: "chiptune"
summary: "Chiptune is electronic music made with the sound capabilities of computers and game consoles, or with tools that reproduce those capabilities. It draws on the characteristic voices and effects available on sound chips."
category: "Culture & Media"
subcategory: "Music"
quality: "Primer"
notability: "Landmark"
tags:
  - "Electronic Music"
  - "Video Game Music"
  - "Sound Chips"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Electronic music tradition"
  Common tools: "Sound chips and trackers"
  Example hardware: "[[Commodore 64]] SID"
references:
  - title: "Furnace: Supported sound chips and tracker features"
    url: "https://github.com/tildearrow/furnace/blob/fea53c4eca1623a24fe2298e47b67073c062f849/README.md"
    date: "2026-12-03"
    publisher: "Furnace contributors"
  - title: "Furnace tracker pattern documentation"
    url: "https://github.com/tildearrow/furnace/blob/fea53c4eca1623a24fe2298e47b67073c062f849/doc/3-pattern/README.md"
    date: "2026-12-03"
    publisher: "Furnace contributors"
---

**Chiptune** is electronic music made with the sound capabilities of computers and game consoles, or with tools that reproduce those capabilities. It draws on the characteristic voices and effects available on sound chips.

## Sound

Different chips provide different musical resources. Common examples include square-wave and noise channels, wavetable generators and frequency modulation. The SID in the [[Commodore 64]] and the sound hardware of the Game Boy are examples of systems used for chip-based music.[1]

## Composition

A music tracker organizes notes and effects into rows grouped as patterns. The tracks can correspond to channels available on the target device, with separate controls for pitch, volume and other effects. Modern trackers can present a similar workflow for several emulated chips.[1][2]

## Sound channels

A chip with only a few independent voices gives a composer choices about which one plays a bass line, a melody or percussion. An effect can change the pitch, waveform or volume over the duration of a note. Noise channels can supply drum-like sounds. Chips named in the Furnace documentation differ in their available waveforms and controls, so the same composition may require different arrangements on two devices.[1]

## Trackers and hardware

Trackers store patterns of notes and effect commands arranged by channel. An order of patterns determines their sequence in the completed piece. Reusing a pattern can simplify changes to repeated material. Software emulation allows composers to work with sound systems they do not physically own, while arrangements aimed at a particular machine can preserve its constraints and the audible results of working within them.[1][2]
