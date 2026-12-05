---
title: "CRISPR-Cas9"
slug: "crispr-cas9"
summary: "An RNA-guided genome-editing system adapted from bacterial adaptive immunity that enables precise, programmable DNA cleavage across living organisms."
category: "Science & Technology"
tags:
  - "Genetics"
  - "Biotechnology"
  - "Molecular Biology"
  - "Nobel Prize"
  - "Medicine"
lastUpdated: "2026-12-04"
verificationStatus: "AI-Drafted · Human-Verified"
featured: true
infobox:
  subtitle: "RNA-Guided Genome-Editing System"
  image: "/images/articles/crispr-cas9.jpg"
  imageAlt: "Scientific illustration of a DNA double helix unwinding inside a slate-blue protein complex with an amber guide RNA strand pairing to one DNA strand"
  caption: "Schematic editorial illustration of an RNA-guided Cas9 endonuclease interrogating and unwinding a target DNA double helix."
  Classification: "Class 2, Type II CRISPR-Cas nuclease"
  Biological Origin: "Bacterial adaptive immunity (Streptococcus pyogenes)"
  Core Components:
    - "Cas9 endonuclease protein"
    - "Single-guide RNA (sgRNA)"
  Target Prerequisite: "Protospacer Adjacent Motif (PAM, typically 5'-NGG-3')"
  Landmark Paper: "Jinek et al., Science (June 2012)"
  Nobel Prize: "2020 Chemistry (Emmanuelle Charpentier & Jennifer Doudna)"
  First Approved Therapy: "Casgevy (exagamglogene autotemcel), FDA Dec 2023"
references:
  - title: "CRISPR Provides Acquired Resistance Against Viruses in Prokaryotes"
    url: "https://www.science.org/doi/10.1126/science.1138140"
    date: "2007-03-16"
    publisher: "Science (Barrangou et al.)"
  - title: "A Programmable Dual-RNA-Guided DNA Endonuclease in Adaptive Bacterial Immunity"
    url: "https://www.science.org/doi/10.1126/science.1225829"
    date: "2012-06-28"
    publisher: "Science (Jinek, Chylinski, Fonfara, Hauer, Doudna & Charpentier)"
  - title: "Multiplex Genome Engineering Using CRISPR/Cas Systems"
    url: "https://www.science.org/doi/10.1126/science.1231143"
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
  - title: "Search-and-replace genome editing without double-strand breaks or donor DNA"
    url: "https://www.nature.com/articles/s41586-019-1711-4"
    date: "2019-10-21"
    publisher: "Nature (Anzalone et al.)"
---

**CRISPR-Cas9** (Clustered Regularly Interspaced Short Palindromic Repeats and CRISPR-associated protein 9) is a programmable molecular genome-editing system adapted from a natural defense mechanism found in bacteria and archaea.[1][2] By pairing the DNA-cutting enzyme **Cas9** with a short synthetic RNA sequence, researchers can direct precise cuts at virtually any chosen locus in a genome.[2] Since its demonstration as a programmable tool in 2012 and adaptation to human cells in early 2013, CRISPR-Cas9 has dramatically lowered the cost, complexity, and turnaround time of genetic engineering across biomedical research, agriculture, and clinical medicine.[2][3][4]

## Biological Origins

The acronym **CRISPR** describes an unusual pattern of repeated DNA sequences separated by short variable "spacer" segments first spotted in *Escherichia coli* in 1987 and later cataloged across diverse prokaryotes. For more than a decade, the biological role of these arrays remained obscure.

### Adaptive Immunity in Bacteria

In the mid-2000s, computational analyses revealed that CRISPR spacers matched snippets of DNA from bacteriophages (viruses that infect bacteria) and mobile plasmids. In 2007, Philippe Horvath, Rodolphe Barrangou, and colleagues working with the yogurt-culture bacterium *Streptococcus thermophilus* experimentally proved that CRISPR loci function as an **adaptive immune system**: bacteria capture fragments of invading viral DNA, archive them as spacers inside the CRISPR array, and transcribe them into guide RNAs that direct Cas proteins to destroy matching viral genomes upon future infection.[1]

## Molecular Mechanism

Compared with earlier genome-editing platforms such as zinc-finger nucleases (ZFNs) and TALENs—which required engineering a new custom protein for every DNA target—CRISPR-Cas9 separates target recognition from enzymatic cutting.[2] Retargeting Cas9 requires changing only a ~20-nucleotide RNA sequence, making experiments orders of magnitude faster to design.

### Guide RNA and PAM Recognition

