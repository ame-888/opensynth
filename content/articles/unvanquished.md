---
title: "Unvanquished"
slug: "unvanquished"
summary: "An arena game that combines combat between two factions with construction and separates its game rules from the Dæmon engine."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Deep Cut"
tags:
  - "Arena Shooters"
  - "Base Building"
  - "Multiplayer"
  - "Open Source"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Team-based arena game"
  # Image source: https://github.com/Unvanquished/Unvanquished/blob/v0.56.0/pkg/unvanquished_src.dpkdir/ui/assets/logos/fuzzy_blue.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/unvanquished-infobox.webp"
  imageAlt: "Turquoise Unvanquished emblem and lettering"
  caption: "Unvanquished emblem from the game interface (Unvanquished project)."
  Genre: "Team-based arena game"
  Factions: "Humans and aliens"
  Engine: "Dæmon"
references:
  - title: "Unvanquished project README"
    url: "https://github.com/Unvanquished/Unvanquished/blob/v0.56.0/README.md"
    date: "2026-03-25"
    publisher: "Unvanquished project"
  - title: "Beta 56 Release"
    url: "https://github.com/Unvanquished/Unvanquished/releases/tag/v0.56.0"
    date: "2026-03-25"
    publisher: "Unvanquished project"
  - title: "Unvanquished construction rules"
    url: "https://github.com/Unvanquished/Unvanquished/blob/v0.56.0/src/sgame/sg_buildable.cpp"
    date: "2026-03-25"
    publisher: "Unvanquished project"
---

***Unvanquished*** is a team-based arena game in which humans and aliens fight and can construct buildings. Its gameplay code runs on the Dæmon engine.

## Arena play

Humans and aliens can build while the match is underway, combining arena combat with base management. The two sides have different structures, including a reactor for the humans and an Overmind for the aliens. Buildings draw on a team budget, which the game checks when a player attempts to place a structure.[1][3]

## Development

Unvanquished is divided among the game logic, the Dæmon engine, and the assets used by both. The project publishes the gameplay code separately so that contributors can work on the official game or produce modified rules without building a replacement engine. A public release line tracks playable versions, including the Beta 56 release published in March 2026.[1][2]
