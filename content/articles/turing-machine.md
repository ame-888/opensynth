---
title: "Turing machine"
slug: "turing-machine"
summary: "A Turing machine is a mathematical model of computation in which a finite set of rules governs reading, writing and moving along a tape. It is named for Alan Turing, who introduced the model in work on computability."
category: "Philosophy & Ideas"
subcategory: "Mathematics & Logic"
quality: "Primer"
notability: "Landmark"
tags:
  - "Computer Science"
  - "Computability"
  - "Logic"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Computational model"
  Namesake: "[[Alan Turing]]"
  Components: "Tape, head and finite control"
references:
  - title: "Formal definitions of Turing machine configurations"
    url: "https://github.com/leanprover-community/mathlib4/blob/3b36ca1546778cea511923bb119cf6ff5d255248/Mathlib/Computability/TuringMachine/Config.lean"
    date: "2026-12-06"
    publisher: "Mathlib community"
  - title: "Turing computability definitions"
    url: "https://github.com/leanprover-community/mathlib4/blob/3b36ca1546778cea511923bb119cf6ff5d255248/Mathlib/Computability/TuringMachine/Computable.lean"
    date: "2026-12-06"
    publisher: "Mathlib community"
---

A **Turing machine** is a mathematical model of computation in which a finite set of rules governs reading, writing and moving along a tape. It is named for [[Alan Turing]], who introduced the model in work on computability.

## Model

A machine has a current state and a head positioned at one cell of the tape. A rule depends on the current state and the symbol under the head. It can update the tape, move the head or change the internal state.[1]

## Computability

Repeated steps describe a computation that can terminate with a result or continue indefinitely. A function is Turing computable if a machine can produce its results from suitably represented inputs. The model allows statements about computations independently of any particular physical computer.[1][2]
