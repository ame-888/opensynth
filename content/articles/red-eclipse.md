---
title: "Red Eclipse"
slug: "red-eclipse"
summary: "An open-source arena shooter with wall running, dashes, configurable modes, and a cooperative map editor."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Deep Cut"
tags:
  - "Arena Shooters"
  - "Parkour"
  - "Level Design"
  - "Open Source"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Parkour arena shooter"
  # Image source: https://github.com/redeclipse/redeclipse.github.io/blob/7d61cba3e0ef4a4410d22199ca0f831554ee636a/docs/images/maps/battlefield.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/red-eclipse-infobox.webp"
  imageAlt: "Multi-level interior arena with metal platforms and walkways"
  caption: "The Battlefield map (Red Eclipse project)."
  Genre: "Arena shooter"
  Engine: "Tesseract (version 2.0 onward)"
  Map editor: "Collaborative online editing"
references:
  - title: "Red Eclipse project README"
    url: "https://github.com/redeclipse/base/blob/c5cb47e48f192d993a0f98ef49347c886efd9cc0/Readme.md"
    date: "2026-12-05"
    publisher: "Red Eclipse project"
  - title: "v2.0.0 (Jupiter Edition)"
    url: "https://github.com/redeclipse/base/releases/tag/v2.0.0"
    date: "2019-12-19"
    publisher: "Red Eclipse project"
---

***Red Eclipse*** is an open-source arena shooter whose movement includes wall running and dashes. Players can edit maps together online using the built-in editor.

## Movement and maps

Movement abilities include boosts and dashes alongside wall running. Game modes can be altered by mutators, rule changes that modify how a match plays. Maps are editable from within the game, and the same editor can be used collaboratively over the network.[1]

## Engine change

The 2.0 release, also called *Jupiter Edition*, switched the project from Cube 2 to the Tesseract engine. Its release notes describe changes to the renderer such as real-time lighting and shadows, volumetric lighting, and reflections on water. The new pipeline also changed how maps and models were lit, in addition to expanding the visual effects available to map makers.[2]

## Movement choices

Wall running and dashing change how a player crosses a map and can open routes between platforms that are difficult to reach with ordinary movement. Rule variations can alter how those abilities are used during a match. A map author can take the movement system into account when placing routes and when deciding whether to include large spaces or constricted passages.[1]

## Map collaboration

Players can edit a map inside the game and see the results in the same environment used to play it. Networked editing lets more than one person make changes. An engine change has consequences for those authors as well as players, because lights, water and models can appear differently after the renderer is updated. The 2.0 release illustrates such a shift in the tools available to build and present levels.[1][2]
