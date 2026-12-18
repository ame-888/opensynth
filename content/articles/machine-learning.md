---
title: "Machine learning"
slug: "machine-learning"
summary: "Subfield of artificial intelligence focused on algorithms and statistical models that infer patterns from data to make predictions, generate content, or optimize decisions without explicit task-specific rules."
category: "Technology & Computing"
subcategory: "Artificial Intelligence"
quality: "Monograph"
notability: "Cornerstone"
lastUpdated: "2026-12-18"
tags:
  - "Machine Learning"
  - "Artificial Intelligence"
  - "Deep Learning"
  - "Neural Networks"
  - "Statistical Learning"
featured: false
verificationStatus: "AI-Drafted"
infobox:
  title: "Machine learning"
  subtitle: "Data-driven subfield of artificial intelligence"
  facts:
    - label: "Parent field"
      value: "Artificial intelligence; statistics; computer science"
    - label: "Core paradigms"
      value: "Supervised, unsupervised, self-supervised, semi-supervised, and reinforcement learning"
    - label: "Key pioneer"
      value: "Arthur L. Samuel (1959)"
    - label: "Major architectures"
      value: "Linear and tree models; CNNs; RNNs; LSTMs; transformers"
    - label: "Common frameworks"
      value: "PyTorch, TensorFlow, Keras, scikit-learn, XGBoost"
    - label: "Major milestones"
      value: "Backpropagation (1986); AlexNet (2012); AlphaGo (2016); AlphaFold2 (2020); 2024 Nobel Prizes"
references:
  - title: "What is Machine Learning?"
    url: "https://www.ibm.com/think/topics/machine-learning"
    publisher: "IBM"
    date: "2026-11-23"
  - title: "The History of Artificial Intelligence"
    url: "https://www.ibm.com/think/topics/history-of-artificial-intelligence"
    publisher: "IBM"
    date: "2026-08-19"
  - title: "What is Machine Learning (ML)?"
    url: "https://hai.stanford.edu/ai-definitions/what-is-machine-learning"
    publisher: "Stanford Institute for Human-Centered Artificial Intelligence"
    date: "2026"
  - title: "Machine learning, explained"
    url: "https://mitsloan.mit.edu/ideas-made-to-matter/machine-learning-explained"
    publisher: "MIT Sloan School of Management"
    date: "2021-04-21"
  - title: "Press release: The Nobel Prize in Physics 2024"
    url: "https://www.nobelprize.org/prizes/physics/2024/press-release/"
    publisher: "Nobel Prize Outreach"
    date: "2024-10-08"
  - title: "Press release: The Nobel Prize in Chemistry 2024"
    url: "https://www.nobelprize.org/prizes/chemistry/2024/press-release/"
    publisher: "Nobel Prize Outreach"
    date: "2024-10-09"
---

**Machine learning** (ML) is a subfield of [[Artificial intelligence|artificial intelligence]] that develops algorithms and statistical models capable of learning patterns from data and improving performance on a task without being explicitly programmed with fixed rules for every case. Rather than hand-coding decision trees or logic for each input, engineers train a mathematical model on empirical examples so it can generalize to unseen data during inference.

Sitting at the intersection of computer science, optimization, and statistics, machine learning underpins a broad range of modern software, including spam filtering, recommendation systems, fraud detection, voice assistants, medical diagnostics, and image recognition. Within the broader hierarchy of artificial intelligence, machine learning encompasses classical statistical methods as well as [[Deep learning|deep learning]], which relies on multi-layer [[Neural network|neural networks]] to learn hierarchical representations directly from raw text, audio, or imagery.

Since the late 2000s, increases in digital datasets, parallel graphics hardware, and training techniques have propelled machine learning from specialized pattern-recognition tools to the engine behind large-scale scientific discovery and generative systems. Its rapid adoption has also brought sustained scrutiny regarding interpretability, robustness, algorithmic bias, privacy, and governance.

## Core concepts

