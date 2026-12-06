---
title: "Unity (game engine)"
slug: "unity-game-engine"
summary: "Unity is a game engine and editor made by Unity Technologies. Developers use it to build games and other interactive applications with 2D or 3D scenes and behavior written in C#."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Primer"
notability: "Landmark"
tags:
  - "Game Engines"
  - "Game Development"
  - "3D Graphics"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Game engine"
  Developer: "Unity Technologies"
  Scripting language: "C#"
references:
  - title: "Unity C# reference source"
    url: "https://github.com/Unity-Technologies/UnityCsReference/blob/8e8c216c04ca7eea8b7433e800926be39317fd4d/README.md"
    date: "2026-12-01"
    publisher: "Unity Technologies"
  - title: "GameObject scripting reference implementation"
    url: "https://github.com/Unity-Technologies/UnityCsReference/blob/8e8c216c04ca7eea8b7433e800926be39317fd4d/Runtime/Export/Scripting/GameObject.bindings.cs"
    date: "2026-12-01"
    publisher: "Unity Technologies"
---

**Unity** is a game engine and editor made by Unity Technologies. Developers use it to build games and other interactive applications with 2D or 3D scenes and behavior written in C#.

## Scene objects

Unity represents objects in a scene through a class called GameObject. An object can hold several components, which define properties and behavior. A transform gives the object a position in the scene and supports relationships between objects.[1][2]

## Editor and runtime

The editor is used to assemble and configure projects. The runtime executes scene and gameplay logic after a project starts. Unity publishes C# reference source covering parts of both environments for developers investigating the behavior of its APIs.[1]

## Objects and components

An object in a Unity scene has a transform that locates it relative to its parent and can carry other components for behavior or presentation. A camera, renderer, collider or script can be attached to objects according to their roles. Several objects may therefore share a type of behavior while carrying different property values. A hierarchy of transforms determines how moving a parent affects its children.[1][2]

## Editing and play

The editor presents scenes and assets separately. Scenes describe a collection of objects and their relationships, while assets can be reused by multiple scenes. Play mode runs the project from the editor so that developers can observe behavior during iteration. The built application executes the runtime part of the project without needing the editor interface. The C# reference repository includes code for both parts.[1]

## Script interface

A script can request components attached to an object and signal changes in state such as whether an object is active. The script interface allows the same pattern to be used for different game entities without building all their behavior into a single object type. The published source for Unity’s C# layer illustrates how these calls connect to underlying engine functions.[1][2]
