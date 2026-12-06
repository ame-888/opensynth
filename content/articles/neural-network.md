---
title: "Neural network"
slug: "neural-network"
summary: "A neural network is a computational model that transforms inputs into outputs through interconnected operations with adjustable parameters. Neural networks are used in machine learning for tasks such as recognizing images and processing language."
category: "Technology & Computing"
subcategory: "Artificial Intelligence"
quality: "Primer"
notability: "Cornerstone"
tags:
  - "Artificial Intelligence"
  - "Machine Learning"
  - "Neural Networks"
lastUpdated: "2026-12-06"
featured: false
infobox:
  subtitle: "Machine learning model"
  Structure: "Layers of parameterized operations"
  Common training method: "Backpropagation"
references:
  - title: "Build the Neural Network"
    url: "https://github.com/pytorch/tutorials/blob/5277794075fd393cf24f139ac978f96bc06b5aa3/beginner_source/basics/buildmodel_tutorial.py"
    date: "2026-11-06"
    publisher: "PyTorch"
  - title: "Automatic Differentiation with torch.autograd"
    url: "https://github.com/pytorch/tutorials/blob/5277794075fd393cf24f139ac978f96bc06b5aa3/beginner_source/basics/autogradqs_tutorial.py"
    date: "2026-11-06"
    publisher: "PyTorch"
---

A **neural network** is a computational model that transforms inputs into outputs through interconnected operations with adjustable parameters. Neural networks are used in machine learning for tasks such as recognizing images and processing language.

## Architecture

A network may organize its operations into successive layers. Linear layers combine inputs using learned weights, and nonlinear activation functions allow the network to represent more complex relationships. The output layer depends on the task, such as predicting a score for each possible class.[1]

## Training

Training commonly involves defining a measure of error and calculating how it changes as the model's parameters change. Backpropagation computes those derivatives through the network. An optimization procedure can then adjust the parameters with the aim of reducing the error.[1][2]

## Composition

Each layer provides values to another part of the model. A layer can first combine its inputs numerically, then apply an activation function. The nonlinear function allows the composition of layers to express relationships that a sequence of linear operations alone would not. In a classification model, the final values may represent scores for alternative classes.[1]

## Training and prediction

During training, a loss quantifies how a model’s outputs differ from the training objective. Automatic differentiation tracks the operations used to compute that loss and gives derivatives with respect to parameters. An optimizer uses them to decide how to update the network. Prediction uses the resulting parameter values to process an input, and does not require a label or a parameter update for each output it produces.[1][2]
