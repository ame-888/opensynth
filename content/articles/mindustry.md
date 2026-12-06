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
lastUpdated: "2026-12-06"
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

Players place blocks to build factories and defenses. Conveyor blocks accept items and pass them to adjacent blocks. Each conveyor has a limited capacity, and the game expresses its throughput in items per second. Mobile units travel through the same maps, where solid blocks and the boundary between land and water matter for finding a route. Build 146 addressed cases in which units handled those obstacles incorrectly.[1][2][3]

## Game rules

Matches can apply cost multipliers to units and blocks. These settings affect the resources needed to assemble an army or expand a base, so the same pieces can have different costs under different rules. The project distributes server builds alongside playable releases and documents separate desktop and Android builds.[1][2]

## Supply lines

Factories can link several stages of production. A conveyor must reach the next block, and its capacity limits how much material can reach it. Adding factories is useful only if the network can distribute their output. Defenses and units also draw on the supply system, making an interruption in transport relevant to more than one area of a base.[1][3]

## Units and terrain

A map’s land and water affect the space available for construction and movement. Units that need to reach a target must find a route around placed structures and natural obstacles. The same boundary can therefore matter both to designing the base and to how a fight proceeds. Cost settings and map conditions can move the balance of a match toward production or defense while retaining the underlying relationship between the two.[1][2]
