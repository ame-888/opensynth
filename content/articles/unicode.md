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
lastUpdated: "2026-12-06"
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
  - title: "UTF-8, a transformation format of ISO 10646"
    url: "https://www.rfc-editor.org/rfc/rfc3629.html"
    date: "2003-11"
    publisher: "RFC Editor"
---

**Unicode** is a standard that assigns identifiers to characters used in writing systems, symbols and other forms of text. It provides a shared repertoire so that different systems can exchange text.

## Characters and encodings

The standard assigns a code point to each encoded character. Encoding forms such as UTF-8, UTF-16 and UTF-32 represent those numbers as sequences of code units. Software must know the encoding form to decode a stream into its characters.[1]

## Text processing

A rendered unit can contain more than one code point. For example, a base letter and a combining accent may be displayed together. Unicode also defines normalization, which gives software consistent ways to represent canonically equivalent sequences.[1]

## Code points

Unicode assigns numbers called code points to encoded characters. A code point identifies an abstract character, while the particular shape visible on a screen depends on the font and shaping software. Several code points can work together to make a visible unit. For example, a letter and a combining accent may be shown as one accented letter.[1]

## Storage formats

UTF-8 encodes code points with sequences of one to four bytes. ASCII characters retain their single-byte representation in UTF-8. UTF-16 instead uses one or two 16-bit code units for a Unicode scalar value, while UTF-32 uses one 32-bit code unit. Consequently, a count of bytes or code units can differ from both the number of code points and the number of units a reader perceives as characters.[1][2]

## Equivalent sequences

The same visible text may have more than one representation. Many accented characters can be encoded either as one precomposed character or as a base character followed by a mark. Normalization defines transformations that let software compare strings under specified rules of equivalence. The distinction also matters for sorting and searching, where rendering two strings similarly is only one consideration.[1]
