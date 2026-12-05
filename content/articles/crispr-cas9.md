---
title: "CRISPR-Cas9"
slug: "crispr-cas9"
summary: "An RNA-guided genome-editing system adapted from bacterial adaptive immunity that enables targeted DNA cleavage across living organisms."
category: "Science & Nature"
subcategory: "Biology & Genetics"
quality: "Opus"
notability: "Cornerstone"
tags:
  - "Genetics"
  - "Biotechnology"
  - "Molecular Biology"
  - "Nobel Prize"
  - "Medicine"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "RNA-guided genome-editing system"
  image: "/images/articles/crispr-cas9-diagram.png"
  imageAlt: "Labeled scientific diagram showing the Cas9 endonuclease bound to guide RNA (gRNA) cleaving double-stranded DNA next to an NGG PAM sequence"
  caption: "Schematic of the Cas9–guide RNA complex recognizing a target DNA sequence adjacent to an NGG PAM motif and inducing a double-strand break (Marius Walter, CC BY-SA 4.0)."
  Classification: "Class 2, Type II CRISPR-Cas nuclease"
  Biological Origin: "Bacterial adaptive immunity ([[Streptococcus pyogenes]])"
  Core Components:
    - "[[Cas9]] endonuclease protein"
    - "Single-guide [[RNA]] (sgRNA)"
  Target Prerequisite: "Protospacer Adjacent Motif (PAM, 5'-NGG-3')"
  Landmark Paper: "Jinek et al., Science (June 2012)"
  Nobel Prize: "2020 [[Nobel Prize in Chemistry]] ([[Emmanuelle Charpentier]] & [[Jennifer Doudna]])"
  First Approved Therapy: "Casgevy (exagamglogene autotemcel), FDA Dec 2023"
references:
  - title: "Nucleotide sequence of the iap gene, responsible for alkaline phosphatase isozyme conversion in Escherichia coli"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC213968/"
    date: "1987-12-01"
    publisher: "Journal of Bacteriology (Ishino et al.)"
  - title: "CRISPR Provides Acquired Resistance Against Viruses in Prokaryotes"
    url: "https://pubmed.ncbi.nlm.nih.gov/17379808/"
    date: "2007-03-23"
    publisher: "Science (Barrangou et al.)"
  - title: "A Programmable Dual-RNA-Guided DNA Endonuclease in Adaptive Bacterial Immunity"
    url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    date: "2012-06-28"
    publisher: "Science (Jinek, Chylinski, Fonfara, Hauer, Doudna & Charpentier)"
  - title: "Multiplex Genome Engineering Using CRISPR/Cas Systems"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3795411/"
    date: "2013-01-03"
    publisher: "Science (Cong et al.)"
  - title: "The Nobel Prize in Chemistry 2020 — Press Release: Genetic scissors"
    url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    date: "2020-10-07"
    publisher: "The Royal Swedish Academy of Sciences"
  - title: "FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease"
    url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease"
    date: "2023-12-08"
    publisher: "U.S. Food and Drug Administration"
  - title: "Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage"
    url: "https://www.nature.com/articles/nature17946"
    date: "2016-04-20"
    publisher: "Nature (Komor et al.)"
  - title: "Search-and-replace genome editing without double-strand breaks or donor DNA"
    url: "https://www.nature.com/articles/s41586-019-1711-4"
    date: "2019-10-21"
    publisher: "Nature (Anzalone et al.)"
  - title: "Repurposing CRISPR as an RNA-Guided Platform for Sequence-Specific Control of Gene Expression"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3664290/"
    date: "2013-02-28"
    publisher: "Cell (Qi et al.)"
  - title: "Human Genome Editing: Recommendations"
    url: "https://www.who.int/publications/i/item/9789240030381"
    date: "2021-07-12"
    publisher: "World Health Organization"
---

**CRISPR-Cas9** (Clustered Regularly Interspaced Short Palindromic Repeats and CRISPR-associated protein 9) is a programmable molecular [[Genome editing|genome-editing]] system adapted from a natural immune defense mechanism in [[Bacteria|bacteria]] and [[Archaea|archaea]]. By pairing the [[DNA]]-cutting enzyme **[[Cas9]]** with a short synthetic [[RNA|guide RNA]] sequence, researchers can direct targeted double-strand breaks at chosen sites within a genome.

Demonstrated as a programmable DNA-cleavage tool in 2012 and adapted to eukaryotic cells in 2013, CRISPR-Cas9 significantly reduced the cost and design complexity of genetic engineering compared with earlier protein-based nucleases. Its developers [[Emmanuelle Charpentier]] and [[Jennifer Doudna]] received the 2020 [[Nobel Prize in Chemistry]], and in December 2023 the U.S. Food and Drug Administration approved Casgevy as the first clinical therapy utilizing CRISPR-Cas9 editing.

## Origins

The unusual pattern of repeated DNA sequences separated by short variable "spacer" segments was first documented in *[[Escherichia coli]]* in 1987 by Yoshizumi Ishino and colleagues, though its biological function was unknown at the time.[1] Subsequent genomic sequencing identified similar arrays across diverse bacteria and archaea.[2]

### Bacterial immunity

