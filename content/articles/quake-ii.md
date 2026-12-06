---
title: "Quake II"
slug: "quake-ii"
summary: "An id Software shooter with a public source release and a 2023 rerelease that revised the interface for game modifications."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Touchstone"
tags:
  - "First-Person Shooters"
  - "Multiplayer"
  - "Modding"
  - "Game Engines"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "First-person shooter"
  # Image source: https://github.com/NVIDIA/Q2RTX/blob/f2526e9a165949f66e91e82f0d63aa7bb2567b4d/setup/q2rtx.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/quake-ii-infobox.webp"
  imageAlt: "Silver Quake II symbol with RTX lettering on a black background"
  caption: "Logo for Quake II RTX, the 2019 ray-traced edition (NVIDIA)."
  Developer: "id Software"
  Genre: "First-person shooter"
  Release: "1997"
  Rerelease: "2023"
references:
  - title: "Quake II GPL source release README"
    url: "https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/readme.txt"
    date: "2012-01-31"
    publisher: "id Software"
  - title: "Quake II Rerelease Game Source"
    url: "https://github.com/id-Software/quake2-rerelease-dll/blob/8dc1fc9794c01ece06881e703851b768fb3994de/README.md"
    date: "2023-10-03"
    publisher: "id Software"
  - title: "Quake II RTX project README"
    url: "https://github.com/NVIDIA/Q2RTX/blob/f2526e9a165949f66e91e82f0d63aa7bb2567b4d/readme.md"
    date: "2025-12-11"
    publisher: "NVIDIA"
  - title: "Quake II RTX v1.0.0"
    url: "https://github.com/NVIDIA/Q2RTX/releases/tag/v1.0.0"
    date: "2019-06-06"
    publisher: "NVIDIA"
---

***Quake II*** is a 1997 first-person shooter by id Software. The studio published the original source under the GNU General Public License, and documentation for the 2023 rerelease describes changes to the interface used by modifications.

## The source release

The public source release documents the original game's code at version 3.19. The accompanying note distinguishes the code, licensed under the GNU General Public License, from the game data, which remains under its original terms. The original game organized its base campaign, capture-the-flag mode, and expansions into separate game modules.[1][2]

## Quake II RTX

NVIDIA released *Quake II RTX* in June 2019. The edition applies path-traced lighting to the 1997 game and builds on Christoph Schied's Q2VKPT branch of the open-source engine. Its renderer adds dynamic lighting and reflections on surfaces such as water and glass. The original id Software game data remains separately licensed.[3][4]

## The 2023 rerelease

The rerelease combined the game modules and changed the interface between the server and the game code. It also introduced a small client-side game module that lets modifications change some behavior that was previously fixed in the client. The game's internal logic was adjusted to run at 40 updates per second, up from 10 in the original. The developers explain that older modifications can require changes to work with the new interface.[2]
