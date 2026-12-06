---
title: "Open Hexagon"
slug: "open-hexagon"
summary: "A geometric arcade game by Vittorio Romeo in which the player steers a marker through gaps in moving walls."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Deep Cut"
tags:
  - "Indie Games"
  - "Arcade Games"
  - "Rhythm Games"
  - "Modding"
lastUpdated: "2026-12-06"
featured: false
infobox:
  # Image source: https://github.com/vittorioromeo/SSVOpenHexagon/blob/1e2cba71242ab149d548abdb54d3bceb92c33922/art/headercapsule.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/open-hexagon-infobox.webp"
  imageAlt: "Open Hexagon lettering beside a red outlined hexagon on a dark background"
  caption: "Open Hexagon promotional art (Vittorio Romeo)."
  Developer: "Vittorio Romeo"
  Genre: "Arcade survival"
  Influenced by: "Super Hexagon"
references:
  - title: "Open Hexagon project overview"
    url: "https://github.com/vittorioromeo/SSVOpenHexagon/blob/1e2cba71242ab149d548abdb54d3bceb92c33922/README.md"
    date: "2023-04-21"
    publisher: "Vittorio Romeo"
  - title: "Open Hexagon 1.92b"
    url: "https://github.com/vittorioromeo/SSVOpenHexagon/releases/tag/1.92b"
    date: "2013-07-03"
    publisher: "Vittorio Romeo"
  - title: "Open Hexagon level documentation"
    url: "https://github.com/vittorioromeo/SSVOpenHexagon/blob/1e2cba71242ab149d548abdb54d3bceb92c33922/old/_DOCUMENTATION/README_LEVELS.html"
    date: "2023-04-21"
    publisher: "Vittorio Romeo"
---

***Open Hexagon*** is an arcade survival game created by Vittorio Romeo and inspired by Terry Cavanagh's *Super Hexagon*. The player steers a marker around a center, moving through gaps in approaching walls.

## Gameplay

The challenge consists of staying clear of incoming wall patterns for as long as possible. Rotation and timing matter because a wall can occupy several adjacent sides of the playing field while leaving only a small gap. The project supports custom stages. Its level documentation separates the settings governing the arena and its motion from the scripts that define incoming patterns.[1][3]

## Development

Romeo published desktop builds early in the project's development. Version 1.92b, a July 2013 release, offered Windows and Linux binaries. The later project documentation credits Terry Cavanagh as the creator of the game that inspired it and identifies community contributions to the game's source and testing.[1][2]

## Pattern reading

As a wall moves toward the center, the player has to identify which direction remains open and reach it before contact. A sequence can require choosing the next gap while still moving out of the previous one. Rotation changes the visual position of gaps relative to the display without removing the need to move around the same arena. These combined demands explain why the levels can be difficult even though the player has few controls.[1][3]

## Custom levels

Level authors can set properties of the arena and write scripts that introduce patterns. The separation makes the same arrangement of walls behave differently if the surrounding motion or level speed is changed. A collection of patterns can also be reorganized to make a distinct stage. The project’s documentation makes these features available to contributors alongside the original levels.[1][3]
