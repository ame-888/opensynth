---
title: "OpenRA"
slug: "openra"
summary: "An open-source engine that supplies playable reimaginings of several Westwood real-time strategy games."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Cult Classic"
tags:
  - "Real-Time Strategy"
  - "Game Engines"
  - "Game Preservation"
  - "Open Source"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Real-time strategy game engine"
  # Image source: https://github.com/OpenRA/openra.github.io/blob/4567a876e909f56164e689e4a537a1b75cae25f3/images/news/20241116-map-editor.webp
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/openra-infobox.webp"
  imageAlt: "Top-down battlefield map with an inset minimap and the editor's tools on the right"
  caption: "OpenRA's map editor (OpenRA project)."
  Type: "Real-time strategy engine"
  Included games: "Red Alert, Tiberian Dawn, and Dune 2000"
  Tools: "Map editor"
references:
  - title: "OpenRA project README"
    url: "https://github.com/OpenRA/OpenRA/blob/release-20250330/README.md"
    date: "2025-03-30"
    publisher: "OpenRA project"
  - title: "OpenRA Red Alert module manifest"
    url: "https://github.com/OpenRA/OpenRA/blob/release-20250330/mods/ra/mod.yaml"
    date: "2025-03-30"
    publisher: "OpenRA project"
  - title: "Playtest 20241116"
    url: "https://github.com/OpenRA/openra.github.io/blob/4567a876e909f56164e689e4a537a1b75cae25f3/news/playtest-20241116/index.html"
    date: "2024-11-16"
    publisher: "OpenRA project"
---

***OpenRA*** is an open-source real-time strategy engine distributed with playable adaptations of *Command & Conquer: Red Alert*, *Command & Conquer: Tiberian Dawn*, and *Dune 2000*.

## Included games

The project distributes its versions of the three Westwood games as modules. Each module supplies the definitions required for a particular game on top of common engine facilities. For example, the *Red Alert* manifest identifies package formats, interfaces, and paths for scripts, with entries for both shared and game-specific resources.[1][2]

## Maps and multiplayer

The project maintains a guide for multiplayer play and a separate guide to constructing maps. Players can use those tools to build scenarios within the rules of a supplied module. The November 2024 playtest introduced a revised editor with movable selections, movable map objects, a marker layer, and measuring tools. The same update added an in-game database to the *Tiberian Dawn* module, giving players a reference for units, structures, and technologies.[1][3]

## Rules as data

OpenRA uses a shared engine to interpret the map and content definitions supplied by each game. In the Red Alert module, the manifest supplies the paths to assets, scripts and rules. A module can add or change those files independently. The separation gives developers a way to make related games share facilities such as rendering and network play while supplying distinct production and unit rules.[1][2]

## Editing and releases

The map editor works with the objects and terrain available to the chosen game module. Tools for marking positions, measuring distances and moving groups of objects help authors revise an existing layout. Playtest builds offer an opportunity to try such changes before a general release. Because playable modules and the editor develop together, a version can add tools for authors as well as changes to the included matches.[1][3]
