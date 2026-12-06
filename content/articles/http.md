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

## Requests and results

The target of a request identifies the resource to which it applies. A response can represent the state of that resource or communicate an outcome that requires further action. Status codes are grouped into five classes, covering informational responses, successful requests, redirection, client errors and server errors. The common distinction between a failed request and a failed connection matters because an HTTP error status is itself a response from an HTTP participant.[1][2]

## State and caching

HTTP semantics treat each request as a message that can be understood on its own. A website can still connect separate requests by exchanging state information, for example through cookies. Caches reuse responses when allowed. A client can make a conditional request using a validator associated with a response it already holds, allowing the server to indicate that the earlier representation remains current.[1][2]

## Versions

HTTP/1.1 represents message framing with a textual header section. HTTP/2 introduces binary framing and can carry multiple streams over one connection. HTTP/3 moves the transport to QUIC. The version used changes how messages travel across the connection. A method such as GET or a status code such as 404 retains its general meaning across versions.[1][2]
