---
title: "Flare"
slug: "flare"
summary: "A fantasy action role-playing game built on the FLARE engine, with a campaign distributed as a set of compatible modules."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Deep Cut"
tags:
  - "Action Role-Playing Games"
  - "Fantasy"
  - "Open Source"
  - "Modding"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Fantasy action role-playing game"
  # Image source: https://github.com/flareteam/flare-game/blob/v1.15/distribution/screenshot1.jpg
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/flare-infobox.webp"
  imageAlt: "An isometric outdoor scene with trees, a stepped structure, and the player's status bar"
  caption: "A gameplay scene from the project's distribution materials (Flare project)."
  Genre: "Fantasy action role-playing game"
  Engine: "FLARE"
  Campaign: "Empyrean Campaign"
references:
  - title: "Flare game repository"
    url: "https://github.com/flareteam/flare-game/tree/v1.15"
    date: "2026-05-08"
    publisher: "Flare project"
  - title: "Empyrean campaign settings"
    url: "https://github.com/flareteam/flare-game/blob/v1.15/mods/empyrean_campaign/settings.txt"
    date: "2026-05-08"
    publisher: "Flare project"
  - title: "Flare 1.15"
    url: "https://github.com/flareteam/flare-game/releases/tag/v1.15"
    date: "2026-05-08"
    publisher: "Flare project"
---

***Flare*** is a fantasy action role-playing game built on the FLARE engine. The game includes the Empyrean Campaign, which uses the shared FantasyCore content pack.

## Campaign modules

Flare's repository separates the game from the engine that runs it. The Empyrean Campaign is one of several modules supplied with the game. Its settings identify a required version of the FantasyCore package and a minimum engine version. The modular layout allows the campaign to keep its own content and settings while using assets from the shared package.[1][2]

## Items and events

The developers publish changes to both the game and the engine. The 1.15 release notes introduced randomized item properties and controls for how many items a loot event can produce. The same update extended map events with conditions tied to particular tiles and options for specifying the level or attributes of spawned creatures.[3]

## Campaign structure

A campaign can organize its maps, items and encounters in its own data. It uses the engine’s shared tools for character movement, combat and events without having to reuse every story or setting from another campaign. The Empyrean Campaign depends on FantasyCore for base content, and its settings define how that dependency fits with the engine version that loads it.[1][2]

## Character and map systems

Changes to loot influence decisions about which equipment to keep and what to replace. A map event can depend on where the character is and can trigger a new encounter or provide items. Making those conditions configurable gives authors control over how a situation develops after the character enters an area. Changes published for version 1.15 illustrate how engine updates can increase the options available to campaign designers.[2][3]
