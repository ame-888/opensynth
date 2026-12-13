---
title: "Deep learning"
slug: "deep-learning"
summary: "An overview of deep learning, a subfield of machine learning using multi-layer artificial neural networks to learn hierarchical data representations across computer vision, language modeling, and scientific discovery."
category: "Technology & Computing"
subcategory: "Artificial Intelligence"
quality: "Monograph"
notability: "Cornerstone"
lastUpdated: "2026-12-13"
tags: ["Deep Learning", "Artificial Intelligence", "Neural Networks", "Machine Learning"]
featured: false
verificationStatus: "AI-Drafted"
infobox:
  title: "Deep learning"
  subtitle: "Multi-layer neural representation learning"
  image: "/images/articles/deep-neural-network.png"
  imageAlt: "Schematic diagram of a deep neural network showing an input layer, multiple hidden layers, and an output layer"
  caption: "Architecture of a deep neural network linking an input layer through multiple hidden processing layers to an output layer"
  imageCredit: "BrunelloN (CC BY-SA 4.0)"
  imageSource: "https://commons.wikimedia.org/wiki/File:Example_of_a_deep_neural_network.png"
  facts:
    - label: "Parent field"
      value: "[[Machine learning]], [[Artificial intelligence]]"
    - label: "Core mechanism"
      value: "Multi-layer [[Neural network|neural networks]]"
    - label: "Primary training method"
      value: "Backpropagation and gradient descent"
    - label: "Key architectures"
      value: "CNNs, RNNs, [[Transformer (deep learning)|Transformers]], diffusion models"
    - label: "Major honors"
      value: "2018 ACM A.M. Turing Award; 2024 Nobel Prize in Physics"
references:
  - title: "Deep learning"
    url: "https://www.cs.toronto.edu/~hinton/absps/NatureDeepReview.pdf"
    publisher: "Nature (hosted by University of Toronto)"
    date: "2015-05-28"
  - title: "Deep Learning"
    url: "https://www.deeplearningbook.org/"
    publisher: "MIT Press"
    date: "2016"
  - title: "Deep Learning: A Comprehensive Overview on Techniques, Taxonomy, Applications and Research Directions"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8372231/"
    publisher: "SN Computer Science (PMC)"
    date: "2021-08-18"
  - title: "An Introductory Review of Deep Learning for Prediction Models With Big Data"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7861305/"
    publisher: "Frontiers in Artificial Intelligence (PMC)"
    date: "2020-02-28"
  - title: "Modern CNNs for IoT Based Farms"
    url: "https://arxiv.org/html/1907.07772v1"
    publisher: "arXiv"
    date: "2019-07-15"
  - title: "ImageNet Classification with Deep Convolutional Neural Networks"
    url: "https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
    publisher: "Advances in Neural Information Processing Systems"
    date: "2012"
  - title: "Deep Residual Learning for Image Recognition"
    url: "https://arxiv.org/abs/1512.03385"
    publisher: "arXiv"
    date: "2015-12-10"
  - title: "Attention Is All You Need"
    url: "https://arxiv.org/abs/1706.03762"
    publisher: "arXiv"
    date: "2017-06-12"
  - title: "Scaling Laws for Neural Language Models"
    url: "https://arxiv.org/abs/2001.08361"
    publisher: "arXiv"
    date: "2020-01-23"
  - title: "Generative Adversarial Networks"
    url: "https://arxiv.org/abs/1406.2661"
    publisher: "arXiv"
    date: "2014-06-10"
  - title: "Denoising Diffusion Probabilistic Models"
    url: "https://arxiv.org/abs/2006.11239"
    publisher: "arXiv"
    date: "2020-06-19"
  - title: "Yoshua Bengio"
    url: "https://mila.quebec/en/directory/yoshua-bengio"
    publisher: "Mila – Quebec Artificial Intelligence Institute"
    date: "2023"
  - title: "Press release: The Nobel Prize in Physics 2024"
    url: "https://www.nobelprize.org/prizes/physics/2024/press-release/"
    publisher: "Nobel Prize Outreach"
    date: "2024-10-08"
  - title: "Press release: The Nobel Prize in Chemistry 2024"
    url: "https://www.nobelprize.org/prizes/chemistry/2024/press-release/"
    publisher: "Nobel Prize Outreach"
    date: "2024-10-09"
