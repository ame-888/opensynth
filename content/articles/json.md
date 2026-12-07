---
title: "JSON"
slug: "json"
summary: "JSON is a text format for exchanging structured data using objects, arrays, strings, numbers, and literal values."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Chronicle"
notability: "Touchstone"
tags:
  - "Data Interchange"
  - "Serialization"
  - "Web Standards"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/json-illustration.webp"
  imageAlt: "Example JSON object with a title string, an array of authors and a number of pages"
  caption: "An illustrative JSON object with three different value types."
  imageCredit: "OpenSynth example · based on RFC 8259"
  imageSource: "https://www.rfc-editor.org/rfc/rfc8259.html"
  subtitle: "Text-based data interchange format"
  Full name: "JavaScript Object Notation"
  Specifications: "RFC 8259 and ECMA-404"
  Common media type: "application/json"
  Standard interchange encoding: "UTF-8 between independent systems"
references:
  - title: "RFC 8259: The JavaScript Object Notation (JSON) Data Interchange Format"
    url: "https://www.rfc-editor.org/rfc/rfc8259.html"
    date: "2017-12"
    publisher: "RFC Editor"
  - title: "ECMA-404: The JSON Data Interchange Syntax"
    url: "https://ecma-international.org/publications-and-standards/standards/ecma-404/"
    date: "2017-12"
    publisher: "Ecma International"
  - title: "The I-JSON Message Format"
    url: "https://www.rfc-editor.org/rfc/rfc7493.html"
    date: "2015-03"
    publisher: "RFC Editor"
---

**JSON**, the **JavaScript Object Notation**, is a text format for exchanging structured data. It represents objects and ordered arrays as well as strings, numbers, Boolean values, and null. Although its notation comes from JavaScript, other programming languages can read and write it.

## Structure

Objects associate quoted names with values, while arrays hold ordered sequences. For example, a catalog entry can put a title and an array of author names in a single object. Arrays have an order defined by the format. Object member order need not carry meaning for applications to agree on the information exchanged. Whitespace can help a person read the document without changing its structure.[1][2]

The grammar also fixes how strings are quoted and escapes selected characters such as quotation marks and line breaks. A valid JSON document cannot simply use every notation found in a JavaScript source file. The ECMA specification defines syntax separately from the decisions a particular application makes about which keys are required or what a string is allowed to describe.[1][2]

## Interoperability

JSON allows some choices that different implementations handle differently. Duplicate object names are a familiar case. One parser may remember the last value and another may report an error. Number handling can also differ, especially for integers beyond the range that common binary floating-point types represent exactly. I-JSON specifies additional constraints for more reliable interchange, including unique names and recommendations for values such as very large integers.[1][3]

## Encoding and meaning

RFC 8259 specifies UTF-8 for JSON exchanged between independently operated systems. That tells receiving software how to recover text from bytes. It does not give a field its application meaning. For instance, a date written as a string remains a string at the format level, and two services must agree on what date convention it represents. The distinction between structure and meaning enables JSON to carry many kinds of information through the same parser.[1][2][3]
