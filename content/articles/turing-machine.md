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
  - title: "Turing Machines"
    url: "https://plato.stanford.edu/archives/fall2025/entries/turing-machine/"
    date: "2025"
    publisher: "Stanford Encyclopedia of Philosophy"
---

A **Turing machine** is a mathematical model of computation in which a finite set of rules governs reading, writing and moving along a tape. It is named for [[Alan Turing]], who introduced the model in work on computability.

## Model

A machine has a current state and a head positioned at one cell of the tape. A rule depends on the current state and the symbol under the head. It can update the tape, move the head or change the internal state.[1]

## Computability

Repeated steps describe a computation that can terminate with a result or continue indefinitely. A function is Turing computable if a machine can produce its results from suitably represented inputs. The model allows statements about computations independently of any particular physical computer.[1][2]

## Steps and configurations

A configuration describes the current state, tape contents and position of the head. A transition rule determines which configuration follows from it. Although the rules form a finite description, a computation can visit arbitrarily many tape cells over time. Activities such as counting, recognizing a pattern or transforming input can therefore be described as sequences of the same simple kinds of step.[1][2][3]

## Universal machine

Turing described how one machine can read a description of another machine together with its input and simulate its computation. Both the program and its input can be represented on tape. The construction shows that different tasks do not each require a different basic type of machine. It also offers a precise way to ask whether a general procedure can determine if a described computation will halt.[1][2][3]
