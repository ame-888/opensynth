---
title: "Blender (software)"
slug: "blender-software"
summary: "Blender is a free and open-source application for creating 3D graphics and animation. It provides tools for modeling, rigging, simulation, rendering, compositing and related production work."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Chronicle"
notability: "Landmark"
tags:
  - "Software"
  - "3D Graphics"
  - "Animation"
  - "Open Source"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/blender-software-illustration.webp"
  imageAlt: "Blender wordmark with its orange and blue emblem"
  caption: "The Blender project uses this wordmark for its 3D creation suite."
  imageCredit: "Blender Foundation · Wikimedia Commons"
  imageSource: "https://commons.wikimedia.org/wiki/File:Blender_Logo.svg"
  subtitle: "Free and open-source 3D software"
  Maintainer: "Blender project and Blender Foundation"
  Open-source release: "2002"
  Native project format: ".blend"
  Uses: "Modeling, animation, rendering and compositing"
references:
  - title: "Blender source repository and feature overview"
    url: "https://github.com/blender/blender/blob/2c94f41737bf3ff16f6394531acf0f08b454b936/README.md"
    date: "2026-12-05"
    publisher: "Blender Foundation"
  - title: "Blender file format documentation"
    url: "https://github.com/blender/blender/blob/2c94f41737bf3ff16f6394531acf0f08b454b936/doc/blender_file_format/README"
    date: "2026-12-05"
    publisher: "Blender Foundation"
  - title: "Made With Creative Commons — Blender"
    url: "https://creativecommons.org/wp-content/uploads/2017/04/made-with-cc.pdf#page=71"
    date: "2017"
    publisher: "Ctrl+Alt+Delete Books"
---

**Blender** is a free and open-source suite for creating three-dimensional graphics and animation. A project can bring together models, materials, lights, cameras, animation and compositing. It is used to make still images, animated films and assets for other applications.

## Open-source release

Ton Roosendaal began developing Blender as a tool at a Dutch animation studio. It was later developed commercially. After the company behind it could no longer continue, a campaign raised money to release the source code under the GNU General Public License in 2002. The Blender Foundation helped give development a continuing institutional base. Open movie projects such as *Big Buck Bunny* brought developers and artists together so the tools could improve during production.[1][3]

## Working with a scene

Models can be edited as geometry, given materials, placed in a scene and animated. An animation can use keyframes for object properties, with interpolation controlling the movement between them. A rig can deform a character by means of bones and constraints. Cameras define the view and renderers compute an image from the scene. These features are connected in one working document, allowing changes to the model or lighting to be reflected in the next render.[1][2]

A short film can divide the work into separately maintained models, scenes and rendered shots. Reusing a model can keep its proportions consistent while individual scenes have their own cameras and lighting. A finalized render can then be composited with other images. This workflow explains why scene editing, rendering and compositing can all be relevant to the same Blender project.[1][2][3]

## Project files

Blender's native .blend format can store scenes and collections of data blocks. More than one object can refer to the same mesh or material. A project can also link data from another file. This is useful when several scenes or artists need to share an asset, but linked material and externally referenced images also have to be accounted for when moving a project. Exporting generally preserves the elements understood by the target format, while the original project retains settings and editing relationships specific to Blender.[1][2]
