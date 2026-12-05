---
title: "Cas9"
slug: "cas9"
summary: "Cas9 is a bacterial RNA-guided DNA endonuclease enzyme in Type II CRISPR immune systems that introduces site-specific double-strand breaks and serves as a foundational tool for genome editing."
category: "Science & Nature"
subcategory: "Biology & Genetics"
quality: "Opus"
notability: "Touchstone"
tags:
  - "molecular-biology"
  - "enzymes"
  - "crispr"
  - "genome-editing"
  - "structural-biology"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Class 2 Type II CRISPR-associated RNA-guided DNA endonuclease"
  image: "/images/articles/cas9-pdb-4oo8.png"
  imageAlt: "Ribbon diagram of Streptococcus pyogenes Cas9 bound to guide RNA and target DNA (PDB 4OO8)"
  caption: "Crystal structure of *Streptococcus pyogenes* Cas9 (SpCas9) in complex with single-guide RNA (purple) and target DNA (blue), showing the REC lobe (tan) and NUC lobe (red), PDB ID 4OO8."
  Organism: "*[[Streptococcus pyogenes]]* (canonical SpCas9)"
  Classification: "Type II CRISPR-Cas endonuclease (formerly Csn1)"
  Length: "1,368 amino acids (SpCas9)"
  Active Sites: "HNH domain (His840) and RuvC domain (Asp10)"
  PAM Sequence: "5'-NGG-3' (canonical SpCas9)"
  Key Discoverers: "[[Emmanuelle Charpentier]], [[Jennifer Doudna]]"
references:
  - title: "CRISPR RNA maturation by trans-encoded small RNA and host factor RNase III"
    url: "https://pubmed.ncbi.nlm.nih.gov/21455174/"
    date: "2011-03-31"
    publisher: "Nature"
  - title: "A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity"
    url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    date: "2012-08-17"
    publisher: "Science"
  - title: "Structures of Cas9 Endonucleases Reveal RNA-Mediated Conformational Activation"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4184034/"
    date: "2014-03-14"
    publisher: "Science"
  - title: "Crystal Structure of Cas9 in Complex with Guide RNA and Target DNA"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4139937/"
    date: "2014-02-27"
    publisher: "Cell"
  - title: "PDB 4UN3: Crystal structure of Streptococcus pyogenes Cas9 in complex with sgRNA and target DNA containing a 5'-NGG-3' PAM"
    url: "https://www.rcsb.org/structure/4un3"
    date: "2014-07-23"
    publisher: "RCSB Protein Data Bank"
  - title: "Overview of CRISPR-Cas9 Biology"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5738243/"
    date: "2016-12-01"
    publisher: "Cold Spring Harbor Perspectives in Biology"
  - title: "Editor's cut: DNA cleavage by CRISPR RNA-guided nucleases Cas9 and Cas12a"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7054755/"
    date: "2019-12-24"
    publisher: "Trends in Biochemical Sciences"
  - title: "A Review on the Mechanism and Applications of CRISPR/Cas9"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9512960/"
    date: "2022-09-27"
    publisher: "Cureus"
  - title: "The Nobel Prize in Chemistry 2020: Press release"
    url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    date: "2020-10-07"
    publisher: "The Royal Swedish Academy of Sciences"
  - title: "In vivo genome editing using Staphylococcus aureus Cas9"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4393360/"
    date: "2015-04-09"
    publisher: "Nature"
  - title: "Rationally engineered Cas9 nucleases with improved specificity"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4714946/"
    date: "2016-01-01"
    publisher: "Science"
  - title: "High-fidelity CRISPR-Cas9 nucleases with no detectable genome-wide off-target effects"
    url: "https://pubmed.ncbi.nlm.nih.gov/26735016/"
    date: "2016-01-28"
    publisher: "Nature"
  - title: "Unconstrained Genome Targeting with near-PAMless Engineered CRISPR-Cas9 Variants"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7297043/"
    date: "2020-03-26"
    publisher: "Science"
---

**Cas9** (CRISPR-associated protein 9, formerly **Csn1**) is an [[RNA]]-guided DNA endonuclease enzyme that forms the catalytic effector of Type II adaptive immune systems in bacteria, notably *[[Streptococcus pyogenes]]*. In nature, Cas9 binds small RNA molecules derived from viral sequences and cleaves matching foreign DNA by generating a targeted double-strand break.

Because its sequence specificity depends on base pairing with a replaceable RNA guide rather than engineered protein motifs, *S. pyogenes* Cas9 (`SpCas9`) became the primary enzyme powering [[CRISPR-Cas9]] genome editing after work by [[Emmanuelle Charpentier]], [[Jennifer Doudna]], and colleagues in 2012. High-resolution structural studies later mapped its two-lobed architecture and enabled engineered nickases, catalytically inactive variants, compact bacterial orthologs, high-fidelity mutants, and enzymes with relaxed targeting constraints.

## Discovery

Type II CRISPR-Cas systems defend bacteria against invading bacteriophages and plasmids using a single multidomain effector protein rather than a multi-subunit cascade.[6] In 2011, Elitza Deltcheva, Jörg Vogel, Emmanuelle Charpentier, and colleagues demonstrated that *Streptococcus pyogenes* produces a trans-activating CRISPR RNA (`tracrRNA`) encoded adjacent to its CRISPR locus.[1] The `tracrRNA` base-pairs with precursor CRISPR RNA (`crRNA`) repeats and recruits host RNase III and the Cas9 protein (then known as `Csn1`) to process the guide duplex.[1]

