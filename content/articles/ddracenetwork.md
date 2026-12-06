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
lastUpdated: "2026-12-06"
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

The server tracks separate states for starting and finishing a course. Its team code records which members have crossed the start and finish, then uses that information to determine when the team has completed a run. Players can also record an individual finish under the rules for individual play. The server derives the elapsed time from the start time and the number of simulation updates per second.[2]

## Distribution

The project describes DDNet as its own version of DDRace. It maintains game and server code in its public repository and distributes playable builds through its website and Steam.[1]

## Cooperative obstacles

DDRace maps build courses around the interactions inherited from *Teeworlds*, including precise jumping and hooking. The actions of one teammate can affect another’s position, so a group can solve a sequence by moving in coordination. The route is timed as a race, while some parts of a map reward cooperation that would make little sense in a race of entirely independent runners.[1][2]

## Recording finishes

The server needs to work out who participated in a run and whether every required member completed it. The start and finish markers operate within a continuous multiplayer match, so they maintain information about a team’s run alongside the states of individual players. Separating those states lets a server apply different rules to a run credited to an individual and a completion recorded for a group.[2]

## Maps and releases

The project organizes its playable distribution around client and server software and the courses hosted on servers. The open development repository supplies the shared code, while new or revised maps can change what skills a server’s races test. Different courses can therefore offer different experiences with the same movement and team mechanics.[1]
