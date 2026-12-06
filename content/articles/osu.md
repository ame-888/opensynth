---
title: "osu!"
slug: "osu"
summary: "A rhythm game built around timed beatmaps, with an open-source client developed under the name lazer."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Rhythm Games"
  - "Beatmaps"
  - "Online Play"
  - "Open Source"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Rhythm game"
  # Image source: https://github.com/ppy/osu/blob/2026.1117.0-lazer/assets/lazer.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/osu-infobox.webp"
  imageAlt: "White osu! wordmark inside a pink circle"
  caption: "Logo for the lazer client (ppy Pty Ltd)."
  Genre: "Rhythm game"
  Open-source client: "lazer"
  Standard beatmap objects: "Hit circles, sliders, and spinners"
references:
  - title: "osu! lazer project README"
    url: "https://github.com/ppy/osu/blob/2026.1117.0-lazer/README.md"
    date: "2026-11-17"
    publisher: "ppy Pty Ltd"
  - title: "osu! standard ruleset source"
    url: "https://github.com/ppy/osu/blob/2026.1117.0-lazer/osu.Game.Rulesets.Osu/OsuRuleset.cs"
    date: "2026-11-17"
    publisher: "ppy Pty Ltd"
  - title: "2026.1117.0-lazer"
    url: "https://github.com/ppy/osu/releases/tag/2026.1117.0-lazer"
    date: "2026-11-17"
    publisher: "ppy Pty Ltd"
---

***osu!*** is a rhythm game in which beatmaps determine when and where players must respond to cues. Its standard ruleset uses circles, sliders, and spinners. The project's open-source client is called *lazer*.

## Beatmaps

In the standard ruleset, hit circles are timed targets, sliders have separate scoring events along their length, and spinners record turns. The ruleset expresses some difficulty settings through the objects themselves. Circle size changes the radius of a hit target, for example, while a spinner has a rotation requirement. The editor provides separate tools for placing each type of object.[2]

## The lazer client

The developers distribute lazer as a successor to the stable client and have supported running the two alongside one another during development. The lazer release notes document updates beyond beatmap play. The November 17, 2026 build, for example, included changes to matchmaking and ranked play data, as well as the handling of hitsound volume settings.[1][3]

## Timing and difficulty

A beatmap gives each object a position and expected time. A circle may ask for a hit at a single instant, while a slider asks the player to follow an extended path. Movement between objects can affect difficulty even when there is enough time to hit each note by itself. Spinners add an input that depends on sustained rotation, so the standard ruleset combines different movement demands in the same song.[2]

## Making beatmaps

The editor lets a creator work on the timing and placement of objects. Technical settings such as circle size or slider parameters affect the demands of a pattern without changing the recording underneath it. Ranked play and community features use representations of the same maps as ordinary play. Changes in the client can therefore concern authors, people comparing results or players making a local attempt.[1][2][3]
