---
title: "Transformer (deep learning)"
slug: "transformer-deep-learning"
summary: "Deep learning neural network architecture introduced by Google researchers in 2017 that relies on self-attention mechanisms rather than recurrence, forming the foundation of modern large language and multimodal models."
category: "Technology & Computing"
subcategory: "Artificial Intelligence"
quality: "Monograph"
notability: "Landmark"
tags:
  - "Deep Learning"
  - "Neural Networks"
  - "Natural Language Processing"
  - "Machine Learning"
  - "Self-Attention"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Deep learning architecture"
  image: "/images/articles/transformer-deep-learning.png"
  imageAlt: "Architecture diagram of the original encoder-decoder Transformer model showing multi-head attention, feed-forward layers, and positional encodings"
  caption: "Diagram of the original encoder-decoder Transformer architecture from Vaswani et al. (2017), showing stacked self-attention and feed-forward sublayers (Wikimedia Commons)."
  Introduced: "June 12, 2017"
  Creators: "Ashish Vaswani et al. (Google Brain and Google Research)"
  Foundational Paper: "\"Attention Is All You Need\""
  Core Mechanism: "Scaled dot-product multi-head self-attention"
  Primary Variants:
    - "Encoder-decoder"
    - "Encoder-only (e.g., BERT)"
    - "Decoder-only (e.g., GPT)"
references:
  - title: "Attention Is All You Need"
    url: "https://arxiv.org/abs/1706.03762"
    date: "2017-06-12"
    publisher: "arXiv (Ashish Vaswani et al.)"
  - title: "Neural Machine Translation by Jointly Learning to Align and Translate"
    url: "https://arxiv.org/abs/1409.0473"
    date: "2014-09-01"
    publisher: "arXiv (Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio)"
  - title: "Transformer: A Novel Neural Network Architecture for Language Understanding"
    url: "https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/"
    date: "2017-08-31"
    publisher: "Google Research"
  - title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding"
    url: "https://arxiv.org/abs/1810.04805"
    date: "2018-10-11"
    publisher: "arXiv (Jacob Devlin et al.)"
  - title: "Language Models are Few-Shot Learners"
    url: "https://arxiv.org/abs/2005.14165"
    date: "2020-05-28"
    publisher: "arXiv (Tom B. Brown et al.)"
  - title: "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale"
    url: "https://arxiv.org/abs/2010.11929"
    date: "2020-10-22"
    publisher: "arXiv (Alexey Dosovitskiy et al.)"
  - title: "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness"
    url: "https://arxiv.org/abs/2205.14135"
    date: "2022-05-27"
    publisher: "arXiv (Tri Dao et al.)"
---

The **Transformer** is a deep learning [[Neural network|neural network]] architecture introduced in 2017 that processes sequential data entirely through an [[Attention (machine learning)|attention mechanism]], dispensing with the recurrent and convolutional layers used by earlier sequence models. By allowing every element in an input sequence to directly attend to every other element in parallel, Transformers greatly improved both training efficiency on modern accelerators and the modeling of long-range dependencies.

Originally proposed for neural machine translation in the paper "Attention Is All You Need," the architecture rapidly became the dominant foundation across natural language processing, computer vision, and scientific modeling. Scaled variants of the Transformer underpin modern [[Large language model|large language models]] as well as multimodal generative systems.

## Background

Before 2017, leading sequence transduction systems—such as machine translation and speech recognition models—relied primarily on recurrent neural networks (RNNs), including long short-term memory (LSTM) networks, or on convolutional architectures arranged in an encoder-decoder layout.[1][2] In early encoder-decoder networks, an encoder compressed an entire source sentence into a single fixed-length vector, creating an information bottleneck on long inputs.[2]

In 2014, Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio mitigated that bottleneck by introducing an additive attention mechanism that allowed a recurrent decoder to dynamically weight all encoder hidden states when generating each output token.[2] Even with attention, however, recurrent models still processed tokens strictly one step at a time, preventing parallel computation across sequence positions during training and limiting the scale of datasets and parameter counts that could be trained within practical time budgets.[1][3]

