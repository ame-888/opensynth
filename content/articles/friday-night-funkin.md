---
title: "Friday Night Funkin'"
slug: "friday-night-funkin"
summary: "A rhythm game created for Ludum Dare 47 using HaxeFlixel, with a browser demo and tools for editing charts."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Cult Classic"
tags:
  - "Rhythm Games"
  - "Game Jams"
  - "Browser Games"
  - "Modding"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Rhythm game"
  # Image source: https://github.com/FunkinCrew/Funkin/blob/v0.8.6/docs/readme_images/FNF_logo.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/friday-night-funkin-infobox.webp"
  imageAlt: "Friday Night Funkin' title in pink and white graffiti-style lettering"
  caption: "Logo from the game's official materials (The Funkin' Crew)."
  Genre: "Rhythm game"
  Origin: "Ludum Dare 47"
  Framework: "HaxeFlixel"
  Platforms: "Browser, Windows, macOS, and Linux"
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
---

***Friday Night Funkin'*** is a rhythm game created using HaxeFlixel for Ludum Dare 47. The game presents songs as duels with separate sequences of notes for the player and the opponent.

## Game jam origins

The developers identify Ludum Dare 47 as the event for which they built the game and credit the Newgrounds community as an influence on the project. They link to a playable demo on Newgrounds and downloadable demo builds for Windows, macOS, and [[Linux]]. Their documentation credits both programmers and contributors responsible for the game's art and music.[1]

## Rhythm duels

During a song, the game reads a chart and assigns its notes to the opponent or the player. The player responds to the notes in time with the music. Missing notes affects the score and health, while sustaining a held note can earn additional points as it is played.[3]

## Chart editing

Song charts and their metadata can be edited inside the game. The 0.8.6 notes describe changes to the Chart Editor, including the addition of album and sticker-pack metadata fields and more predictable ordering when the editor exports chart data. The same release addressed the naming of exported vocal tracks. The developers maintain separate documentation for people who want to create modifications.[1][2]

## Scoring a chart

A song’s chart determines the lane and time assigned to individual notes and which side of the duel responds to them. The game judges a player’s input by how closely it matches the expected time. A sustained note also asks the player to hold an input beyond its initial press. Missing notes can end the song early when the character’s health runs out, so the meter reflects continuity through the pattern as well as success on isolated notes.[3]

## Modding

A custom song requires a chart in addition to recordings and relevant artwork. The chart editor gives a creator a way to adjust note positions and determine which performer receives a phrase. The open project code and the separate guidance for modifications allow users to work on new material independently of the main project’s releases.[1][2]
