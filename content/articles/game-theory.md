---
title: "Game theory"
slug: "game-theory"
summary: "A branch of applied mathematics that models strategic interactions among rational decision-makers whose outcomes depend on the choices of all participants."
category: "Philosophy & Ideas"
subcategory: "Mathematics & Logic"
quality: "Monograph"
notability: "Touchstone"
tags:
  - "Mathematics"
  - "Economics"
  - "Decision Theory"
  - "Evolutionary Biology"
  - "Nobel Prize"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Mathematical study of strategic interaction"
  Field: "Applied mathematics and economics"
  Foundational Text: "Theory of Games and Economic Behavior (1944)"
  Key Pioneers:
    - "John von Neumann"
    - "Oskar Morgenstern"
    - "John Forbes Nash Jr."
    - "John Maynard Smith"
  Core Solution Concept: "[[Nash equilibrium]]"
  Notable Models: "[[Prisoner's dilemma]], zero-sum games, repeated games"
  Nobel Prizes: "1994 (Harsanyi, Nash, Selten); 2005 (Aumann, Schelling)"
references:
  - title: "Game Theory"
    url: "https://plato.stanford.edu/entries/game-theory/"
    date: "1997-01-25"
    publisher: "Stanford Encyclopedia of Philosophy"
  - title: "Review: John von Neumann and Oskar Morgenstern, Theory of Games and Economic Behavior"
    url: "https://projecteuclid.org/journals/bulletin-of-the-american-mathematical-society/volume-51/issue-7/Review--John-von-Neumann-and-Oskar-Morgenstern-Theory-of/bams/1183507131.pdf"
    date: "1945-07"
    publisher: "Bulletin of the American Mathematical Society"
  - title: "Equilibrium Points in N-Person Games"
    url: "https://pubmed.ncbi.nlm.nih.gov/16588946/"
    date: "1950-01-15"
    publisher: "Proceedings of the National Academy of Sciences (PubMed)"
  - title: "The Prize in Economics 1994 — Press Release"
    url: "https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/"
    date: "1994-10-11"
    publisher: "The Royal Swedish Academy of Sciences"
  - title: "Prisoner's Dilemma"
    url: "https://plato.stanford.edu/entries/prisoner-dilemma/"
    date: "2025-10-24"
    publisher: "Stanford Encyclopedia of Philosophy"
  - title: "The Prize in Economic Sciences 2005 — Press Release"
    url: "https://www.nobelprize.org/prizes/economic-sciences/2005/press-release/"
    date: "2005-10-10"
    publisher: "The Royal Swedish Academy of Sciences"
  - title: "The Logic of Animal Conflict"
    url: "https://www.nature.com/articles/246015a0"
    date: "1973-11"
    publisher: "Nature (Maynard Smith & Price)"
---

**Game theory** is a branch of applied mathematics concerned with the analysis of strategic interaction, in which the outcome for each participant depends not only on their own actions but also on the choices made by other agents. Unlike single-agent optimization problems against a passive environment, games require each player to anticipate the incentives, information, and responses of counterparts who are simultaneously doing the same.

Formalized as a general mathematical discipline by John von Neumann and Oskar Morgenstern in 1944 and transformed by John Forbes Nash Jr.'s equilibrium theory in 1950, game theory has become a foundational framework across economics, political science, computer science, philosophy, and evolutionary biology. Its theoretical advances have been recognized with multiple Nobel Memorial Prizes in Economic Sciences, including awards in 1994 and 2005.

## History

### Early foundations

Informal analyses of strategic competition appeared in economic thought during the nineteenth century—notably Antoine Augustin Cournot's 1838 model of duopoly competition—and in early twentieth-century mathematics, including Ernst Zermelo's 1913 theorem proving that finite two-player games of perfect information such as [[Chess|chess]] admit a determined optimal strategy.[1] In 1928, John von Neumann proved the minimax theorem for two-person zero-sum games, establishing that every finite zero-sum game possesses an optimal pair of randomized strategies.[1][2]

The field coalesced as a unified discipline in 1944, when von Neumann and economist Oskar Morgenstern published *Theory of Games and Economic Behavior* through Princeton University Press.[1][2] Their treatise introduced axiomatic expected utility theory, formalized extensive-form and normal-form games, and analyzed cooperative coalitions, arguing that economic behavior resembled multi-player games rather than the mechanics of a disinterested physical system.[1][2]

