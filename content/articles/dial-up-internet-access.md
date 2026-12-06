---
title: "Dial-up Internet access"
slug: "dial-up-internet-access"
summary: "Dial-up Internet access is a way of connecting to the Internet by making a telephone call with a modem. The modem at the user's end calls equipment run by a service provider and exchanges digital information over the telephone circuit."
category: "Technology & Computing"
subcategory: "Internet & Web"
quality: "Primer"
notability: "Landmark"
tags:
  - "Internet History"
  - "Telecommunications"
  - "Modems"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Internet access method"
  Network: "Telephone lines"
  Equipment: "Modem"
  Common data protocol: "PPP"
references:
  - title: "Point-to-Point Protocol implementation overview"
    url: "https://github.com/ppp-project/ppp/blob/4dc474cacfa045d1ee1b10c388d8c864e3ed3b30/README"
    date: "2026-10-30"
    publisher: "PPP Project"
  - title: "pppd manual: Internet connections over telephone modems"
    url: "https://github.com/ppp-project/ppp/blob/4dc474cacfa045d1ee1b10c388d8c864e3ed3b30/pppd/pppd.8"
    date: "2026-10-30"
    publisher: "PPP Project"
  - title: "The Point-to-Point Protocol (PPP)"
    url: "https://www.rfc-editor.org/rfc/rfc1661.html"
    date: "1994-07"
    publisher: "RFC Editor"
---

**Dial-up Internet access** is a way of connecting to the Internet by making a telephone call with a modem. The modem at the user's end calls equipment run by a service provider and exchanges digital information over the telephone circuit.

## Connection

After the modems establish a connection, software can use the Point-to-Point Protocol to negotiate the link and configure network communication. The connection lasts while the telephone circuit remains open. Interrupting the call also interrupts the data link.[1][2]

## Use

Dial-up allowed a computer to connect over an ordinary telephone line. A single line used for an Internet session was generally unavailable for another telephone call during that session. Services such as [[America Online]] provided access through networks of dial-in numbers.[1][2]

## Establishing a link

A telephone modem places a call over the voice network. The two modems negotiate a signaling mode suitable for the conditions of the line. Software then exchanges link-control messages with the other endpoint. With PPP, the Link Control Protocol establishes how the connection will operate before network-layer protocols are configured. The connection can also require authentication, and the remote endpoint can supply addressing information for the duration of the call.[1][2][3]

## Service constraints

A dial-up session uses the telephone connection while it is active. On a household line shared with voice service, this can preclude ordinary calls for the length of the session. Transmission depends on the modems and line quality, and a broken connection can require dialing and negotiating again. These constraints made the distinction between being connected and disconnected especially noticeable in everyday use.[2][3]

## Link scope

PPP defines a way to carry packets across a point-to-point link. The modem supplies one type of link over which it can operate. Separating these roles lets the network software bring up an IP connection over a call even though the telephone network treats the underlying path as a voice circuit.[1][3]
