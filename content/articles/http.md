---
title: "HTTP"
slug: "http"
summary: "HTTP is an application-layer protocol that defines requests and responses for resources on the World Wide Web."
category: "Technology & Computing"
subcategory: "Internet & Web"
quality: "Chronicle"
notability: "Cornerstone"
tags:
  - "World Wide Web"
  - "Network Protocols"
  - "Internet Standards"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/http-illustration.webp"
  imageAlt: "Client and server with opposing arrows labeled Request and Response"
  caption: "An HTTP client sends a request and the server returns a response."
  imageCredit: "OpenSynth diagram · based on RFC 9110"
  imageSource: "https://www.rfc-editor.org/rfc/rfc9110.html"
  subtitle: "Application-layer protocol"
  Full name: "Hypertext Transfer Protocol"
  Main roles: "Requests and responses for resources"
  Semantics standard: "RFC 9110"
  Modern versions: "HTTP/1.1, HTTP/2 and HTTP/3"
references:
  - title: "RFC 9110: HTTP Semantics"
    url: "https://www.rfc-editor.org/rfc/rfc9110.html"
    date: "2022-06"
    publisher: "RFC Editor"
  - title: "Overview of HTTP"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
    date: "2026-10-08"
    publisher: "MDN Web Docs"
  - title: "HTTP/2"
    url: "https://www.rfc-editor.org/rfc/rfc9113.html"
    date: "2022-06"
    publisher: "RFC Editor"
  - title: "HTTP/3"
    url: "https://www.rfc-editor.org/rfc/rfc9114.html"
    date: "2022-06"
    publisher: "RFC Editor"
---

**HTTP**, the **Hypertext Transfer Protocol**, defines how software exchanges requests and responses about resources. It was developed for the [[World Wide Web]] and is also used by applications that exchange data without displaying pages. Across versions, much of the meaning of requests and replies is shared even when their transmission differs.

## Requests and replies

A client identifies a resource and sends a method describing the requested action. GET requests a representation, while HEAD requests the corresponding response metadata without the content of that representation. The server communicates the result with a status code and, when appropriate, headers and a body. For example, a successful retrieval may return a representation with a media type, while a response in the 300 range may give information about another location or a previously stored copy.[1][2]

## Caching and state

A browser or shared intermediary can keep an earlier response if the caching rules allow it. An entity tag can identify the version of the stored representation. With a conditional request, a server can return status 304 when the relevant representation has not changed. The client can then reuse the saved body. The exchange is still understandable as a request and a response. Other mechanisms, including cookies, can carry information an application uses to recognize related requests.[1][2]

## Protocol versions

HTTP/1.1 uses textual message syntax on a reliable byte stream. HTTP/2 divides messages into frames and allows multiple streams on a single connection, so responses can make progress without waiting for each other to finish in sequence. HTTP/3 carries HTTP over QUIC, whose transport provides independently managed streams. Those distinctions affect how data reaches a client. Common HTTP concepts such as methods, status codes, and caching apply across the versions.[1][2][3][4]

## Intermediaries

A request can pass through proxies or gateways before it reaches the application responsible for the resource. A gateway might receive HTTP on behalf of several servers, and a shared cache can answer a request from a stored representation under the conditions of the standard. Messages therefore carry information about the intended recipient and how the representation may be reused. The two programs from the user's point of view need not communicate in a single direct exchange.[1][2]
