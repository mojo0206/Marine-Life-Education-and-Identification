# AI Based Marine Life Education and Identification Platform

![Samudra Website Preview](assets/samudra-preview.webp)

An AI-powered platform for marine species identification, biodiversity exploration, and interactive marine life education, with a focus on Indian marine species.

## Overview

Information about Indian marine species is scattered across multiple sources, making identification and understanding difficult. Existing platforms often provide limited species information without combining image-based identification, comprehensive biodiversity resources, and interactive AI-based exploration.

This project aims to bring these capabilities together in a unified platform that makes marine biodiversity knowledge more accessible to students, researchers, educators, and marine life enthusiasts.

The platform combines deep learning-based image classification with trusted biodiversity resources and a Generative AI assistant to provide an interactive learning experience.

## Key Features

- **AI-Based Species Identification:** Uses MobileNetV2 to identify marine species from uploaded images.
- **Multi-Source Knowledge Aggregation:** Integrates information from trusted marine biodiversity resources.
- **Comprehensive Species Profiles:** Provides details about species habitat, ecology, behaviour, and conservation.
- **Generative AI Assistant:** Uses Retrieval-Augmented Generation (RAG) with Google Gemini to answer questions and provide contextual explanations.
- **Species Comparison:** Enables users to explore and compare information about different marine species.
- **Interactive Marine Education:** Supports biodiversity learning and exploration for students, researchers, educators, and enthusiasts.

## Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Deep Learning | TensorFlow, MobileNetV2 |
| Generative AI | Google Gemini, RAG |
| Backend | Flask |
| Database | MySQL |
| Data Sources | Marine Biodiversity Datasets, IUCN |
| Integration | APIs |

## System Architecture

The platform combines three major AI components:

1. **Image Classification – MobileNetV2:** Analyses uploaded marine species images and predicts the species using confidence scores.
2. **Retrieval-Augmented Generation (RAG):** Retrieves relevant biodiversity information to provide context-grounded responses.
3. **Transformer-Based Language Model – Google Gemini:** Generates explanations, answers questions, and provides species comparisons using retrieved contextual information.

These components work together to combine visual identification with knowledge-based exploration.

## Generative AI Implementation

The Generative AI component uses a Retrieval-Augmented Generation architecture with Google Gemini.

The system retrieves relevant biodiversity information and uses it as context for generating responses. This approach aims to make the assistant's explanations more relevant to marine species information.

## Future Scope

- **Expanded Database:** Include more marine species from Indian waters.
- **Improved Accuracy:** Enhance species identification performance across diverse images.
- **Multilingual Support:** Provide marine biodiversity information in regional languages.
- **Mobile Application:** Develop a mobile-friendly application for wider accessibility.

## Project Details

**Course:** 21CSE306P – Applied Generative AI  
**Event:** GENEVOE'26 – Generative Evolution Expo 2026  
**Team:** 14  
**Batch:** 2  
**Department:** School of Computing, Department of Networking and Communications

---

*An educational platform combining artificial intelligence and marine biodiversity knowledge to encourage exploration, identification, and awareness of marine life.*