A machine learning workflow typically separates **training** from **evaluation** and **inference**.[1][4] During training, an algorithm adjusts internal model parameters—such as the slope and intercept weights in linear regression—to minimize errors measured by a loss function across a dataset of examples.[1] The trained model is then tested on held-out evaluation data to verify **generalization**, ensuring that it captures meaningful statistical relationships rather than memorizing training noise.[1][4]

Inputs must be translated into numerical representations suitable for mathematical optimization.[1] Classical systems rely heavily on feature engineering, where domain specialists select and transform raw attributes, whereas modern neural architectures routinely convert text, images, and other unstructured inputs into dense vector embeddings automatically.[1]

Practitioners commonly categorize machine learning applications by their functional role: descriptive models uncover structure or explain historical events, predictive models estimate future or unobserved outcomes, and prescriptive models recommend specific actions to achieve a target objective.[4]

## Learning paradigms

Machine learning methods are conventionally grouped according to the type of feedback or labeling supplied during training.[1]

### Supervised and semi-supervised learning

In supervised learning, models train on paired inputs and human-provided target labels to solve regression tasks (predicting continuous quantities) or classification tasks (assigning discrete categories).[1] Semi-supervised learning combines a smaller pool of labeled records with a much larger corpus of unlabeled data, reducing annotation costs when labeling requires scarce domain expertise.[1]

### Unsupervised and self-supervised learning

Unsupervised learning analyzes unlabeled datasets to expose latent groupings, anomalies, or compact coordinate systems.[1] Common techniques include clustering algorithms such as K-means, Gaussian mixture models (GMMs), and DBSCAN, alongside dimensionality-reduction methods including principal component analysis (PCA), linear discriminant analysis (LDA), and t-distributed stochastic neighbor embedding (t-SNE).[1]

Self-supervised learning avoids manual labeling by constructing proxy objectives directly from raw structure—such as predicting masked words or the next token in a sequence—allowing models to absorb vast text, image, or biological corpora before task-specific adaptation.[1]

### Reinforcement learning

In [[Reinforcement learning|reinforcement learning]], an agent learns to select actions inside an interactive environment by maximizing cumulative numerical rewards over time rather than imitating static labels.[1] Widely used algorithms in this paradigm include Q-learning, proximal policy optimization (PPO), and actor-critic methods, which balance exploring unfamiliar strategies against exploiting actions already known to yield high returns.[1]

## Historical development

Foundations for artificial learning emerged in the 1940s and 1950s through McCulloch and Pitts's 1943 mathematical neuron model, [[Alan Turing]]'s 1950 inquiry into machine intelligence, Minsky's 1951 SNARC hardware network, and the 1955–1956 Dartmouth research proposals that named artificial intelligence.[2] In 1957 Frank Rosenblatt introduced the Perceptron, and in 1959 Oliver Selfridge proposed the Pandemonium model for pattern recognition.[2]

The phrase *machine learning* was popularized by IBM researcher Arthur L. Samuel in his July 3, 1959 *IBM Journal of Research and Development* paper on checkers.[1] Samuel demonstrated experimentally that "a computer can be programmed so that it will learn to play a better game of checkers than can be played by the person who wrote the program," illustrating how systems could tune evaluation weights through play rather than exhaustive hand-crafted heuristics.[1]

Early enthusiasm slowed after Marvin Minsky and Seymour Papert's 1969 critique *Perceptrons* exposed limitations of single-layer networks, followed by the 1973 Lighthill report in the United Kingdom.[2] Although Bryson and Ho had outlined reverse-mode differentiation ideas in 1969, [[Backpropagation|backpropagation]] became central to multi-layer network training after Rumelhart, Hinton, and Williams popularized it in 1986.[2] Around the same period, probabilistic methods advanced through Judea Pearl's 1988 work on Bayesian networks and IBM's Candide statistical translation experiments using 2.2 million parallel sentence pairs.[2]

