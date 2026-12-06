---
title: "DDraceNetwork"
slug: "ddracenetwork"
summary: "A racing game derived from the Teeworlds modification DDRace, with timed courses and cooperative team finishes."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Cult Classic"
tags:
  - "Multiplayer"
  - "Cooperative Games"
  - "Time Trials"
  - "Open Source"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Cooperative racing game"
  # Image source: https://github.com/ddnet/ddnet/blob/18.0/data/gui_logo.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/ddracenetwork-infobox.webp"
  imageAlt: "Orange DDrace and blue Network lettering beside a group of round orange characters"
  caption: "In-game logo (DDNet project)."
  Also known as: "DDNet"
  Based on: "DDRace, a Teeworlds modification"
  Mode: "Individual and cooperative time trials"
references:
  - title: "DDNet project README"
    url: "https://github.com/ddnet/ddnet/blob/18.0/README.md"
    date: "2024-01-22"
    publisher: "DDNet project"
  - title: "DDNet team start and finish implementation"
    url: "https://github.com/ddnet/ddnet/blob/18.0/src/game/server/teams.cpp"
    date: "2024-01-22"
    publisher: "DDNet project"
---

***DDraceNetwork***, also called ***DDNet***, is a racing game based on DDRace, a modification of *[[Teeworlds]]*. Players traverse timed courses, and team play allows a group to finish a course together.

## Team racing

The server tracks separate states for starting and finishing a course. Its team code records which members have crossed the start and finish, then uses that information to determine when the team has completed a run. Players can also record an individual finish under the rules for individual play. The server derives the elapsed time from the start time and the rate of its simulation.[2]

## Distribution

The project describes DDNet as its own version of DDRace. It maintains game and server code in its public repository and distributes playable builds through its website and Steam. The versioned source lets map makers and players consult the rules used by a particular release, including the distinctions between individual and team runs.[1][2]
