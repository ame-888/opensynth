---
title: "StepMania"
slug: "stepmania"
summary: "A rhythm game designed for home and arcade use, with support for song-specific charts and customizable themes."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Rhythm Games"
  - "Dance Games"
  - "Arcade Games"
  - "Game Editors"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Rhythm game and simulator"
  # Image source: https://github.com/stepmania/stepmania/blob/v5.0.12/Manual/data/logo.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/stepmania-infobox.webp"
  imageAlt: "StepMania wordmark in blue beveled lettering"
  caption: "Logo from the StepMania manual (StepMania project)."
  Genre: "Rhythm game"
  Intended use: "Home and arcade"
  Chart format: "SSC"
references:
  - title: "StepMania project README"
    url: "https://github.com/stepmania/stepmania/blob/v5.0.12/README.md"
    date: "2016-08-14"
    publisher: "StepMania project"
  - title: "SSC step chart file format"
    url: "https://github.com/stepmania/stepmania/blob/v5.0.12/Docs/SimfileFormats/ssc_msd5.txt"
    date: "2016-08-14"
    publisher: "StepMania project"
  - title: "StepMania 5.0.12"
    url: "https://github.com/stepmania/stepmania/releases/tag/v5.0.12"
    date: "2016-08-14"
    publisher: "StepMania project"
---

***StepMania*** is a rhythm game for home and arcade use. It stores song information and steps in chart files and supports customizable themes.

## Step charts

In the game's SSC format, the song entry records its title, artist, and music file. Timing fields specify tempo changes and the offset relative to the music. The same file can carry chart-specific information, including the type of steps and the difficulty. Separate charts can pair different step sequences with the same recording.[1][2]

## Themes and interfaces

StepMania's documentation includes an interface for writing themes in Lua. The notes for version 5.0.12 distinguish changes visible to players, such as how to pause or reach the options screen during song selection, from changes for theme authors. The release also restored loading profiles from USB drives.[1][3]

## Audio and timing

A chart synchronizes the movement of visual cues with a recording. It can express when the pulse changes and when stops occur. Accuracy is judged against the chart’s time information, so the music and chart must agree even when a track uses several tempos. Different steps for a song can share much of that timing while asking for different patterns of movement or different input layouts.[1][2]

## Custom installations

A theme provides screens and their behavior, which lets an installation present song selection, results and options in a different way. Separating theme information from the song collection allows changes to the interface without reauthoring charts. Profile support also matters in shared settings, where more than one player may use the same cabinet or installation and want to retain individual settings and results.[1][3]
