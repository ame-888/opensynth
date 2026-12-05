---
title: "World Wide Web"
slug: "world-wide-web"
summary: "Global hypertext information system invented by Tim Berners-Lee at CERN in 1989 that links documents and applications across the Internet using URLs, HTTP, and HTML."
category: "Technology & Computing"
subcategory: "Internet & Web"
quality: "Opus"
notability: "Cornerstone"
tags:
  - "Web Standards"
  - "Hypertext"
  - "CERN"
  - "Internet History"
  - "Networking"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Global hypertext information system"
  image: "/images/articles/world-wide-web.jpg"
  imageAlt: "Photograph of the black NeXTcube workstation and monitor used by Tim Berners-Lee as the first World Wide Web server at CERN"
  caption: "The NeXTcube workstation used by Tim Berners-Lee at CERN to host the first World Wide Web server, photographed on display at CERN's Microcosm museum (Wikimedia Commons)."
  Inventor: "[[Tim Berners-Lee]]"
  Origin: "[[CERN]], Geneva, Switzerland"
  Proposed: "March 1989"
  Public Domain Release: "April 30, 1993"
  Core Technologies:
    - "URI / URL"
    - "HTTP"
    - "HTML"
  Standards Body: "World Wide Web Consortium (W3C)"
references:
  - title: "A short history of the Web"
    url: "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/"
    date: "2024"
    publisher: "CERN"
  - title: "Licensing the Web"
    url: "https://home.cern/science/computing/the-birth-of-the-web/licensing-web/"
    date: "2023"
    publisher: "CERN"
  - title: "30 years of a free and open Web"
    url: "https://home.cern/30-years-free-and-open-web/"
    date: "2023-04-30"
    publisher: "CERN"
  - title: "World Wide Web at 35"
    url: "https://home.cern/world-wide-web-35/"
    date: "2024-03-27"
    publisher: "CERN"
  - title: "The World Wide Web project"
    url: "http://info.cern.ch/hypertext/WWW/TheProject.html"
    date: "1992"
    publisher: "CERN"
  - title: "RFC 1945: Hypertext Transfer Protocol -- HTTP/1.0"
    url: "https://datatracker.ietf.org/doc/html/rfc1945"
    date: "1996-05"
    publisher: "Internet Engineering Task Force"
  - title: "RFC 9110: HTTP Semantics"
    url: "https://datatracker.ietf.org/doc/html/rfc9110"
    date: "2022-06"
    publisher: "Internet Engineering Task Force"
  - title: "RFC 3986: Uniform Resource Identifier (URI): Generic Syntax"
    url: "https://datatracker.ietf.org/doc/html/rfc3986"
    date: "2005-01"
    publisher: "Internet Engineering Task Force"
---

The **World Wide Web** (commonly abbreviated as **WWW** or simply **the Web**) is a global information system operating over the Internet in which documents, multimedia resources, and interactive applications are identified by Uniform Resource Locators (URLs) and connected through hypertext links. Invented in 1989 by British computer scientist [[Tim Berners-Lee]] while working at [[CERN]], the European particle physics laboratory near Geneva, the Web merged existing computer networking with hypertext to create a universal publishing and retrieval space.

Although frequently conflated with the Internet in everyday speech, the World Wide Web is an application layer built atop the Internet's underlying packet-switched protocols. Following CERN's decision to place the core Web software into the public domain in April 1993 and the rapid spread of graphical web browsers later that year, the Web grew from a scientific documentation tool into the primary public interface for global communication, commerce, publishing, and software delivery.

## Origins

During the 1980s, CERN hosted thousands of visiting physicists from universities and national laboratories across the world who relied on incompatible computer systems, incompatible file formats, and separate documentation databases.[1] Returning to CERN in 1984 to work on distributed networking after earlier consulting work there in 1980, Berners-Lee observed that institutional knowledge was frequently lost as visiting researchers departed and that locating technical documentation often required asking colleagues directly rather than querying remote systems.[1]

In March 1989, Berners-Lee circulated an internal memorandum titled *Information Management: A Proposal*, outlining a decentralized hypertext system that would link information across networked computers without requiring centralized directories.[1][4] His supervisor, Mike Sendall, encouraged development and authorized Berners-Lee to acquire a NeXT workstation to prototype the concept.[1] In November 1990, Berners-Lee and Belgian systems engineer Robert Cailliau formalized the design in a joint proposal titled *WorldWideWeb: Proposal for a HyperText Project*.[4]

### First implementation

