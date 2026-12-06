---
title: "Large language model"
slug: "large-language-model"
summary: "A large language model is a language model trained with many parameters and a large corpus of data. Models of this kind are used for tasks such as generating text, completing code and answering questions."
category: "Technology & Computing"
subcategory: "Artificial Intelligence"
quality: "Primer"
notability: "Landmark"
tags:
  - "Artificial Intelligence"
  - "Machine Learning"
  - "Natural Language Processing"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Language model"
  Common architecture: "[[Transformer (deep learning)|Transformer]]"
  Common training task: "Token prediction"
references:
  - title: "nanoGPT: Training transformer language models"
    url: "https://github.com/karpathy/nanoGPT/blob/3adf61e154c3fe3fca428ad6bc3818b27a3b8291/README.md"
    date: "2025-11-12"
    publisher: "Andrej Karpathy"
  - title: "GPT-2 model implementation"
    url: "https://github.com/huggingface/transformers/blob/fbdb715c41eba47b8e507e3688f55a375be27b0e/src/transformers/models/gpt2/modeling_gpt2.py"
    date: "2026-12-05"
    publisher: "Hugging Face"
---

A **large language model** is a language model trained with many parameters and a large corpus of data. Models of this kind are used for tasks such as generating text, completing code and answering questions.

## Training

Text is broken into tokens, such as whole words or portions of words. In a common training setup, a model learns to assign probabilities to the next token conditioned on preceding tokens. GPT-style models use a [[Transformer (deep learning)|transformer]] with causal attention to enforce that ordering during training.[1][2]

## Generation

A model generates a continuation by selecting a token from its predictions and using that token as part of the context for the next prediction. Different selection methods can favor highly probable continuations or allow more variation.[1][2]
