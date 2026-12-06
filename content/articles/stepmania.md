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
lastUpdated: "2026-12-05"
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

In the game's SSC format, the song entry records its title, artist, and music file. Timing fields specify tempo changes and the offset relative to the music. The same file can carry chart-specific information, including the type of steps and the difficulty. Keeping chart data separate from the sound recording allows the same recording to be used with different step sequences.[1][2]

## Themes and interfaces

StepMania's documentation includes an interface for writing themes in Lua. The notes for version 5.0.12 distinguish changes visible to players, such as how to pause or reach the options screen during song selection, from changes for theme authors. The release also restored loading profiles from USB drives.[1][3]