## Origins

In June 2017, eight researchers at Google Brain and Google Research—Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin—published "Attention Is All You Need," presenting the paper at the 2017 Conference on Neural Information Processing Systems (NeurIPS).[1] Their proposed Transformer eliminated recurrence and convolution altogether, relying solely on attention sublayers and position-wise feed-forward networks.[1][3]

On standard WMT 2014 machine translation benchmarks, the Transformer surpassed all previously published single models and ensembles, reaching 28.4 BLEU on English-to-German translation and a single-model score of 41.8 BLEU on English-to-French translation after training for 3.5 days on eight GPUs—a fraction of the computational cost required by competing recurrent architectures.[1][3] The authors also demonstrated that the architecture generalized beyond translation by applying it to English constituency parsing.[1]

## Architecture

The original Transformer consists of a stacked encoder and decoder, each composed of identical layers containing residual connections and layer normalization.[1] Input text is first segmented into tokens and mapped to dense vector embeddings. Because the model contains no recurrence to track sequence order inherently, sinusoidal or learned positional encodings are added to token embeddings so the network can distinguish token positions.[1]

### Self-attention

At the core of the architecture is scaled dot-product attention.[1] For each token representation, learned linear projections produce three vectors: a query, a key, and a value. Compatibility scores between a query and all keys in the sequence are computed via dot products, scaled by the inverse square root of the key dimension to keep gradients stable, and normalized with a softmax function to obtain attention weights over the value vectors.[1]

Rather than computing a single attention map, the Transformer uses **multi-head attention**, running multiple attention projections in parallel across distinct representation subspaces so the model can simultaneously track syntactic structure, coreference, and semantic relationships.[1] In the decoder, causal masking prevents any position from attending to future tokens during autoregressive training, while cross-attention layers allow the decoder to attend over the encoder's output representations.[1] Each attention sublayer is followed by a two-layer position-wise feed-forward network applied identically to every position.[1]

## Architectural variants

Although Vaswani et al. introduced an encoder-decoder model for translation, subsequent research showed that standalone halves of the architecture excel at different classes of tasks.[4][5]

### Encoder-only models

Encoder-only Transformers use unmasked bidirectional self-attention so every token attends to both preceding and following context. In October 2018, Google researchers introduced BERT (Bidirectional Encoder Representations from Transformers), pre-training a deep Transformer encoder on masked language modeling and next-sentence prediction before fine-tuning it on downstream classification, question answering, and language understanding tasks.[4]

### Decoder-only models

Decoder-only Transformers apply causal masking so each token attends only to earlier tokens and is trained to predict the next token in a sequence. This autoregressive design proved highly amenable to massive scaling: in 2020, OpenAI's GPT-3 scaled a decoder-only Transformer to 175 billion parameters, demonstrating strong few-shot performance directly from natural-language prompts without task-specific gradient updates.[5] Decoder-only Transformers subsequently became the standard backbone for conversational large language models.

## Beyond text and scaling

The generality of self-attention allowed researchers to apply Transformers well outside natural language. In October 2020, Alexey Dosovitskiy and colleagues introduced the Vision Transformer (ViT), which splits images into fixed-size patches—such as 16-by-16-pixel squares—and treats the flattened patch embeddings as a token sequence.[6] When pre-trained on large image datasets, ViT matched or exceeded convolutional neural networks on benchmarks such as ImageNet while requiring less pre-training compute.[6] Similar adaptations have extended Transformers to audio processing, video generation, robotics, and protein structure prediction.

A central computational constraint of standard self-attention is its quadratic time and memory complexity with respect to sequence length, since every token compares against every other token.[1][7] To support long context windows, researchers developed hardware-aware exact algorithms such as FlashAttention (2022), which tiles attention computations inside fast on-chip GPU SRAM to reduce memory reads and writes and accelerate training without approximation, alongside grouped-query attention, sparse attention patterns, and alternative state-space architectures.[7]
