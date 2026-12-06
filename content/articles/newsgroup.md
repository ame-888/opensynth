---
title: "Newsgroup"
slug: "newsgroup"
summary: "A newsgroup is a named channel for discussion or distribution of messages on Usenet. Its messages, called articles, can be carried by multiple news servers."
category: "Technology & Computing"
subcategory: "Internet & Web"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Usenet"
  - "Internet History"
  - "Online Communities"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Discussion channel"
  Network: "[[Usenet]]"
  Messages: "Articles"
references:
  - title: "active: List of newsgroups carried by the server"
    url: "https://github.com/InterNetNews/inn/blob/2e44acb0b4432d5478757a299ff69b44bdcb4945/doc/pod/active.pod"
    date: "2026-12-05"
    publisher: "InterNetNews"
  - title: "newsfeeds: Configuring Usenet news feeds"
    url: "https://github.com/InterNetNews/inn/blob/2e44acb0b4432d5478757a299ff69b44bdcb4945/doc/pod/newsfeeds.pod"
    date: "2026-12-05"
    publisher: "InterNetNews"
  - title: "Netnews Architecture and Protocols"
    url: "https://www.rfc-editor.org/rfc/rfc5537.html"
    date: "2009-11"
    publisher: "RFC Editor"
---

A **newsgroup** is a named channel for discussion or distribution of messages on [[Usenet]]. Its messages, called articles, can be carried by multiple news servers.

## Organization

A newsgroup has a name that commonly uses period-separated components. A server chooses which groups to carry and records them in a list. An article's headers identify the group or groups to which it was posted, allowing one article to appear in multiple groups.[1]

## Distribution

Servers can exchange articles for selected groups with other servers. Groups may be moderated or unmoderated. In a moderated group, posting requires approval before the message is distributed as an ordinary article.[1][2]

## Names and availability

Newsgroup names are organized into dot-separated hierarchies. The name identifies a discussion area, while each participating server chooses which hierarchies and groups it carries. A reader may therefore find different groups on different servers. The server’s active file can record local group state, including the range of article numbers and whether posting is allowed.[1][2][3]

## Articles and replies

A posted article can name more than one group. Cross-posting makes a single article visible in multiple discussions. Replies can record references to earlier articles, allowing reader software to reconstruct threads even when the messages arrive out of order.[3]

## Moderation and retention

In moderated groups, a submission may be sent to a moderator before it enters normal distribution. In unmoderated groups, a server can accept articles according to its own policy. Feeds use groups and other matching rules to control which items are relayed to a remote system. Local retention policies can mean that two servers carry a group under the same name but retain different sets of older articles.[1][2][3]
