---
title: "HTTP"
slug: "http"
summary: "HTTP is an application-layer protocol that defines requests and responses for resources on the World Wide Web."
category: "Technology & Computing"
subcategory: "Internet & Web"
quality: "Primer"
notability: "Cornerstone"
tags:
  - "World Wide Web"
  - "Network Protocols"
  - "Internet Standards"
lastUpdated: "2026-12-06"
featured: false
references:
  - title: "RFC 9110: HTTP Semantics"
    url: "https://www.rfc-editor.org/rfc/rfc9110.html"
    date: "2022-06"
    publisher: "RFC Editor"
  - title: "Overview of HTTP"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
    date: "2026-10-08"
    publisher: "MDN Web Docs"
---

**HTTP**, short for Hypertext Transfer Protocol, is an application-layer protocol used on the [[World Wide Web]]. It defines how clients request operations on resources and how servers describe the results.

## Messages

An HTTP request uses a method to specify its intended operation. For example, GET asks for a representation of a resource. In a response, a status code summarizes the outcome, and header fields can describe the returned content, provide caching instructions or convey other metadata. Whether a message carries content depends on its method and status.[1]

## Intermediaries

Requests and responses can pass through proxies, gateways or other intermediaries. A cache can reuse a stored response under conditions defined by the protocol, reducing the need to contact the original server. HTTP versions differ in how they convey messages across connections while preserving shared semantics for methods, status codes and fields.[1][2]
