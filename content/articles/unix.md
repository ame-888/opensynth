---
title: "Unix"
slug: "unix"
summary: "Unix is a family of operating systems descended from work at Bell Labs around 1970. Its design made use of small tools, a file system and a command interpreter, ideas that influenced later operating systems."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Chronicle"
notability: "Cornerstone"
tags:
  - "Operating Systems"
  - "Computer History"
  - "Software"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/unix-illustration.webp"
  imageAlt: "A DEC PDP-11/40 computer cabinet on display at a museum"
  caption: "Early Unix development moved from the PDP-7 to the PDP-11 family. This PDP-11/40 is on display at the Vienna Technical Museum."
  imageCredit: "Stefan Kögl · CC BY-SA 3.0"
  imageSource: "https://commons.wikimedia.org/wiki/File:Pdp-11-40.jpg"
  subtitle: "Family of operating systems"
  Origins: "Bell Laboratories, 1969"
  Early developers: "Ken Thompson and Dennis Ritchie"
  Early implementation language: "Assembly, later C"
  Influential interfaces: "Hierarchical files, pipes and command shells"
references:
  - title: "Unix History Repository"
    url: "https://github.com/dspinellis/unix-history-repo/blob/d0d404ce50489bf40a96165ff2fa7291194301b1/README.md"
    date: "1970-06-30"
    publisher: "Diomidis Spinellis"
  - title: "GNU C Library system interfaces"
    url: "https://github.com/bminor/glibc/blob/04e750e75b73957cf1c791535a3f4319534a52fc/README"
    date: "2026-01-20"
    publisher: "GNU Project"
  - title: "The Evolution of the Unix Time-sharing System"
    url: "https://pdos.csail.mit.edu/6.828/2010/readings/ritchie79evolution.html"
    date: "1979"
    publisher: "Dennis M. Ritchie / Bell Laboratories"
---

**Unix** is a family of operating systems descended from work begun at Bell Laboratories in 1969. It is associated with a hierarchical file system, command interpreters and utilities that can exchange information. Its influence includes both direct descendants and other systems built to offer similar interfaces.

## Bell Laboratories

Ken Thompson, Dennis Ritchie and colleagues began developing the system on small computers available at Bell Laboratories. Early versions used assembly language. Rewriting major parts in C made it easier to move important parts of the system to other machines. Copies and later editions used at universities and research organizations helped spread its programming environment and gave developers a base for local extensions.[1][3]

## Files and tools

Unix presents files through a hierarchical directory tree and offers common operations for reading, writing and passing data between programs. A pipe connects the output of one program to the input of another. That lets a shell combine tools such as a listing program and a sorting program without either one having to incorporate all of the other's functions. Processes and users also have permissions and ownership, so a uniform operation on files does not imply that everyone can access the same files.[2][3]

## The Unix family

Systems developed at Berkeley and by commercial vendors diverged from different editions of the original code. Later compatibility efforts focused in part on observable interfaces, allowing software to move among systems even where the implementation beneath them differed. The GNU C Library illustrates how a Unix-style programming interface can be used in an operating system such as Linux, which was written independently of the Bell Labs kernel. The history of Unix thus involves both code ancestry and continued use of common conventions.[1][2][3]

The Unix archive preserves separate lines of development that would be obscured by a single version number. A utility, library interface or convention can persist even after the code behind it has been replaced. Historical study of Unix therefore looks at source trees and written interfaces together, especially when distinguishing a later implementation from the edition that first contained a feature.[1][2][3]
