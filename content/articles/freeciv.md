---
title: "Freeciv"
slug: "freeciv"
summary: "An open-source empire-building strategy game with configurable rulesets and separate clients and servers."
category: "Culture & Media"
subcategory: "Video Games"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Turn-Based Strategy"
  - "Empire Building"
  - "Open Source"
  - "Modding"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Empire-building strategy game"
  # Image source: https://github.com/freeciv/freeciv-web/blob/c19ce060fadc99663f8aba3652ca94b07174467c/freeciv-web/src/main/webapp/images/freeciv-fp-screenshot.png
  # Low-resolution editorial illustration of the subject. Credit in caption.
  image: "/images/articles/freeciv-infobox.webp"
  imageAlt: "Freeciv-web map with terrain tiles, cities, and the browser game's interface"
  caption: "Freeciv-web, the browser edition of Freeciv (Freeciv-web project)."
  Genre: "Empire-building strategy"
  Rules: "Configurable rulesets"
  Architecture: "Separate client and server"
references:
  - title: "Freeciv project README"
    url: "https://github.com/freeciv/freeciv/blob/R3_1_0/README.md"
    date: "2024-02-18"
    publisher: "Freeciv project"
  - title: "Welcome to Freeciv 3.1"
    url: "https://github.com/freeciv/freeciv/blob/R3_1_0/NEWS"
    date: "2024-02-18"
    publisher: "Freeciv project"
  - title: "The Freeciv-web Project"
    url: "https://github.com/freeciv/freeciv-web/blob/c19ce060fadc99663f8aba3652ca94b07174467c/README.md"
    date: "2025-05-02"
    publisher: "Freeciv-web project"
---

***Freeciv*** is an open-source empire-building strategy game inspired by human history. Its rulesets define the options available for cities and units and can be customized.

## Rulesets

Players found cities, gather resources, and organize a government and military. The same game includes several sets of rules that change how these systems work.[1][3]

Version 3.1 rebalanced the civ2civ3 ruleset and gave authors more options for writing their own. Changes to the supplied rulesets also affected how units interact with their surroundings. In the default rules for huts, for example, an encounter can reveal surrounding terrain. Submarines were assigned a separate layer of visibility.[1][2]

## Clients and servers

Freeciv separates the client interface from the server that runs a game. Version 3.1 added clients based on Qt 6 and GTK 4. This distinction matters for compatibility. Most pre-3.1 saved games can be loaded into 3.1, but multiplayer requires clients and servers from the same release line.[2]

Freeciv-web connects the Freeciv server to a browser client. The web project provides a two-dimensional isometric view and a three-dimensional WebGL view. The server is distributed under the GNU General Public License and the web client under the GNU Affero General Public License.[3]
