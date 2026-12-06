---
title: "Attention (machine learning)"
slug: "attention-machine-learning"
summary: "Attention is an operation in machine learning models that combines information from multiple positions with weights that depend on the input. It is used in transformers and other models to let an output depend on relevant parts of an input sequence."
category: "Technology & Computing"
subcategory: "Artificial Intelligence"
quality: "Primer"
notability: "Landmark"
tags:
  - "Artificial Intelligence"
  - "Machine Learning"
  - "Neural Networks"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Machine learning operation"
  Components: "Queries, keys and values in common formulations"
  Application: "[[Transformer (deep learning)|Transformers]]"
references:
  - title: "Transformer model implementation"
    url: "https://github.com/tensorflow/tensor2tensor/blob/bafdc1b67730430d38d6ab802cbd51f9d053ba2e/tensor2tensor/models/transformer.py"
    date: "2023-04-01"
    publisher: "Tensor2Tensor contributors"
  - title: "Translation with a Sequence to Sequence Network and Attention"
    url: "https://github.com/pytorch/tutorials/blob/5277794075fd393cf24f139ac978f96bc06b5aa3/intermediate_source/seq2seq_translation_tutorial.py"
    date: "2026-11-06"
    publisher: "PyTorch"
---

**Attention** is an operation in machine learning models that combines information from multiple positions with weights that depend on the input. It is used in [[Transformer (deep learning)|transformers]] and other models to let an output depend on relevant parts of an input sequence.

## Operation

One formulation compares a query with keys to produce scores. The scores determine weights used to combine corresponding values. The operation therefore returns a summary that can change with the query even when the input values stay the same.[1][2]

## Uses

In machine translation, attention can let a decoder draw on different source positions as it generates successive words. In self-attention, queries, keys and values are drawn from the same sequence, letting a representation at one position depend on other positions.[1][2]
