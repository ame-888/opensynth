---
title: "Mindustry"
slug: "mindustry"
summary: "A strategy game combining factory automation with tower defense and controllable units."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Factory Games"
  - "Tower Defense"
  - "Real-Time Strategy"
  - "Open Source"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Automation and tower-defense game"
  # Image source: https://github.com/Anuken/Mindustry/blob/v146/core/assets-raw/sprites/ui/logo.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/mindustry-infobox.webp"
  imageAlt: "Mindustry in pale block letters with orange accents at either end"
  caption: "In-game title logo (Anuken)."
  Genre: "Automation, tower defense, and real-time strategy"
  Platforms: "Desktop and Android"
  Dedicated server: "Available"
references:
  - title: "Mindustry project README"
    url: "https://github.com/Anuken/Mindustry/blob/v146/README.md"
    date: "2023-09-04"
    publisher: "Anuken"
  - title: "7.0 Build 146 "
    url: "https://github.com/Anuken/Mindustry/releases/tag/v146"
    date: "2023-09-04"
    publisher: "Anuken"
  - title: "Conveyor block implementation"
    url: "https://github.com/Anuken/Mindustry/blob/v146/core/src/mindustry/world/blocks/distribution/Conveyor.java"
    date: "2023-09-04"
    publisher: "Anuken"
---

***Mindustry*** is a strategy game that combines factory automation with tower defense. Conveyors move items between blocks in a base, and match rules can alter the cost of blocks and mobile units.

## Construction and combat

Both factories and defenses are built from placeable blocks. Conveyor blocks accept items and pass them to adjacent blocks. Each conveyor has a limited capacity, and the game expresses its throughput in items per second. Mobile units travel through the same maps, where solid blocks and the boundary between land and water matter for finding a route. Build 146 addressed cases in which units handled those obstacles incorrectly.[1][2][3]

## Game rules

Matches can apply cost multipliers to units and blocks. These settings affect the resources needed to assemble an army or expand a base, so the same pieces can have different costs under different rules. The project distributes server builds alongside playable releases and documents separate desktop and Android builds.[1][2]
