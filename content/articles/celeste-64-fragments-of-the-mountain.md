---
title: "Celeste 64: Fragments of the Mountain"
slug: "celeste-64-fragments-of-the-mountain"
summary: "A short 3D platform game made by the original Celeste developers for the sixth anniversary of Celeste."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Cult Classic"
tags:
  - "Indie Games"
  - "3D Platformers"
  - "Game Jams"
  - "Collectibles"
lastUpdated: "2026-12-06"
featured: false
infobox:
  # Image source: https://github.com/ExOK/Celeste64/blob/6edfe1ebd2a21a6134d7675a28e357891025407e/Content/Models/Sources/logo1.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/celeste-64-fragments-of-the-mountain-infobox.webp"
  imageAlt: "A blue mountain peak above the Celeste 64 title"
  caption: "Celeste 64 title artwork (Extremely OK Games)."
  Genre: "3D platform game"
  Release: "2024"
  Platforms: "Windows, macOS, and Linux"
references:
  - title: "Celeste 64: Fragments of the Mountain"
    url: "https://github.com/ExOK/Celeste64/blob/v1.1.1/ReadMe.md"
    date: "2024-02-06"
    publisher: "Extremely OK Games"
  - title: "Celeste 64 v1.1.1"
    url: "https://github.com/ExOK/Celeste64/releases/tag/v1.1.1"
    date: "2024-02-06"
    publisher: "Extremely OK Games"
  - title: "Player movement in Celeste 64"
    url: "https://github.com/ExOK/Celeste64/blob/v1.1.1/Source/Actors/Player.cs"
    date: "2024-02-06"
    publisher: "Extremely OK Games"
  - title: "Strawberry collectibles in Celeste 64"
    url: "https://github.com/ExOK/Celeste64/blob/v1.1.1/Source/Actors/Strawberry.cs"
    date: "2024-02-06"
    publisher: "Extremely OK Games"
---

***Celeste 64: Fragments of the Mountain*** is a 2024 three-dimensional platform game made by the developers of *Celeste* for that game's sixth anniversary.

## Gameplay

The player navigates three-dimensional terrain using jumps, dashes, and moves that depend on contact with walls. Strawberries serve as collectibles. Some appear as rewards at fixed locations, while others have additional behavior that determines how the player can collect them. The movement and collectible systems adapt ideas from *Celeste* to levels that can be approached in multiple directions.[1][3][4]

## Development

The developers put together the game in less than two weeks and described it as comparable in scope to a game-jam project. They used Foster and SDL for rendering and input, TrenchBroom for level design, and FMOD for audio. The February 2024 release included builds for Windows, macOS, and Linux.[1][2]

## Route finding

The player controls Madeline across platforms and other surfaces that can be approached from different directions. A move that starts safely on one surface has to end at a position that can be reached while a jump or dash remains available. Wall contact can open a different line through a group of platforms. Strawberries provide visible objectives and help give the space structure, including places where a successful route needs more than one kind of movement.[1][3][4]

## Anniversary project

The developers released the game on itch.io for the sixth anniversary of *Celeste*. Its separate source repository records the implementation of movement and collectible behavior as well as versioned builds. The project used a general level editor and several supporting libraries, a production arrangement that let the developers assemble a small 3D game in a short time.[1][2][3][4]