In 2007, Rodolphe Barrangou, Philippe Horvath, and collaborators working with the dairy bacterium *Streptococcus thermophilus* experimentally demonstrated that CRISPR loci operate as a prokaryotic adaptive immune system.[2] When invaded by a [[Bacteriophage|bacteriophage]], surviving bacteria integrate short fragments of viral DNA as new spacers within their CRISPR array; transcribed into guide RNAs, these spacers direct CRISPR-associated (Cas) proteins to recognize and cleave matching viral nucleic acids during subsequent infections.[2]

## Mechanism

Earlier engineered nucleases such as [[Zinc-finger nuclease|zinc-finger nucleases]] (ZFNs) and [[TALEN|TALENs]] required designing a custom DNA-binding protein for each new genomic target.[3][4] CRISPR-Cas9 separates DNA recognition from enzymatic cleavage, allowing retargeting by changing only a roughly 20-nucleotide RNA sequence.[3][4]

### Targeting

In the widely used *[[Streptococcus pyogenes]]* system (`SpCas9`), two native RNA components—a target-complementary **crRNA** and a structural **tracrRNA**—can be fused into a single synthetic **single-guide RNA (sgRNA)**.[3] Before unwinding genomic DNA to check for complementarity with the sgRNA, Cas9 requires an adjacent short motif known as a **Protospacer Adjacent Motif (PAM)**, which for `SpCas9` is `5'-NGG-3'`.[3] Requiring a PAM prevents bacterial Cas9 from cleaving its own archived CRISPR locus.[3]

Upon PAM recognition and RNA–DNA base pairing, Cas9's two catalytic domains—**HNH** and **RuvC**—cleave the complementary and non-complementary DNA strands respectively, producing a blunt double-strand break three base pairs upstream of the PAM.[3]

### DNA repair

Once Cas9 introduces the targeted break, the host cell's own repair machinery carries out the genetic edit.[4] Most commonly, **[[Non-homologous end joining]]** (NHEJ) stitches the broken ends back together directly, a fast process prone to small insertions or deletions ("indels") that disrupt a gene's reading frame and produce a knockout.[4] When researchers supply a matching donor DNA template, the cell can instead engage **[[Homology-directed repair]]** (HDR), copying the supplied sequence across the break to make precise corrections or targeted insertions.[4]

## Discovery

In June 2012, Martin Jinek, Krzysztof Chylinski, Ines Fonfara, Michael Hauer, Jennifer A. Doudna, and Emmanuelle Charpentier reported in *Science* that `SpCas9` programmed with a chimeric single-guide RNA could cleave purified DNA at programmable sites *in vitro*.[3] In January 2013, [[Feng Zhang]]'s team at the Broad Institute—alongside independent work by [[George Church]]'s group at Harvard—demonstrated multiplexed CRISPR-Cas9 genome editing in live human and mouse cells.[4]

> "This technology has had a revolutionary impact on the life sciences, is contributing to new cancer therapies and may make the dream of curing inherited diseases come true." — Nobel Committee for Chemistry (October 7, 2020).[5]

In October 2020, the Royal Swedish Academy of Sciences awarded Emmanuelle Charpentier and Jennifer A. Doudna the Nobel Prize in Chemistry for developing the CRISPR-Cas9 genome-editing method.[5]

## Applications

CRISPR-Cas9 is widely used in basic biological research for genome-wide knockout screens and animal disease models, as well as in plant breeding to introduce traits such as pest resistance or drought tolerance.[5]

### Clinical approval

On December 8, 2023, the U.S. Food and Drug Administration approved **Casgevy** (exagamglogene autotemcel, developed by Vertex Pharmaceuticals and CRISPR Therapeutics) for patients aged 12 and older with [[Sickle cell disease|sickle cell disease]] experiencing recurrent vaso-occlusive crises—the first FDA-approved therapy based on CRISPR-Cas9.[6] In the procedure, a patient's hematopoietic stem cells are edited *ex vivo* with CRISPR-Cas9 to increase fetal hemoglobin production and then reinfused following myeloablative conditioning.[6]

## Related platforms

Because standard Cas9 double-strand breaks can occasionally trigger unintended insertions, deletions, or structural rearrangements, later work paired catalytically modified Cas9 variants—either single-strand "nickases" or catalytically inactive `dCas9`—with additional enzymes to edit or regulate genes more selectively.[7][8][9]

In 2013, Lei S. Qi and colleagues showed that `dCas9` could reversibly repress gene transcription (`CRISPRi`) by blocking RNA polymerase without altering the underlying DNA sequence.[9] In 2016, Alexis Komor, [[David R. Liu|David Liu]], and collaborators introduced **[[Base editing|base editing]]**, fusing a Cas9 nickase with a cytidine deaminase to convert individual DNA base pairs directly without severing both strands.[7] Three years later, Andrew Anzalone, David Liu, and colleagues reported **[[Prime editing|prime editing]]**, coupling a Cas9 nickase to an engineered reverse transcriptase and a prime-editing guide RNA (`pegRNA`) to write targeted substitutions, insertions, and deletions without double-strand breaks or donor DNA templates.[8]

## Ethics

The relative ease of CRISPR-Cas9 editing has prompted international policy frameworks distinguishing **somatic gene editing** (non-heritable edits restricted to a single patient's tissues) from **heritable germline editing** (changes made to embryos, eggs, or sperm that pass to future generations).[6][10] In July 2021, a [[World Health Organization]] expert advisory committee issued governance recommendations emphasizing clinical oversight, transparency registries, equitable access, and strict caution against clinical heritable genome editing until safety, efficacy, and ethical prerequisites are resolved.[10]
