---
title: "Blender (software)"
slug: "blender-software"
summary: "Blender is a free and open-source application for creating 3D graphics and animation. It provides tools for modeling, rigging, simulation, rendering, compositing and related production work."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Primer"
notability: "Landmark"
tags:
  - "Software"
  - "3D Graphics"
  - "Animation"
  - "Open Source"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "3D creation software"
  License: "GNU General Public License"
  Project: "Blender"
references:
  - title: "Blender source repository and feature overview"
    url: "https://github.com/blender/blender/blob/2c94f41737bf3ff16f6394531acf0f08b454b936/README.md"
    date: "2026-12-05"
    publisher: "Blender Foundation"
  - title: "Blender file format documentation"
    url: "https://github.com/blender/blender/blob/2c94f41737bf3ff16f6394531acf0f08b454b936/doc/blender_file_format/README"
    date: "2026-12-05"
    publisher: "Blender Foundation"
---

**Blender** is a free and open-source application for creating 3D graphics and animation. It provides tools for modeling, rigging, simulation, rendering, compositing and related production work.

## Features

Users can build meshes, assign materials and set up cameras and lighting in a scene. Animation and simulation tools can add motion, while renderers calculate images from the scene. Blender supports workflows that combine these tasks within one project.[1]

## Project files

Blender stores project information in files with the .blend extension. These files can contain scene data and individual objects. The project's documented file format includes information about the structures used to read the file.[2]

## Scene model

A Blender scene contains objects with positions, orientations and scales. An object can refer to geometry together with materials and other underlying data. Several objects can reuse the same data, an arrangement useful when a scene has recurring elements. Editing the shared data can then affect several visible objects while leaving their positions independent.[1][2]

## Animation workflow

An artist can set keyframes to record property values at particular times. Other values can be interpolated between them. Animating a character often involves a separate rig that deforms its surface while the actions are edited over time. A scene can combine animated objects, lights and a camera before its frames are rendered or passed to compositing for further work.[1]

## Data blocks

Blender’s file documentation describes how saved projects store interconnected data blocks. A project can hold assets and scene settings in one file and can also refer to data stored elsewhere. The distinction allows repeated assets to be managed together and helps keep editable source material separate from rendered output such as still frames or a video.[1][2]
