---
title: "Usenet"
slug: "usenet"
summary: "A worldwide decentralized computer discussion network established in 1979–1980 that organized messages into hierarchical text newsgroups replicated across independent servers."
category: "History & Society"
subcategory: "Internet History"
quality: "Chronicle"
notability: "Touchstone"
tags:
  - "Usenet"
  - "Internet History"
  - "Networking"
  - "Online Communities"
  - "Protocols"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Distributed discussion system"
  image: "/images/articles/usenet.svg"
  imageAlt: "Diagram of Usenet servers exchanging newsgroup feeds with colored dots representing shared groups and client computers connecting to servers"
  caption: "Schematic of decentralized Usenet news servers exchanging group feeds and serving client newsreaders (Benjamin D. Esham / Wikimedia Commons, public domain)."
  Created: "1979–1980"
  Creators:
    - "Tom Truscott"
    - "Jim Ellis"
    - "Steve Bellovin"
  Origin: "Duke University and UNC–Chapel Hill"
  Core Protocols:
    - "UUCP (historical)"
    - "[[Network News Transfer Protocol|NNTP]]"
  Key Milestones:
    - "Great Renaming (1986–1987)"
    - "[[Eternal September]] (1993)"
references:
  - title: "A Piece of Internet History"
    url: "https://today.duke.edu/2010/05/usenet.html"
    date: "2010-05-17"
    publisher: "Duke University (Duke Today)"
  - title: "Netnews Server History"
    url: "https://www.livinginternet.com/u/ui_netnews.htm"
    date: "2000-01-07"
    publisher: "Living Internet"
  - title: "RFC 977: Network News Transfer Protocol"
    url: "https://www.rfc-editor.org/info/rfc977/"
    date: "1986-02-01"
    publisher: "Internet Engineering Task Force (B. Kantor & P. Lapsley)"
  - title: "RFC 1036: Standard for interchange of USENET messages"
    url: "https://www.rfc-editor.org/info/rfc1036/"
    date: "1987-12-01"
    publisher: "Internet Engineering Task Force (M. Horton & R. Adams)"
  - title: "RFC 3977: Network News Transfer Protocol (NNTP)"
    url: "https://www.rfc-editor.org/info/rfc3977/"
    date: "2006-10-01"
    publisher: "Internet Engineering Task Force (C. Feather)"
  - title: "Modern Usenet Newsgroup Hierarchies History"
    url: "https://www.livinginternet.com/u/ui_modern.htm"
    date: "2000-01-07"
    publisher: "Living Internet"
  - title: "[alt.hypertext] WorldWideWeb: Summary"
    url: "https://groups.google.com/g/comp.archives/c/CfsHlSNYPUI/m/DTs60INnuzcJ"
    date: "1991-08-06"
    publisher: "alt.hypertext (Tim Berners-Lee, archived on Google Groups)"
  - title: "Re: What would you like to see most in minix?"
    url: "https://groups.google.com/g/comp.os.minix/c/dlNtH7RRrGA/m/SwRavCzVE7gJ"
    date: "1991-08-25"
    publisher: "comp.os.minix (Linus Torvalds, archived on Google Groups)"
---

**Usenet** (short for **Users Network**) is a worldwide, decentralized discussion system created in 1979 and publicly released in 1980 that enables users to read and post messages organized into topical categories called newsgroups. Operating without a central server or single governing authority, Usenet propagates articles across a federated mesh of independently administered servers that synchronize feeds with one another.

Predating the commercial Internet by more than a decade, Usenet served as one of the earliest global public squares for computing, science, hobbies, and digital culture. It hosted landmark public announcements for both the [[World Wide Web]] and [[Linux]], shaped early online etiquette and slang, and laid conceptual groundwork for modern internet forums and discussion aggregators.

## Origins

Usenet was conceived in 1979 by Duke University computer science graduate students Tom Truscott and Jim Ellis as a way to exchange local announcements and technical discussions between [[Unix]] computers over telephone modems.[1][2] Working with Steve Bellovin at the nearby University of North Carolina at Chapel Hill, they built an initial prototype using Unix-to-Unix Copy (UUCP) scripts to link hosts at Duke and UNC.[1][2]