### Non-cooperative turn

Early game theory focused largely on strictly competitive zero-sum settings or cooperative games where players could sign binding agreements.[1][4] In a landmark 1950 paper in the *Proceedings of the National Academy of Sciences* and his Princeton doctoral dissertation, John F. Nash Jr. shifted the discipline toward non-cooperative games—situations involving mixed motives of conflict and shared interest without enforceable contracts.[3][4] Nash defined an equilibrium concept applicable to any finite number of players and proved using fixed-point methods that every finite game has at least one such equilibrium in mixed strategies.[3][4]

Subsequent theorists refined Nash's framework to handle timing and uncertainty.[4] Reinhard Selten introduced subgame perfection to eliminate non-credible threats in sequential games, while John Harsanyi extended equilibrium analysis to games of incomplete information in which players hold private knowledge about their own preferences or capabilities.[4] For these foundational contributions to non-cooperative game theory, Harsanyi, Nash, and Selten shared the 1994 Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel.[4]

## Core concepts

### Representations

Game theorists typically specify a game in one of two mathematical forms.[1] The **normal form** (or strategic form) lists the players, each player's available strategies, and the payoff functions mapping every combination of strategies to numerical utilities; it is commonly used for simultaneous-move interactions.[1] The **extensive form** represents a game as a decision tree specifying the exact order of moves, the choices available at each node, what each player knows when acting, and the payoffs at terminal outcomes.[1] Games are further classified by whether payoffs sum to a constant (zero-sum versus non-zero-sum), whether moves are observed (perfect versus imperfect information), and whether players' payoff structures are mutually known (complete versus incomplete information).[1][4]

### Equilibrium

The central solution concept in non-cooperative game theory is the **[[Nash equilibrium]]**: a profile of strategies—one for each player—in which no participant can strictly improve their expected payoff by unilaterally deviating to another strategy.[1][3] A strategy may be **pure**, selecting a single deterministic action, or **mixed**, assigning probabilities across multiple actions to remain unpredictable.[1][3] Because many games possess multiple Nash equilibria, later research developed stricter equilibrium refinements, including Selten's subgame-perfect equilibrium for dynamic games and Harsanyi's Bayesian Nash equilibrium for environments with asymmetric information.[4]

### Classic games

A small set of canonical models illustrates recurring strategic tensions.[1][5] In the **[[Prisoner's dilemma|prisoner's dilemma]]**—first formulated at the RAND Corporation in 1950 by Merrill Flood and Melvin Dresher—two players each gain a higher individual payoff by defecting regardless of the other's choice, making mutual defection the unique Nash equilibrium even though mutual cooperation would leave both better off.[5] When the prisoner's dilemma is played repeatedly across an indefinite horizon, however, players can condition future behavior on past actions, enabling sustained cooperation through strategies such as reciprocity and credible punishment.[5][6]

Other benchmark models highlight coordination and deterrence.[1][6] Coordination games examine how players align on mutually beneficial conventions without direct communication, while Thomas Schelling demonstrated that salient "focal points" and strategic commitments can shape bargaining outcomes even in high-stakes political conflicts.[6]

## Applications

### Economics

From the late twentieth century onward, non-cooperative game theory reshaped microeconomics, industrial organization, and market design.[4][6] Economists apply game-theoretic models to oligopolistic pricing, bargaining, principal–agent contracts, central bank credibility, and auction design.[4][6] In 2005, Robert Aumann and Thomas Schelling received the Nobel Memorial Prize in Economic Sciences for advancing the analysis of conflict and cooperation through repeated-game theory and strategic bargaining, showing how long-term interaction sustains social norms, trade agreements, and institutional stability.[6]

### Evolutionary biology

In 1973, biologists John Maynard Smith and George R. Price adapted game theory to animal behavior in their *Nature* paper "The Logic of Animal Conflict," replacing conscious rationality with natural selection and reproductive fitness.[7] They introduced the **evolutionarily stable strategy** (ESS)—a behavioral phenotype that, once prevalent in a population, cannot be invaded by any rare mutant strategy.[7] Using models such as the hawk–dove contest, evolutionary game theory explained why animals frequently engage in restrained, ritualized displays rather than escalated lethal combat, and later expanded to study cooperation, signaling, and population dynamics across biology and the social sciences.[1][7]
