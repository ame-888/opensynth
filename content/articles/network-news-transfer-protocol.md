---
title: "Network News Transfer Protocol"
slug: "network-news-transfer-protocol"
summary: "The Network News Transfer Protocol (NNTP) is a protocol for transferring, reading and posting articles on Usenet. It is used both by newsreaders and by servers exchanging articles."
category: "Technology & Computing"
subcategory: "Internet & Web"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Usenet"
  - "Internet Protocols"
  - "Standards"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Application protocol"
  Abbreviation: "NNTP"
  Purpose: "Transfer and reading of network news"
references:
  - title: "InterNetNews documentation and server overview"
    url: "https://github.com/InterNetNews/inn/blob/2e44acb0b4432d5478757a299ff69b44bdcb4945/readme.pod"
    date: "2026-12-05"
    publisher: "InterNetNews"
  - title: "nnrpd: NNTP server for newsreaders"
    url: "https://github.com/InterNetNews/inn/blob/2e44acb0b4432d5478757a299ff69b44bdcb4945/doc/pod/nnrpd.pod"
    date: "2026-12-05"
    publisher: "InterNetNews"
  - title: "Libwww News and NNTP API"
    url: "https://github.com/w3c/libwww/blob/0690e8c8ff9c95f06a332facb044356194b85897/Library/src/WWWNews.html"
    date: "2026-04-07"
    publisher: "World Wide Web Consortium"
---

The **Network News Transfer Protocol** (NNTP) is a protocol for transferring, reading and posting articles on [[Usenet]]. It is used both by newsreaders and by servers exchanging articles.

## Reading and posting

A newsreader can connect to a server and request group information, article headers or full text. It can also submit an article for posting, subject to the server's access and group settings.[1][2][3]

## Server exchange

News sites can receive and send articles to other sites independently of connections from individual readers. Server implementations may separate those two tasks to apply different access rules and handle different kinds of traffic.[1][2]
