---
title: "Portable Network Graphics"
slug: "portable-network-graphics"
summary: "Portable Network Graphics, or PNG, is a raster image format with lossless compression and support for transparency."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Image Formats"
  - "Raster Graphics"
  - "Web Standards"
lastUpdated: "2026-12-06"
featured: false
references:
  - title: "Portable Network Graphics (PNG) Specification (Third Edition)"
    url: "https://www.w3.org/TR/2025/REC-png-3-20250624/"
    date: "2025-06-24"
    publisher: "World Wide Web Consortium"
---

**Portable Network Graphics** (PNG) is a raster image format that uses lossless compression and can store transparency. It supports images built from a color palette as well as grayscale and truecolor images.

## File structure

A PNG datastream begins with a fixed signature followed by chunks. The image header gives properties such as width, height, bit depth and color type. Image-data chunks carry the compressed pixel information, and an end chunk marks the end of the datastream. A chunk includes a cyclic redundancy check that can detect errors in its type and data.[1]

## Pixels and frames

PNG applies reversible filtering to the pixel data before compression. Decoding restores the original pixel values, including opacity when an alpha channel is present. The third edition of the W3C specification also describes animated PNG, which adds chunks for frame data and playback control.[1]

## Color and transparency

Indexed-color PNG stores numbers that refer to entries in a color palette. A truecolor image stores red, green and blue samples for each pixel, and a grayscale image stores intensity samples. Transparency can come from a full alpha channel or from a chunk that supplies transparency values for palette entries or identifies a transparent sample value. Color-related chunks can identify the intended color space and help decoders display images consistently.[1]

## Filtering and decoding

Each scanline can use a filter chosen from a small set of reversible predictors. The filter transforms byte values relative to neighboring bytes to give the compressor more predictable data. A decoder reverses both compression and filtering to recover the samples. The Adam7 interlace option transmits pixels in a sequence of passes, enabling a decoder to show a coarse representation before it receives all the image data.[1]

## Compatibility

The specification distinguishes critical chunks, which a decoder needs to interpret the image, from ancillary chunks, which add information that some decoders can ignore. This allows software to show an image even when it does not recognize every optional feature. In an animated PNG, the default image can also serve as a still representation for software that only handles ordinary PNG images.[1]
