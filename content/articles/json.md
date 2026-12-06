---
title: "JSON"
slug: "json"
summary: "JSON is a text format for exchanging structured data using objects, arrays, strings, numbers, and literal values."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Data Interchange"
  - "Serialization"
  - "Web Standards"
lastUpdated: "2026-12-06"
featured: false
references:
  - title: "RFC 8259: The JavaScript Object Notation (JSON) Data Interchange Format"
    url: "https://www.rfc-editor.org/rfc/rfc8259.html"
    date: "2017-12"
    publisher: "RFC Editor"
  - title: "ECMA-404: The JSON Data Interchange Syntax"
    url: "https://ecma-international.org/publications-and-standards/standards/ecma-404/"
    date: "2017-12"
    publisher: "Ecma International"
---

**JSON**, short for JavaScript Object Notation, is a text format for exchanging structured data. Its syntax uses objects, arrays, strings, numbers and three literal values.

## Syntax

An object is enclosed by braces and contains pairs of string names and values. An array is enclosed by brackets and preserves the order of its elements. Objects and arrays can be nested, and the literal values are true, false and null. The format’s grammar also permits a single string, number or literal as the entire JSON text.[1][2]

## Interoperability

RFC 8259 specifies UTF-8 for JSON exchanged between systems outside a closed ecosystem and recommends that each object use unique names. Duplicate names can produce inconsistent results because parsers differ in how they handle them. The ECMA-404 standard defines the syntax while leaving applications to agree on what the values represent.[1][2]

## Text representation

Strings are delimited by double quotation marks. A backslash introduces escape sequences for characters such as a quotation mark inside a string or a line break. Numbers are written in decimal form and may include a fraction or an exponent. The grammar excludes values such as infinity and NaN. Comments and trailing commas fall outside the standard JSON grammar, even though some tools accept extensions.[1][2]

## Parsing and exchange

The format is independent of the internal types used by a particular programming language. Two implementations can parse the same number using different levels of precision, especially outside the range that common binary floating-point representations handle exactly. RFC 8259 also describes complications when text contains escaped code units that do not form a valid Unicode character. Successful transmission of the bytes and agreement on the meaning of their decoded values are separate concerns.[1][2]

The syntax describes what can appear in a JSON text. A separate application-level agreement can specify, for example, which members an object must contain and which kinds of values each member can have. In web exchanges, the registered media type for JSON is *application/json*.[1][2]
