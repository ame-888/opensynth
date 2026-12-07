---
title: "DDraceNetwork"
slug: "ddracenetwork"
summary: "A racing game derived from the Teeworlds modification DDRace, with timed courses and cooperative team finishes."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Chronicle"
notability: "Cult Classic"
tags:
  - "Multiplayer"
  - "Cooperative Games"
  - "Time Trials"
  - "Open Source"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/ddracenetwork-infobox.webp"
  imageAlt: "Orange DDrace and blue Network lettering beside a group of round orange characters"
  caption: "In-game logo (DDNet project)."
  imageCredit: "DDNet project"
  imageSource: "https://github.com/ddnet/ddnet/blob/18.0/README.md"
  subtitle: "Cooperative racing game"
  Abbreviation: "DDNet"
  Predecessor: "Teeworlds and its DDrace mode"
  Structure: "Community maps and timed server runs"
  Team play: "Cooperative obstacles and shared finishes"
references:
  - title: "DDNet project README"
    url: "https://github.com/ddnet/ddnet/blob/18.0/README.md"
    date: "2024-01-22"
    publisher: "DDNet project"
  - title: "DDNet team start and finish implementation"
    url: "https://github.com/ddnet/ddnet/blob/18.0/src/game/server/teams.cpp"
    date: "2024-01-22"
    publisher: "DDNet project"
  - title: "DDraceNetwork"
    url: "https://ddnet.org/"
    date: "Accessed 2026-12-06"
    publisher: "DDraceNetwork project"
---

***DDraceNetwork***, generally abbreviated **DDNet**, is a cooperative platform racing game that grew from [[Teeworlds]] and its DDrace modification. Players attempt timed maps with physical obstacles, often with the assistance of another player. The project includes the client and server software as well as a network of community servers.

## Movement and cooperation

Characters move through two-dimensional maps using jumping, weapons with effects on movement, and a grappling hook. Some obstacles depend on players moving in relation to one another. For example, a hook can help a character cross an area they could not easily traverse alone. Freeze tiles can temporarily remove a character's ability to move, making the position of a teammate important to completing the section.[1][3]

## Timed maps

A race starts and finishes at designated points. The server tracks participation and time. Team mode allows a group to record a run together, with rules governing the relationship between an individual's progress and the team's finish. The project keeps records by map, so a finish can be compared with other runs of the same course. A difficult map can take repeated attempts as teammates work out the order and timing of a long sequence of moves.[1][2][3]

Public server records also give maps a lasting identity after their release. A player's timed result is associated with a named map and can be compared with later finishes. The rules used to mark the start, accept the team roster and recognize each finish are part of what makes the comparisons meaningful within the network.[2][3]

## Community publishing

DDNet distributes its client separately from the operation of its public servers. Maps are made and tested by members of the community, and the project publishes releases alongside the results and map listings. A map supplies the actual sequence of obstacles, while the client and server provide behavior shared across maps. That division helps a long-running multiplayer network offer new courses while preserving established ways of playing them.[1][2][3]
