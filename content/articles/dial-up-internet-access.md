---
title: "Dial-up Internet access"
slug: "dial-up-internet-access"
summary: "Dial-up Internet access is a way of connecting to the Internet by making a telephone call with a modem. The modem at the user's end calls equipment run by a service provider and exchanges digital information over the telephone circuit."
category: "Technology & Computing"
subcategory: "Internet & Web"
quality: "Chronicle"
notability: "Landmark"
tags:
  - "Internet History"
  - "Telecommunications"
  - "Modems"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/dial-up-internet-access-illustration.webp"
  imageAlt: "Three external communications devices with indicator lights, including a 56k analog modem and ISDN terminal adapters"
  caption: "An analog 56k modem shown alongside two period ISDN devices."
  imageCredit: "Johann H. Addicks, adapted by Pittigrilli · GFDL 1.2"
  imageSource: "https://commons.wikimedia.org/wiki/File:One_analog_56k_modem_and_an_ISDN_modem_from_ELSA,_one_ISDN_modem_TKR_FastLink.jpg"
  subtitle: "Historical Internet access method"
  Link: "Telephone voice circuit"
  Subscriber device: "Modem"
  Common protocol: "Point-to-Point Protocol (PPP)"
  Typical late standard: "ITU-T V.90, up to 56 kbit/s downstream"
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
  - title: "V.90: A digital modem and analogue modem pair"
    url: "https://www.itu.int/rec/T-REC-V.90-199809-I/en"
    date: "1998-09"
    publisher: "International Telecommunication Union"
---

**Dial-up Internet access** connects a computer to an Internet service provider through a telephone call. A modem converts information into signals the telephone circuit can carry. In a common arrangement, software then uses the Point-to-Point Protocol to carry Internet traffic across that temporary link.

## Making the connection

The subscriber's modem dialed a number operated by the service provider. The modems negotiated how to communicate over the available line, producing the tones that became associated with signing on. Once the link was established, Point-to-Point Protocol software could negotiate connection parameters and carry network packets. The protocol dealt with the point-to-point link. The physical conversion between data and a telephone signal was the modem's job.[1][2][3]

## Speed and shared lines

The link depended on the condition and design of the telephone circuit. The V.90 standard specified up to 56 kilobits per second from a digitally connected provider toward the subscriber, with a lower maximum in the reverse direction. The quoted maximum described a signaling rate under suitable conditions. Line impairments, protocol overhead, retransmission, and the size of transfers affected how quickly applications worked in practice.[2][3][4]

## The service experience

A dial-up call typically occupied the same household line used for ordinary voice calls. Users could connect for mail, discussion groups, or Web browsing, then disconnect to free the line. [[Delphi (online service)|Delphi]] and similar services had also used calls to a centralized system for their own content. Dial-up Internet subscriptions used the temporary telephone connection to reach many independently operated hosts. The distinction lay in the network reached after the call, even when the first steps and the household equipment looked much the same.[1][2][3]

The link disappeared at the end of the call. A later session could establish a new network connection, and an interrupted call could interrupt a long transfer. Those costs mattered more for tasks that kept sending data than for tasks such as reading a page already retrieved. A dial-up connection therefore influenced the habits of the people using it as well as the speed their modem could negotiate.[2][3][4]
