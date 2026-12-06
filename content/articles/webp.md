---
title: "WebP"
slug: "webp"
summary: "WebP is a raster image format developed by Google that supports lossy and lossless compression, transparency, and animation."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Primer"
notability: "Touchstone"
tags:
  - "Image Formats"
  - "Compression"
  - "World Wide Web"
lastUpdated: "2026-12-06"
featured: false
references:
  - title: "An image format for the Web"
    url: "https://developers.google.com/speed/webp"
    date: "2025-08-07"
    publisher: "Google for Developers"
  - title: "RFC 9649: WebP Image Format"
    url: "https://www.rfc-editor.org/rfc/rfc9649.html"
    date: "2024-11"
    publisher: "RFC Editor"
---

**WebP** is a raster image format developed by Google for uses including the [[World Wide Web]]. It supports lossy and lossless compression, transparency, and animation within one file format.

## Compression

Lossy WebP uses a technique derived from the VP8 video format to encode an image. It predicts pixel values from nearby blocks and encodes the differences. The lossless mode uses reversible transforms and other coding techniques to preserve the original pixels. An image can have transparency in either mode.[1][2]

## Container

WebP files use a form of the Resource Interchange File Format, which stores information in named chunks. Extended WebP files can include color profiles and descriptive metadata. In an animated file, frame chunks describe the frame dimensions, position and display duration, while global animation settings include the loop count.[2]

## Format design

A simple WebP file can contain a single coded image. The extended layout adds a header that declares features such as animation, alpha transparency and embedded metadata. In a lossy file, transparency can be carried separately from the compressed color image. A lossless file can encode all four channels together. The layout allows the decoder to identify the features it needs before reading all the image data.[2]

## Animation

Each frame can be smaller than the full image canvas. The decoder places it at the offset declared in the frame header. A blending setting controls how the new pixels interact with the pixels already there, and a separate setting controls what happens to the frame’s area afterward. These controls allow moving parts of a scene to change without repeating a complete canvas for every frame.[2]

## Publication

Google publishes encoder and decoder tools as part of the WebP project. RFC 9649, published in 2024, documents the file format and registers the media type *image/webp*. Websites can use that type to identify a WebP resource when serving it over [[HTTP]].[1][2]