In 2012, Martin Jinek, Krzysztof Chylinski, Ines Fonfara, Michael Hauer, Jennifer Doudna, and Charpentier reconstituted purified *S. pyogenes* Cas9 (`SpCas9`) *in vitro* and established that the dual `tracrRNA`:`crRNA` structure directs sequence-specific cleavage of double-stranded DNA.[2] They further showed that fusing the two RNAs into a single synthetic chimera—called a single-guide RNA (`sgRNA`)—retained full programming activity, allowing Cas9 to be redirected simply by changing the 20-nucleotide targeting sequence at the 5' end of the RNA.[2][8] In 2020, the Royal Swedish Academy of Sciences awarded Charpentier and Doudna the Nobel Prize in Chemistry for the development of this genome-editing method.[9]

> "In their natural form, the scissors recognise DNA from viruses, but Charpentier and Doudna proved that they could be controlled so that they can cut any DNA molecule at a predetermined site." — The Royal Swedish Academy of Sciences, 2020 Nobel Prize in Chemistry announcement[9]

## Structure

X-ray crystallography and cryo-electron microscopy resolved the molecular organization of Cas9 both alone (`apo-Cas9`) and in ternary complexes with RNA and target DNA.[3][4] Canonical `SpCas9` consists of 1,368 amino acids arranged into two distinct lobes that enclose a positively charged central groove accommodating the RNA–DNA heteroduplex.[4]

The **recognition (REC) lobe** is largely alpha-helical and mediates contact with both the guide RNA and the target DNA helix, linked to the rest of the protein through an arginine-rich bridge helix.[3][4] The **nuclease (NUC) lobe** contains three conserved sequence motifs that assemble the **RuvC** nuclease domain, an embedded **HNH** nuclease domain, and a carboxyl-terminal **PAM-interacting (PI)** domain responsible for recognizing foreign DNA motifs.[3][4]

Structural comparisons revealed that `apo-Cas9` adopts an autoinhibited, inactive conformation in which the DNA-recognition site is disordered.[3] Binding of the guide RNA—particularly its conserved repeat:anti-repeat stem-loop region—triggers a substantial conformational rearrangement that pre-orders the enzyme into an active surveillance state ready to interrogate double-stranded DNA.[3][4]

## Mechanism

Target search and cleavage proceed through a coordinated sequence of motif recognition, DNA unwinding, and concerted strand scission.[7][8] Before unwinding the double helix, the PI domain scans DNA for a short **protospacer adjacent motif (PAM)**—`5'-NGG-3'` in canonical *S. pyogenes* Cas9, positioned immediately 3' to the target sequence on the non-complementary strand.[3][5][7]

Binding to a matching PAM initiates local melting of the adjacent duplex, allowing the 20-nucleotide guide segment of the `sgRNA` to test complementarity along the target strand starting from the PAM-proximal "seed" region and extending outward to form an R-loop.[7][8] Once sufficient RNA–DNA base pairing stabilizes the active conformation of both catalytic domains, the HNH domain (centered on His840) cuts the target strand complementary to the guide RNA, while the RuvC domain (centered on Asp10) cuts the displaced non-target strand.[4][8] Both cuts fall three base pairs upstream of the PAM, leaving a blunt-ended double-strand break.[3][8]

## Variants

Crystal structures of `SpCas9` bound to nucleic acids guided the rational mutagenesis of catalytic residues, DNA-contacting grooves, and PAM-recognition loops to expand versatility and specificity.[4][11][13] Separating DNA binding from cleavage immediately unlocked non-destructive tools: disabling both catalytic residues (`D10A` in RuvC and `H840A` in HNH) produces catalytically inactive `dCas9`, which binds target loci without cutting and can carry transcriptional activators or repressors to tune gene expression.[3][4] Mutating only one catalytic site instead yields a strand-specific nickase (`nCas9`) suited to paired nicking and precision editing platforms.[2][4]

To widen targeting range and improve therapeutic delivery, researchers also turned to natural bacterial diversity and structure-guided protein engineering.[10][11] Because the 4.1-kilobase coding sequence of `SpCas9` approaches the packaging limit of adeno-associated virus (AAV) vectors, Fei Ann Ran and colleagues characterized the *Staphylococcus aureus* ortholog `SaCas9` in 2015—more than a kilobase shorter, allowing both the nuclease and its `sgRNA` to fit inside a single AAV vector for *in vivo* delivery.[10] Parallel efforts in 2016 yielded high-specificity mutants including `eSpCas9(1.1)`, which neutralizes positive charges along the non-target groove, and `SpCas9-HF1`, which weakens nonspecific protein–DNA contacts so mismatched off-target sites dissociate before cleavage.[11][12] In 2020, Russell Walton and co-authors engineered the `SpG` (recognizing `NGN`) and near-PAMless `SpRY` (targeting `NRN` and `NYN`) variants of `SpCas9`, lifting the strict `5'-NGG-3'` PAM constraint to reach previously inaccessible disease-associated loci.[13]
