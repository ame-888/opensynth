---
title: "Portable Network Graphics"
slug: "portable-network-graphics"
summary: "Portable Network Graphics, or PNG, is a raster image format with lossless compression and support for transparency."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Chronicle"
notability: "Touchstone"
tags:
  - "Image Formats"
  - "Raster Graphics"
  - "Web Standards"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/portable-network-graphics-illustration.webp"
  imageAlt: "The same circle shown opaque, partially transparent and transparent over a checkerboard"
  caption: "Alpha values control the extent to which a background shows through a foreground image."
  imageCredit: "OpenSynth diagram · based on the PNG specification"
  imageSource: "https://www.w3.org/TR/2025/REC-png-3-20250624/"
  subtitle: "Raster image format"
  Abbreviation: "PNG"
  Early W3C Recommendation: "1996"
  Compression: "Lossless"
  Supported features: "Color profiles, alpha transparency and animation"
references:
  - title: "Portable Network Graphics (PNG) Specification (Third Edition)"
    url: "https://www.w3.org/TR/2025/REC-png-3-20250624/"
    date: "2025-06-24"
    publisher: "World Wide Web Consortium"
  - title: "PNG (Portable Network Graphics) Specification"
    url: "https://www.w3.org/TR/REC-png-961001"
    date: "1996-10-01"
    publisher: "World Wide Web Consortium"
---

**Portable Network Graphics** (**PNG**) is a raster image format that stores pixels without the loss introduced by lossy compression. It can represent photographs, diagrams, drawings, or icons and supports transparency. A modern PNG specification also covers animated PNG.

## Inside a file

A PNG file begins with a signature and stores its data in named chunks. One of the first chunks records dimensions, color type and other information needed to interpret the image. Other chunks can hold compressed pixel data, a palette, transparency information or color metadata. Some are essential to reading the picture, while optional chunks describe properties a reader can use when it recognizes them.[1][2]

## Pixels and transparency

Before compression, the encoder can store differences that make patterns in nearby pixels easier to compress. A decoder reverses the filtering and restores the original pixel values. Indexed images refer to entries in a palette. Other PNG images can store grayscale or color samples directly and include alpha values for partly transparent pixels. Partial transparency is especially useful at the edge of an icon, where a pixel can blend with whichever background the application uses.[1][2]

A color profile or related color information can help two applications display the same samples in a comparable way. Files that preserve every sample can still look different across devices or software if color handling differs. This is a separate issue from whether compression has preserved the stored pixels. PNG's file structure makes room for color metadata in addition to the pixel data itself.[1][2]

## Standards and playback

The W3C published a PNG Recommendation in 1996. Later work brought animated PNG into the current specification. An animated file supplies frames and timing information through additional chunks and can provide a default image. That design lets software without animation support display the default image, while an animation-capable reader can use the extra information to play the full sequence.[1][2]
