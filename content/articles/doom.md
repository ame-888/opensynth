---
title: "Doom"
slug: "doom"
summary: "An id Software first-person shooter with episodes set in places including Phobos and Deimos, later preserved through engine source ports."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Landmark"
tags:
  - "First-Person Shooters"
  - "Game Engines"
  - "Game Preservation"
  - "Science Fiction"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "First-person shooter"
  # Image source: https://github.com/fabiensanglard/gebbdoom/blob/5c06a6b926f62c049159d29df688ff7985d9bcf0/src/screenshots/doom_title_4_3.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/doom-infobox.webp"
  imageAlt: "A marine holding a firearm in front of a red background beneath the Doom wordmark"
  caption: "Doom title screen (id Software), reproduced in Fabien Sanglard's Game Engine Black Book: DOOM."
  Developer: "id Software"
  Genre: "First-person shooter"
  Release: "December 10, 1993"
  Original platform: "DOS"
  Setting: "Phobos and Deimos"
references:
  - title: "Doom source release README"
    url: "https://github.com/id-Software/DOOM/blob/a77dfb96cb91780ca334d0d4cfd86957558007e0/README.TXT"
    date: "1997-12-23"
    publisher: "id Software"
  - title: "Linux Doom 1.10 English game text"
    url: "https://github.com/id-Software/DOOM/blob/a77dfb96cb91780ca334d0d4cfd86957558007e0/linuxdoom-1.10/d_englsh.h"
    date: "1997-12-23"
    publisher: "id Software"
  - title: "Chocolate Doom project README"
    url: "https://github.com/chocolate-doom/chocolate-doom/blob/chocolate-doom-3.1.1/README.md"
    date: "2025-08-16"
    publisher: "Chocolate Doom project"
  - title: "Team and distribution, Game Engine Black Book: DOOM"
    url: "https://github.com/fabiensanglard/gebbdoom/blob/5c06a6b926f62c049159d29df688ff7985d9bcf0/src/team_distribution.tex"
    date: "2026-09-10"
    publisher: "Fabien Sanglard"
---

***Doom*** is a 1993 first-person shooter by id Software whose locations include installations on Phobos and Deimos. Later ports of its engine have made the game playable on systems beyond the original DOS release.

## Episodes

The game's text identifies locations such as Phobos Lab and the Deimos Anomaly. Its episodes take the player through facilities infested with demons, with the story advancing in passages after episodes. During a level, some doors or switches require a key of a particular color. The interface reports when the player tries to use one without the corresponding key. Pickup messages identify items such as armor, ammunition, and weapons, including the shotgun and plasma gun.[2]

## Shareware distribution

Id Software made the nine-map opening episode, *Knee-Deep in the Dead*, available as shareware. The free episode ended with instructions for obtaining the additional episodes. In *Game Engine Black Book: DOOM*, Fabien Sanglard describes how copies of the shareware edition circulated on floppy disks, including copies bundled with a strategy book, and how id Software released the game online on December 10, 1993.[4]

## Source ports

In a December 1997 note accompanying the release of the engine source, John Carmack explained that a third-party sound library prevented the team from releasing the DOS code, so the published version ran on [[Linux]]. The release required game data supplied separately. The Chocolate Doom project later used the engine code to reproduce the behavior of the original DOS game on newer systems, including compatibility with its configuration files.[1][3]

## Layout and movement

The player moves through maps whose doors, lifts and switches determine which areas are open. A key found in one part of a level can send the player back through previously visited rooms. Some routes reveal hidden pickups or rooms. The combinations of fast movement, locked paths and changes to the environment make the sequence of encounters depend on how the player navigates the map.[2][4]

## Game data

The engine loads levels, graphics, sounds and other game information from data archives commonly called WADs. Distributing data separately from the engine allowed later implementations to read the same original levels. It also let authors create additional maps and replacements for parts of the data. A port such as Chocolate Doom focuses on matching original behavior, which can matter for projects designed around the timing and limitations of the DOS release.[1][3][4]
