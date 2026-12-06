---
title: "Unix"
slug: "unix"
summary: "Unix is a family of operating systems descended from work at Bell Labs around 1970. Its design made use of small tools, a file system and a command interpreter, ideas that influenced later operating systems."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Primer"
notability: "Cornerstone"
tags:
  - "Operating Systems"
  - "Computer History"
  - "Software"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Operating system family"
  Origin: "Bell Labs"
  Early development: "Around 1970"
references:
  - title: "Unix History Repository"
    url: "https://github.com/dspinellis/unix-history-repo/blob/d0d404ce50489bf40a96165ff2fa7291194301b1/README.md"
    date: "1970-06-30"
    publisher: "Diomidis Spinellis"
  - title: "GNU C Library system interfaces"
    url: "https://github.com/bminor/glibc/blob/04e750e75b73957cf1c791535a3f4319534a52fc/README"
    date: "2026-01-20"
    publisher: "GNU Project"
---

**Unix** is a family of operating systems descended from work at Bell Labs around 1970. Its design made use of small tools, a file system and a command interpreter, ideas that influenced later operating systems.

## Origins

The early system was small enough to contain a few dozen commands. Later research versions evolved at Bell Labs, while work at the University of California, Berkeley produced the BSD line. Related systems diverged in their implementations and distribution.[1]

## Influence

Unix conventions continued in descendants and in independently developed systems that offered similar interfaces. For example, [[GNU]] libraries implement standardized interfaces used in Unix-like systems, including systems built around the [[Linux]] kernel.[1][2]

## Early development

Unix originated at Bell Labs. Its early editions changed as developers moved it to additional machines and built out capabilities for general programming and text work. Rewriting substantial parts in C made it possible to move the operating system between computer architectures without rewriting as much of the implementation. The source history preserves distinct Bell Labs editions and development lines that grew out of them.[1]

## Interfaces and utilities

Files, processes and command-line utilities form part of the environment available to Unix programs. A program can receive input and produce output through standard streams, with a shell connecting the output of one command to the input of another. The system interfaces and library calls used by applications provide a different layer from the particular utilities a user invokes through the shell.[1][2]

## Descendants

The Berkeley Software Distribution developed its own additions to Unix and became a foundation for later systems. Other projects adopted Unix conventions while developing their own implementations. The term Unix can therefore be used in a historical discussion of related source trees or in a discussion of interfaces and behavior that survived across separate systems.[1][2]