Sequence and vision architectures matured with Yann LeCun's 1989 convolutional neural network for ZIP code recognition and Hochreiter and Schmidhuber's 1997 long short-term memory (LSTM) networks, the same year IBM's Deep Blue defeated world [[Chess|chess]] champion Garry Kasparov using specialized search and evaluation hardware.[2] After Geoffrey Hinton's 2006 revival of deep belief training, Fei-Fei Li's 2007 ImageNet benchmark, and Raina, Madhavan, and Ng's 2009 demonstration of graphics processing units (GPUs) for neural training, deep learning achieved dramatic breakthroughs.[2] In 2012 Jeff Dean and Andrew Ng demonstrated unsupervised visual concept discovery on large image sets, while AlexNet reduced ImageNet error to 16 percent compared with a prior 25 percent benchmark.[2]

Subsequent milestones accelerated rapidly: DeepMind's AlphaGo defeated Lee Sedol four games to one at [[Go]] in 2016; the 2017 [[Transformer (deep learning)|transformer]] architecture reshaped sequence modeling through [[Attention (machine learning)|attention]] mechanisms; and in 2020 OpenAI introduced the 175-billion-parameter GPT-3 [[Large language model|large language model]] while DeepMind released AlphaFold 2 for protein structure prediction.[1][2] Public adoption expanded sharply following ChatGPT in 2022 and GPT-4 in 2023, accompanied by emerging state-space alternatives such as Mamba (2023), the European Union AI Act in 2024, and open-weight reasoning systems such as DeepSeek-R1 in 2025.[1][2]

## Architectures and tooling

Modern production machine learning relies on a spectrum of model families matched to data modality and compute budgets.[1] Tabular business and scientific datasets often favor interpretable linear models or gradient-boosted decision trees, while perceptual and sequential problems typically deploy convolutional neural networks (CNNs), recurrent neural networks (RNNs), transformers, or newer sequence models.[1]

Open-source software ecosystems standardize research and deployment. Libraries such as scikit-learn and XGBoost anchor classical tabular modeling, whereas PyTorch, TensorFlow, and Keras dominate GPU-accelerated neural network training and experimentation.[1] Operational discipline—commonly called MLOps—manages data versioning, pipeline reproducibility, and ongoing monitoring for **model drift**, in which shifts in real-world input distributions degrade accuracy after launch.[1]

## Applications and recognition

Everyday deployments span spam filters, content and product recommendation engines, fraud detection, voice assistants, computer vision, natural language processing, time-series forecasting, and image generation.[1][3] In scientific research, machine learning has accelerated structural biology, physics simulations, and materials screening.[6]

The field's foundational impact received historic scientific recognition in October 2024.[2] John J. Hopfield and Geoffrey Hinton shared the 2024 Nobel Prize in Physics (11 million Swedish kronor) for foundational discoveries and inventions enabling machine learning with artificial neural networks, drawing on statistical physics through Hopfield networks and Boltzmann machines.[5] One day later, the 2024 Nobel Prize in Chemistry honored David Baker alongside Demis Hassabis and John Jumper, recognizing AlphaFold2's 2020 breakthrough in predicting structures for roughly 200 million proteins—a tool subsequently used by more than two million researchers across 190 countries.[6]

## Limitations and governance

Despite high benchmark accuracy, statistical learning systems remain vulnerable to spurious correlations, distribution shifts, and adversarial manipulation.[4] MIT Sloan reporting notes documented failures in which medical imaging models latched onto older X-ray machines associated with sicker patients rather than actual tuberculosis pathology, as well as vision models misclassifying slightly perturbed images of dogs as ostriches.[4]

Complexity also creates an interpretability challenge: deep neural architectures with millions or billions of interacting parameters often act as opaque "black boxes," complicating accountability in high-stakes domains such as medicine, lending, and criminal justice.[4] Scholars and advocacy groups such as the Algorithmic Justice League have likewise highlighted how biased or unrepresentative training datasets can reproduce inequitable outcomes.[4] In response, researchers, standards bodies, and regulators—exemplified by the 2024 EU AI Act—have sought stronger auditing, transparency, fairness evaluation, and safety governance across the model lifecycle.[2][4]
