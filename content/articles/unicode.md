---
title: "Unicode"
slug: "unicode"
summary: "Unicode is a standard that assigns identifiers to characters used in writing systems, symbols and other forms of text. It provides a shared repertoire so that different systems can exchange text."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Primer"
notability: "Cornerstone"
tags:
  - "Text Encoding"
  - "Software Standards"
  - "Writing Systems"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Character encoding standard"
  Maintainer: "Unicode Consortium"
  Encoding forms: "UTF-8, UTF-16 and UTF-32"
references:
  - title: "Unicode basics"
    url: "https://github.com/unicode-org/icu/blob/19225eb3c83c890b82a04586bc22b697e496fe0e/docs/userguide/icu/unicode.md"
    date: "2026-12-05"
    publisher: "Unicode Consortium"
---

**Unicode** is a standard that assigns identifiers to characters used in writing systems, symbols and other forms of text. It provides a shared repertoire so that different systems can exchange text.

## Characters and encodings

The standard assigns a code point to each encoded character. Encoding forms such as UTF-8, UTF-16 and UTF-32 represent those numbers as sequences of code units. Software must know the encoding form to decode a stream into its characters.[1]

## Text processing

A rendered unit can contain more than one code point. For example, a base letter and a combining accent may be displayed together. Unicode also defines normalization, which gives software consistent ways to represent canonically equivalent sequences.[1]
