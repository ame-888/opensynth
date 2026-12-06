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
lastUpdated: "2026-12-06"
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
  - title: "Attention Is All You Need"
    url: "https://arxiv.org/abs/1706.03762"
    date: "2017-06-12"
    publisher: "arXiv"
---

**Attention** is an operation in machine learning models that combines information from multiple positions with weights that depend on the input. It is used in [[Transformer (deep learning)|transformers]] and other models to let an output depend on relevant parts of an input sequence.

## Operation

One formulation compares a query with keys to produce scores. The scores determine weights used to combine corresponding values. The operation therefore returns a summary that can change with the query even when the input values stay the same.[1][2]

## Uses

In machine translation, attention can let a decoder draw on different source positions as it generates successive words. In self-attention, queries, keys and values are drawn from the same sequence, letting a representation at one position depend on other positions.[1][2]

## Computing the weights

In scaled dot-product attention, a query is compared with keys and the resulting scores are normalized to form weights. The returned vector combines the corresponding values. The query, keys and values can be learned projections, so they represent different aspects of the same input when a model uses self-attention. Multiple heads can carry out related operations with different projections and combine their results.[1][3]

## Inputs and constraints

In encoder–decoder translation, cross-attention gives the decoder a way to use representations from the source text at each output position. Causal self-attention prevents a position from using later tokens, which is needed when generating an ordered continuation. A mask can also exclude padding added to equalize input lengths. These choices determine which information is eligible before the model weights the available values.[1][2][3]