After presenting the design at the January 1980 USENIX conference, Truscott and fellow Duke student Steve Daniel released a compiled public-domain implementation known as A News, allowing university departments and research laboratories without direct [[ARPANET]] access to join the network.[1][2] Soon afterward, graduate student Mary Ann Horton at the University of California, Berkeley bridged ARPANET mailing lists into Usenet, accelerating adoption across North America and Europe.[2] Higher-volume implementations—B News and later C News—followed during the 1980s to handle rapidly expanding traffic.[2]

## Architecture

Unlike centralized web platforms, Usenet relies on a store-and-forward flooding model in which each news server receives new articles from peer servers, stores a local copy, and forwards them to neighboring peers that have not yet received the message.[3][4] Individual site administrators decide which newsgroups to carry and how long to retain expired postings, resulting in a resilient network with no single point of control.[3][6]

Usenet articles share a plain-text header-and-body structure closely aligned with internet email, formally documented in December 1987 in RFC 1036.[4] As TCP/IP networking supplanted dial-up UUCP links, Brian Kantor and Phil Lapsley specified the [[Network News Transfer Protocol]] (NNTP) in RFC 977 in February 1986.[3] NNTP allowed both efficient server-to-server article exchange and client newsreaders to query and fetch selected messages over the Internet; the specification was later modernized in RFC 3977 in October 2006.[3][5]

## Hierarchies

Early Usenet groups used simple prefixes such as `net.*` and `fa.*`, which became unwieldy as hundreds of new topics emerged.[6] Between July 1986 and March 1987, a coalition of major site administrators informally known as the Backbone Cabal carried out the Great Renaming, reorganizing groups into structured top-level hierarchies.[6]

The reorganization established seven core categories—`comp.*` (computing), `misc.*`, `news.*`, `rec.*` (recreation), `sci.*` (science), `soc.*` (social issues), and `talk.*` (debate)—later joined by `humanities.*` to form the "Big Eight," where new groups required formal community proposals and votes.[6] In response to disagreements over controversial topics and administrative gatekeeping, developers also launched the `alt.*` hierarchy, where groups could be created without centralized approval, fueling a proliferation that eventually exceeded 120,000 newsgroups worldwide.[1][6]

## Cultural impact

Throughout the 1980s and early 1990s, Usenet acted as a vital collaborative hub for academic researchers and software developers.[1][2] On August 6, 1991, Tim Berners-Lee posted a summary of the World Wide Web project to `alt.hypertext`, inviting public collaboration from outside CERN.[7] Less than three weeks later, on August 25, 1991, Finnish student Linus Torvalds posted to `comp.os.minix` announcing his hobby operating-system kernel—the project that grew into Linux.[8]

Usenet communities also pioneered enduring conventions of online discourse, including Frequently Asked Questions (FAQ) lists, signature blocks, quoting etiquette, and terms such as "troll" and "spam."[1] In September 1993, [[America Online]] opened a direct Usenet gateway for its consumer dial-up subscribers, ending the traditional autumn cycle of onboarding university newcomers and prompting the coinage of [[Eternal September]] to describe the permanent cultural transition that followed.[2]

## Modern status

Beginning in the mid-1990s, mainstream text discussion migrated away from NNTP newsreaders toward graphical web forums, mailing lists, and later social media platforms.[1][2] Usenet simultaneously evolved into a major medium for exchanging encoded binary files, prompting many universities and consumer internet service providers to retire their local news servers—Duke University itself shut down its historic server in May 2010.[1]

Public web access to historical Usenet postings was preserved after Google acquired the Deja News archive in 2001 and integrated it into Google Groups.[2] Although Google Groups ended support for new Usenet posting and peer feeds in February 2024 while retaining read-only historical archives, specialized commercial NNTP providers and independent peering networks continue to operate Usenet infrastructure decades after its founding.[1][2]
