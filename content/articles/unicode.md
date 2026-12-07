---
title: "Unicode"
slug: "unicode"
summary: "Unicode is a standard that assigns identifiers to characters used in writing systems, symbols and other forms of text. It provides a shared repertoire so that different systems can exchange text."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Chronicle"
notability: "Cornerstone"
tags:
  - "Text Encoding"
  - "Software Standards"
  - "Writing Systems"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/unicode-illustration.webp"
  imageAlt: "The code point U+00E9 shown as bytes C3 A9 in UTF-8 and the code unit 00E9 in UTF-16"
  caption: "Two encodings of the same Unicode code point for é."
  imageCredit: "OpenSynth diagram · based on the Unicode Standard"
  imageSource: "https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-2/"
  subtitle: "Character encoding standard"
  Maintainer: "Unicode Consortium"
  Units: "Code points encoded as code units"
  Encoding forms: "UTF-8, UTF-16 and UTF-32"
  Related processes: "Normalization and text segmentation"
references:
  - title: "Unicode basics"
    url: "https://github.com/unicode-org/icu/blob/19225eb3c83c890b82a04586bc22b697e496fe0e/docs/userguide/icu/unicode.md"
    date: "2026-12-05"
    publisher: "Unicode Consortium"
  - title: "UTF-8, a transformation format of ISO 10646"
    url: "https://www.rfc-editor.org/rfc/rfc3629.html"
    date: "2003-11"
    publisher: "RFC Editor"
  - title: "The Unicode Standard, Version 16.0: General Structure"
    url: "https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-2/"
    date: "2024-09"
    publisher: "Unicode Consortium"
---

**Unicode** is a standard for representing characters and text. It assigns numerical identifiers called code points and defines ways to encode them in computer memory and files. It also specifies properties and operations needed to compare or process text from different writing systems.

## From characters to bytes

A code point names a position in Unicode's numbering space. An encoding form turns values into code units that applications store and transmit. UTF-8 uses between one and four bytes for a Unicode scalar value and shares the one-byte representations of ASCII. UTF-16 represents some values with one 16-bit unit and others with a pair. UTF-32 uses a 32-bit unit for every scalar value. When data is interpreted correctly, these forms represent the same character repertoire.[1][2][3]

## Equivalent text

Text can have the same intended appearance while using different sequences of code points. The letter é, for example, can use a precomposed character or a letter e followed by a combining acute accent. Unicode normalization gives applications standard ways to place canonically equivalent text into a consistent form. Without that process, two pieces of text that look alike may compare differently as sequences of bytes.[1][3]

## What readers perceive

A displayed character need not correspond to a single code point. A sequence with combining marks can form one unit for cursor movement or deletion, and several code points can contribute to one displayed emoji. The standard provides rules and data for determining boundaries, while the rendering system and available fonts determine the actual shapes on screen. A program that counts bytes, counts code points, and counts units for display is making three different measurements.[1][3]

## Characters and glyphs

Unicode also supports text whose reading directions differ. In a Hebrew or Arabic passage with embedded European digits, the logical order kept in storage and the visual order on a line can differ. Directional properties and rendering rules help applications preserve the relationship between reading order and underlying text. Encoding an individual letter correctly is the starting point for this work, while laying it out involves the neighboring characters as well.[1][3]
