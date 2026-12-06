---
title: "Zero-K"
slug: "zero-k"
summary: "A real-time strategy game emphasizing simulated projectiles, automated unit behavior, and armies with specialized roles."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Cult Classic"
tags:
  - "Indie Games"
  - "Real-Time Strategy"
  - "Robots"
  - "Open Source"
lastUpdated: "2026-12-06"
featured: false
infobox:
  # Image source: https://github.com/ZeroK-RTS/Zero-K/blob/f23270bc1b67d457799f19fef723fd623e65eb59/LuaUI/Images/ZK_logo_256.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/zero-k-infobox.webp"
  imageAlt: "A pale crescent on a dark square"
  caption: "Zero-K game graphic (Zero-K project)."
  Genre: "Real-time strategy"
  Engine: "Spring and Recoil"
references:
  - title: "Zero-K project README"
    url: "https://github.com/ZeroK-RTS/Zero-K/blob/f23270bc1b67d457799f19fef723fd623e65eb59/README.md"
    date: "2026-12-05"
    publisher: "Zero-K project"
  - title: "Zero-K game module manifest"
    url: "https://github.com/ZeroK-RTS/Zero-K/blob/f23270bc1b67d457799f19fef723fd623e65eb59/modinfo.lua"
    date: "2026-12-05"
    publisher: "Zero-K project"
  - title: "Zero-K targeting rules"
    url: "https://github.com/ZeroK-RTS/Zero-K/blob/f23270bc1b67d457799f19fef723fd623e65eb59/LuaRules/Gadgets/unit_target_priority.lua"
    date: "2026-12-05"
    publisher: "Zero-K project"
---

***Zero-K*** is an open-source real-time strategy game that runs on the Spring and Recoil engine family. It uses simulated projectiles and automates some unit behaviors, including target selection.

## Combat

Units differ in their weapons and the targets they can engage. A rules module adjusts target priorities for certain weapons, so a unit's selection can depend on more than which enemy is closest. The project's overview identifies physical projectiles as a feature of the game's combat.[1][3]

## Development

The game is maintained as a module with its own metadata and rules. The module repository is separate from its lobby and infrastructure. Players obtain a lobby to start the game, while developers can load the game module into the engine directly.[1][2]

## Combat and terrain

The game treats many projectiles as objects moving through the simulation. Terrain and positions can influence whether a shot reaches a target. Units also use different targeting rules according to their abilities. A detachment can therefore behave differently depending on the terrain and opponents, even when the player has issued the same general order. Unit automation lets some of those immediate choices be made inside the game’s rules.[1][3]

## Engine and game

The module supplies the content and rules for Zero-K. The lobby takes care of setting up a match or connecting participants, and the engine runs the simulation with that module. Development on the module can alter unit targeting or balance without requiring the same change in the lobby. The project maintains separate code for those roles so they can be worked on independently.[1][2][3]
