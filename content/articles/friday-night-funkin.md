---
title: "Friday Night Funkin'"
slug: "friday-night-funkin"
summary: "A rhythm game created for Ludum Dare 47 using HaxeFlixel, with a browser demo and tools for editing charts."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Chronicle"
notability: "Cult Classic"
tags:
  - "Rhythm Games"
  - "Game Jams"
  - "Browser Games"
  - "Modding"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/friday-night-funkin-infobox.webp"
  imageAlt: "Friday Night Funkin' title in pink and white graffiti-style lettering"
  caption: "Logo from the game's official materials (The Funkin' Crew)."
  imageCredit: "The Funkin' Crew"
  imageSource: "https://ninja-muffin24.itch.io/funkin"
  subtitle: "Independent rhythm game"
  Developer: "Funkin’ Crew"
  Public beginnings: "2020 game jam prototype"
  Main system: "Match timed directional notes"
  Distribution: "Web and downloadable development builds"
references:
  - title: "Friday Night Funkin' project README"
    url: "https://github.com/FunkinCrew/Funkin/blob/v0.8.6/README.md"
    date: "2026-08-12"
    publisher: "The Funkin' Crew"
  - title: "v0.8.6"
    url: "https://github.com/FunkinCrew/Funkin/releases/tag/v0.8.6"
    date: "2026-08-12"
    publisher: "The Funkin' Crew"
  - title: "Friday Night Funkin' play state"
    url: "https://github.com/FunkinCrew/Funkin/blob/v0.8.6/source/funkin/play/PlayState.hx"
    date: "2026-08-12"
    publisher: "The Funkin' Crew"
  - title: "Friday Night Funkin’"
    url: "https://ninja-muffin24.itch.io/funkin"
    date: "2020 release"
    publisher: "Funkin’ Crew via itch.io"
---

***Friday Night Funkin'*** is an independent rhythm game developed by the Funkin' Crew. It began as a 2020 game-jam project and reached a wider audience as a browser game. Its characters perform musical duels in which players match incoming directional notes to a soundtrack.

## Notes and timing

A song is paired with a chart of timed notes. Prompts are displayed in directional lanes, matching controls the player presses as a note reaches the target position. The chart sets the sequence and timing of the notes the player must hit. The game can use the accuracy of a hit, whether a note was missed, and the performance over a series of notes to track score and progress.[1][3][4]

## Songs and episodes

The game's story mode groups musical confrontations into weeks, while free play gives more direct access to available songs. The view alternates between character performance and the display of notes. Changes in appearance or opponent alter the presentation, while the chart controls the practical timing challenge. The song and difficulty identify which chart a score came from.[1][2][3][4]

## Public development

The project was distributed publicly as development continued. Its accessible version and available game code made it a starting point for community-created charts and mods. Some mods use the original game logic and add songs or art, while others adapt the code to introduce additional behavior. The official release notes document changes to underlying features as well as content. Versions can consequently differ in editing tools and support for community work.[1][2][3]

In the project's source, the play state handles the relationship between a chart and events during a song. This separates the implementation of a hit or a miss from the representation of any particular performance. Modding can therefore touch the chart, the music or the way the underlying game interprets input. Those levels of change account for the variety of work grouped under the community's use of “mod.”[1][2][3]
