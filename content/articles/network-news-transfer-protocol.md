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
lastUpdated: "2026-12-06"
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
  - title: "Network News Transfer Protocol (NNTP)"
    url: "https://www.rfc-editor.org/rfc/rfc3977.html"
    date: "2006-10"
    publisher: "RFC Editor"
---

The **Network News Transfer Protocol** (NNTP) is a protocol for transferring, reading and posting articles on [[Usenet]]. It is used both by newsreaders and by servers exchanging articles.

## Reading and posting

A newsreader can connect to a server and request group information, article headers or full text. It can also submit an article for posting, subject to the server's access and group settings.[1][2][3]

## Server exchange

News sites can receive and send articles to other sites independently of connections from individual readers. Server implementations may separate those two tasks to apply different access rules and handle different kinds of traffic.[1][2]

## Messages and groups

A news article contains headers and a body. Headers identify the article and can associate it with one or more groups. A message identifier is useful across servers, while article numbers within a particular group can be local to a server. A reader can select a group, request a range of article information and fetch an individual article. This supports clients that show a list of subjects without downloading the full text of every message first.[1][2][4]

## Posting and feeds

A client may submit a new article to a server. Server-to-server exchange can use the identity of an article to determine whether the receiving system already has it. That matters because the same article may reach a server through several peers. Whether a server accepts or carries an article also depends on its policies and configuration.[1][2][4]

## Standards

RFC 3977 revised the earlier NNTP specification and describes the roles of both clients and servers. It includes a way for a client to discover server capabilities so that the same connection can use a documented set of commands or recognized extensions. Programs including the W3C’s historic libwww implemented NNTP for access to news from general network clients.[3][4]