In the canonical *Streptococcus pyogenes* system (`SpCas9`), two native RNA molecules—a target-specific **crRNA** and a structural **tracrRNA**—can be fused into a single engineered **single-guide RNA (sgRNA)**.[2] Before Cas9 unwinds a stretch of genomic DNA to test whether it matches the sgRNA, the protein first scans for a short flanking sequence called a **Protospacer Adjacent Motif (PAM)**, which for `SpCas9` is `5'-NGG-3'`.[2] Requiring a PAM prevents bacteria from accidentally cleaving their own archived CRISPR spacer arrays.

Once Cas9 locates a PAM and confirms complementary base-pairing between the sgRNA and the target DNA strand, two distinct catalytic domains—**HNH** and **RuvC**—each sever one strand of the helix, creating a blunt double-strand break (DSB) three base pairs upstream of the PAM.[2]

### Cellular DNA Repair Pathways

CRISPR-Cas9 itself only introduces the break; the actual genetic edit is carried out by the host cell's native DNA-repair machinery.[3]

| Repair Pathway | Abbreviation | Typical Molecular Outcome | Primary Research Use |
| --- | --- | --- | --- |
| **Non-Homologous End Joining** | NHEJ | Fast re-ligation prone to small insertions or deletions (indels) | Gene knockout (disrupting a reading frame) |
| **Homology-Directed Repair** | HDR | High-fidelity templated repair using a supplied donor DNA sequence | Precise sequence correction or gene insertion |

## Landmark Discoveries

In June 2012, Martin Jinek, Emmanuelle Charpentier, Jennifer Doudna, and collaborators published a landmark study in *Science* demonstrating that `SpCas9` programmed with a chimeric single-guide RNA could cleave purified DNA at specific chosen sites *in vitro*.[2] Six months later, in January 2013, independent teams led by Feng Zhang (Broad Institute) and George Church (Harvard) demonstrated that engineered CRISPR-Cas9 systems functioned efficiently inside live eukaryotic—including human—cells, enabling multiplexed genome editing.[3]

> "This technology has had a revolutionary impact on the life sciences, is contributing to new cancer therapies and may make the dream of curing inherited diseases come true." — Nobel Committee for Chemistry, October 2020 [4]

In October 2020, Emmanuelle Charpentier and Jennifer A. Doudna were awarded the **Nobel Prize in Chemistry** for developing the CRISPR-Cas9 method of genome editing.[4]

## Applications and Clinical Milestones

CRISPR-Cas9 rapidly transformed laboratory biology by enabling genome-wide functional screens, rapid disease-model generation, and precision crop trait engineering (such as disease resistance and drought tolerance) without necessarily introducing foreign transgenes.[4]

### First Approved CRISPR Medicine

In December 2023, the U.S. Food and Drug Administration approved **Casgevy** (exagamglogene autotemcel, developed by Vertex Pharmaceuticals and CRISPR Therapeutics) for patients aged 12 and older with severe sickle cell disease—making it the first FDA-approved therapy built on CRISPR-Cas9 gene editing.[5] Rather than repairing the beta-globin mutation directly, Casgevy edits a patient's own hematopoietic stem cells *ex vivo* to disrupt the *BCL11A* erythroid enhancer, reactivating production of protective fetal hemoglobin before reinfusing the cells.[5]

## Next-Generation Editing Tools

Because conventional Cas9 double-strand breaks can trigger unintended insertions, deletions, or chromosomal rearrangements, researchers have engineered catalytically modified Cas9 variants ("nickases" or dead Cas9) fused to additional enzymes:

- **Base Editing:** Converts a single DNA base pair directly into another (for example, `C·G` to `T·A` or `A·T` to `G·C`) without generating a double-strand break.
- **Prime Editing:** Introduced by Andrew Anzalone, David Liu, and colleagues in 2019, combining a Cas9 nickase with an engineered reverse transcriptase and a prime-editing guide RNA (`pegRNA`) to perform targeted substitutions, small insertions, and deletions without double-strand breaks or donor DNA templates.[6]
- **Epigenetic & Transcriptional Modulation (`CRISPRi` / `CRISPRa`):** Uses catalytically inactive `dCas9` to turn genes down or up reversibly without altering the underlying DNA sequence.

## Bioethics and Governance

CRISPR's accessibility sparked urgent global governance discussions—particularly around **human germline editing** (heritable changes made to embryos, eggs, or sperm) versus somatic editing (non-heritable edits restricted to a single patient's tissues). While somatic clinical trials have progressed under strict regulatory oversight,[5] international scientific bodies have largely converged on moratoria or tight legal prohibitions against clinical germline editing due to unresolved safety risks such as off-target mutations, mosaicism, and lack of informed consent from future generations.