---

**Deep learning** is a subfield of machine learning and [[Artificial intelligence|artificial intelligence]] that uses artificial [[Neural network|neural networks]] composed of multiple processing layers to learn hierarchical representations directly from data. Whereas conventional machine learning algorithms typically rely on domain experts to engineer task-specific input features manually, deep architectures automatically transform raw inputs—such as pixel arrays, audio waveforms, or text sequences—into progressively abstract internal representations suited for classification, prediction, or synthesis.

Driven by advances in optimization algorithms, large labeled and unlabeled datasets, and massively parallel graphics processing unit (GPU) hardware, deep learning shifted from an academic niche in the 2000s to the dominant paradigm in modern computing. Architectures such as convolutional neural networks, recurrent networks, generative diffusion models, and [[Transformer (deep learning)|Transformers]] now underpin computer vision, speech recognition, [[Large language model|large language models]], autonomous robotics, and scientific breakthroughs in structural biology.

## Core principles

In a deep neural network, interconnected computational nodes—often termed artificial neurons—are arranged in sequential layers linking an input layer through several hidden layers to an output layer.[2][3] Each neuron computes a weighted sum of inputs from preceding layers, adds a bias term, and applies a non-linear activation function such as a rectified linear unit (ReLU), hyperbolic tangent, sigmoid, or softmax function.[1][3] Stacking multiple non-linear layers lets a network build compositional features from simpler parts: in visual recognition, early layers detect basic edges, intermediate layers combine edges into motifs, and deeper layers assemble parts into recognizable objects.[1][2]

Deep networks learn their internal weights through optimization rather than explicit step-by-step rules.[1][3] In supervised, unsupervised, or hybrid training regimes, the network compares its outputs against an objective function and uses backpropagation—repeated application of the calculus chain rule—to compute error gradients backward across every layer.[1][3] Optimizers such as stochastic gradient descent or Adaptive Moment Estimation (Adam) then adjust weights iteratively to minimize error.[1][3] Because deep models often contain millions or billions of tunable parameters, their performance scales strongly with dataset size and relies heavily on GPU-accelerated tensor operations.[3][9] Although training large networks demands substantial time and compute, forward-pass inference at deployment is typically rapid, even as the internal decision logic of deep models remains difficult for humans to interpret.[3]

## Historical development

Deep learning traces its mathematical lineage to early mid-twentieth-century models of artificial neurons and associative learning, evolving through cycles of skepticism and breakthrough into modern large-scale systems.[4]

### Early networks and backpropagation

Conceptual foundations began with Warren McCulloch and Walter Pitts's 1943 threshold neuron model and Frank Rosenblatt's 1957 perceptron.[4] Interest waned after Marvin Minsky and Seymour Papert demonstrated in 1969 that single-layer perceptrons could not solve non-linearly separable tasks such as exclusive-OR, and researchers lacked reliable techniques to train hidden layers.[4] Important conceptual precursors emerged during the 1970s and 1980s, including Kunihiko Fukushima's hierarchical Neocognitron for visual pattern recognition (1980), John Hopfield's physics-inspired associative Hopfield network (1982), and Geoffrey Hinton and Terrence Sejnowski's stochastic Boltzmann machine.[4][13]

Multilayer training gained practical momentum in 1986 when David Rumelhart, Geoffrey Hinton, and Ronald Williams popularized error backpropagation across hidden units.[1][4] Shortly afterward, Yann LeCun demonstrated convolutional neural networks capable of recognizing handwritten digits directly from pixel grids, while researchers including Yoshua Bengio combined neural models with probabilistic sequence and word-embedding techniques.[1] Even as support vector machines and decision-tree ensembles eclipsed neural approaches during the late 1990s and early 2000s, a small community anchored by Hinton, LeCun, and Bengio—rebranding multilayer neural training as "deep learning" in 2006—kept the paradigm advancing through unsupervised pre-training and architectural refinements.[1][3]

### ImageNet breakthrough and scaling

