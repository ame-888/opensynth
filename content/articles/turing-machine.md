---
title: "Turing machine"
slug: "turing-machine"
summary: "A Turing machine is a mathematical model of computation in which a finite set of rules governs reading, writing and moving along a tape. It is named for Alan Turing, who introduced the model in work on computability."
category: "Philosophy & Ideas"
subcategory: "Mathematics & Logic"
quality: "Chronicle"
notability: "Landmark"
tags:
  - "Computer Science"
  - "Computability"
  - "Logic"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/turing-machine-illustration.webp"
  imageAlt: "Diagram of a read-write head highlighting one cell of a tape"
  caption: "A Turing machine reads or writes the cell under its head and can move to a neighboring cell on the tape."
  imageCredit: "OpenSynth diagram, based on the Stanford Encyclopedia of Philosophy"
  imageSource: "https://plato.stanford.edu/archives/fall2025/entries/turing-machine/"
  subtitle: "Abstract model of computation"
  Introduced by: "Alan Turing, 1936"
  Components: "Tape, read-write head and finite control"
  Major concept: "Universal simulation"
  Known limitation: "Undecidability of the general halting problem"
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
  - title: "On Computable Numbers, with an Application to the Entscheidungsproblem"
    url: "https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf"
    date: "1936"
    publisher: "Proceedings of the London Mathematical Society"
---

A **Turing machine** is an abstract model of computation introduced by [[Alan Turing]] in 1936. Its rules specify how to read and change symbols on a tape, move between tape positions and switch between internal states. The model is used to express which calculations can be carried out by a precisely specified procedure.

## What a step does

A machine has a finite set of states and a finite alphabet. A configuration combines the current state, the head's position and the contents of the tape. A step reads the marked position and uses the machine's rules to decide what to write, where to move and what state to enter. A sequence of such configurations makes up a computation. Since the tape can be extended as needed, the model can describe a finite program using amounts of memory that depend on the input.[1][3][4]

A simple example is a machine that moves to the right over a block of tally marks and stops at the first blank cell. One state can direct it to keep moving whenever it reads a mark, and a second can be used for a halt after a blank. A finite rule can thus account for any finite length of input without listing each possible length in advance.[1][3][4]

## Universal simulation

Descriptions of machines can themselves be represented as symbols. A universal Turing machine reads the description of a particular machine and its input, then carries out a simulation of the computation. Changing the description changes the simulated procedure without changing the universal machine's rules. This is a formal way to account for the distinction between the mechanism that runs computations and the program that specifies any one of them.[1][2][3][4]

## Computability and limits

Some computations finish with an answer, while others can continue without halting. The general question of whether an arbitrary machine halts on an arbitrary input has no algorithm that correctly answers every case. Nor does computability say how quickly a machine will finish when it can solve a problem. This makes the model useful for two distinct questions, whether a procedure exists at all and what resources a particular procedure needs.[2][3][4]