By December 1990, Berners-Lee had written the three foundational technologies of the system—HTML, HTTP, and URLs—along with its first server software (`httpd`) and its first client, an integrated browser and editor named WorldWideWeb, running on his NeXTcube workstation.[1][4] The machine carried a handwritten red-ink label warning colleagues not to power it down because it functioned as a server.[1] Its inaugural site described the World Wide Web project itself, explaining hypertext concepts, providing instructions for running a server, and linking to CERN's internal telephone directory and computing guides.[1][5]

Because few institutions owned NeXT hardware, CERN student Nicola Pellow developed a portable text-only "line-mode" browser capable of running on nearly any terminal.[1] Berners-Lee distributed the software internally at CERN in March 1991 and announced the World Wide Web project publicly on [[Usenet]] newsgroups in August 1991, inviting developers elsewhere to install servers and contribute browsers.[1]

## Architecture

The World Wide Web follows a client-server architecture built on three open specifications that separate resource naming, data transfer, and document representation.[1][5] Every addressable item on the Web is identified by a Uniform Resource Identifier (URI)—most familiarly a URL specifying a protocol scheme, authority, and path—whose generic syntax was standardized by the Internet Engineering Task Force in RFC 3986.[7][8]

### Protocols and markup

Clients—typically web browsers—communicate with servers using the Hypertext Transfer Protocol (HTTP), a stateless request-and-response protocol originally designed in 1990 with a single `GET` method to retrieve hypertext documents.[6][7] HTTP was later documented in informational RFC 1945 (HTTP/1.0) in May 1996 and refined through HTTP/1.1, HTTP/2, and HTTP/3, with shared protocol semantics consolidated by the Internet Engineering Task Force in RFC 9110 in June 2022.[6][7]

Documents transmitted over HTTP are encoded primarily in HyperText Markup Language (HTML), which uses structural tags to define headings, paragraphs, embedded media, and hyperlinks connecting resources across independent servers.[1][5] Unlike earlier networked information systems that enforced rigid hierarchical menus, hyperlinks allowed arbitrary cross-referencing across administrative and geographic boundaries.[1][5] Over time, HTML was paired with Cascading Style Sheets (CSS) for visual layout and client-side scripting languages for interactive behavior inside the browser.[1]

## Public release

A decisive turning point occurred on April 30, 1993, when CERN directors Walter Hoogland and Helmut Weber signed an official statement placing the core World Wide Web software—the line-mode client, the basic server, and the common code library—into the public domain.[2][3] The declaration relinquished CERN's intellectual property rights to both source and binary code, granting anyone permission to use, duplicate, modify, and distribute the software without royalties.[2] In 1994, CERN transitioned subsequent releases to an open-source license to ensure continued free distribution while clarifying legal stewardship.[2][3]

Later in 1993, the release of graphical web browsers such as NCSA Mosaic—capable of displaying inline images alongside text across Unix, Macintosh, and Microsoft Windows personal computers—accelerated public adoption.[1] This accessible point-and-click interface coincided with the rapid arrival of mainstream home subscribers through commercial dial-up providers such as [[America Online]], a demographic wave that reshaped earlier internet culture during [[Eternal September]].[1] By late 1993, more than 500 web servers were operating globally; by the end of 1994, CERN estimated roughly 10,000 servers—including 2,000 commercial sites—and 10 million users.[1]

## Governance

To prevent proprietary fragmentation during the Web's commercial expansion, Berners-Lee left CERN in 1994 to join the Massachusetts Institute of Technology (MIT), where he founded the World Wide Web Consortium (W3C) with support from CERN and the European Commission.[1][2] In April 1995, the French research institute INRIA assumed CERN's role as European host of the W3C, later joined by Keio University in Japan in 1996, ERCIM in 2003, and Beihang University in 2013.[1]

Through collaborative working groups comprising hundreds of member organizations, the W3C publishes royalty-free technical recommendations covering HTML, CSS, accessibility, and web security, while the Internet Engineering Task Force standardizes underlying transfer and addressing specifications such as HTTP and URIs.[1][7][8]

## Legacy

Built atop open, royalty-free standards rather than proprietary licensing, the World Wide Web transformed the Internet from a specialist research network into everyday civic and economic infrastructure.[2][3] By CERN's thirtieth anniversary of the public-domain release in 2023, the International Telecommunication Union estimated that more than five billion people—roughly two-thirds of the global population—relied on internet services regularly for research, commerce, communication, and media.[3]

At the same time, Berners-Lee and other web architects have warned that increasing platform concentration, surveillance advertising, and misinformation challenge the decentralized, open-access principles originally envisioned at CERN, urging renewed investment in human well-being, equity, and autonomy online.[3][4] Ongoing standardization efforts continue to balance interoperability, privacy, and universal accessibility as the Web evolves alongside mobile computing and distributed applications.[1][7]