Modern deep learning surged in 2012 when Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton trained AlexNet, an eight-layer convolutional architecture using ReLU activations, GPU parallelism, and dropout regularization on over a million ImageNet photographs.[5][6] AlexNet slashed the ImageNet Large Scale Visual Recognition Challenge top-5 error rate from 26.2 percent to 15.3 percent, catalyzing rapid adoption across industry and academia.[5] Subsequent vision models encountered accuracy degradation when networks grew very deep until Kaiming He and colleagues introduced deep residual networks (ResNet) in 2015, adding shortcut skip connections that enabled a 152-layer ensemble to achieve 3.57 percent error on ImageNet.[5][7]

Sequence processing underwent an equally transformative shift in 2017 when Ashish Vaswani and collaborators introduced the Transformer, dispensing with sequential recurrence entirely in favor of self-[[Attention (machine learning)|attention]] mechanisms that process sequences in parallel.[8] Trained across massive web-scale text corpora using software frameworks such as PyTorch and TensorFlow, Transformer-based models demonstrated smooth empirical power-law scaling: prediction loss fell predictably over orders of magnitude as compute budgets, training datasets, and parameter counts grew together.[3][9]

## Major architectures

Practitioners group deep learning models broadly into discriminative architectures optimized for prediction and classification, and generative or hybrid architectures designed to capture underlying data distributions.[3]

### Discriminative and sequence models

Feedforward multilayer perceptrons connect every unit in one layer to the next and remain foundational building blocks for tabular modeling and classification heads.[2][3] For grid-structured spatial data such as photographs, medical scans, and spectrograms, convolutional neural networks replace dense connections with sliding local filters, weight sharing, and subsampling or pooling layers, preserving translation invariance while reducing parameter counts.[1][5]

Sequential inputs—including speech, natural language, and time series—were historically modeled with recurrent neural networks (RNNs) that maintained hidden state vectors across time steps.[1][3] Because standard RNNs struggled to retain long-range dependencies and resisted parallel hardware execution, Transformers largely superseded them in language modeling, speech processing, and multimodal tasks by computing direct pairwise attention across entire input contexts.[1][8]

### Generative deep models

Generative models learn probability distributions over complex data so they can synthesize realistic new images, audio, text, or molecules.[2][3] Autoencoders compress inputs into low-dimensional latent bottlenecks and reconstruct them, supporting denoising, anomaly detection, and representation learning.[2][3] In 2014, Ian Goodfellow and colleagues introduced generative adversarial networks (GANs), pitting a generator network against a discriminator network in a zero-sum minimax game to produce sharp synthetic samples without explicit Markov chain sampling.[10]

Diffusion models subsequently became a dominant approach for high-fidelity visual and scientific synthesis.[11] Formalized by Jonathan Ho, Ajay Jain, and Pieter Abbeel in 2020, denoising diffusion probabilistic models learn to reverse a gradual Gaussian noising process step by step using variational bounds connected to score matching, achieving state-of-the-art image generation benchmarks such as a Fréchet Inception Distance of 3.17 on CIFAR-10.[11]

## Applications and scientific recognition

Deep learning powers ubiquitous consumer and industrial technologies, including real-time speech transcription, machine translation, web search, autonomous navigation, fraud detection, medical image diagnostics, and strategic game-playing engines in [[Chess|chess]] and [[Go (board game)|Go]].[1][3] In the natural sciences, deep architectures have dramatically accelerated simulation and discovery; notably, DeepMind's AlphaFold2 solved the fifty-year challenge of predicting three-dimensional protein structures from amino acid sequences across roughly 200 million known proteins, supporting research in antibiotic resistance and plastic-degrading [[Enzyme|enzymes]].[14]

The field's impact has earned top international scientific honors. Yoshua Bengio, Geoffrey Hinton, and Yann LeCun shared the 2018 ACM A.M. Turing Award for their conceptual and engineering breakthroughs in deep neural networks.[12] In 2024, the Nobel Committee awarded the Nobel Prize in Physics to John Hopfield and Geoffrey Hinton for foundational discoveries enabling machine learning with artificial neural networks, and awarded half of the [[Nobel Prize in Chemistry]] to Demis Hassabis and John Jumper alongside David Baker for protein structure prediction and computational protein design.[13][14] Alongside these achievements, researchers continue to investigate open challenges surrounding model interpretability, energy and compute sustainability, data bias, and AI safety.[3][12]
