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
