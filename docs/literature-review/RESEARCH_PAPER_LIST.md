# Note AI — Research Paper Collection

**Project:** AI-Powered Smart Learning and Automated Assessment System  
**Purpose:** Phase 0 Literature Review  
**Minimum required papers:** 10  
**Status:** Preliminary collection — full-text analysis pending

---

## 1. Artificial Intelligence in Education

### Paper 1

**Title:** A systematic review of AI-driven intelligent tutoring systems (ITS) in K-12 education

- **Authors:** Angélique Létourneau, Marion Deslandes Martineau, Patrick Charland, John Alexander Karran, Jared Boasen, et al.
- **Year:** 2025
- **Journal:** npj Science of Learning
- **Volume:** 10, Article 29
- **DOI:** https://doi.org/10.1038/s41539-025-00320-7
- **Research area:** AI in Education

**Research focus:** Examines the effects of AI-driven intelligent tutoring systems on student learning and academic performance.

**Methodology:** Systematic review of 28 studies involving 4,597 students.

**Key findings:** The review reports generally positive effects, although the benefits are reduced when compared with non-intelligent tutoring systems.

**Limitations / concerns:** More research with longer interventions and larger, more diverse samples is needed. Ethical implications also require investigation.

**Relevance to Note AI:** Provides research background for AI-supported learning, personalised assistance and educational feedback.

**Official Research Sources:**

- [Publisher's Full Paper — Nature](https://www.nature.com/articles/s41539-025-00320-7)
- [DOI Link](https://doi.org/10.1038/s41539-025-00320-7)

---

## 2. Automatic Question Generation and Assessment

### Paper 2

**Title:** Automatic question generation and answer assessment: a survey

- **Authors:** Bidyut Das, Mukta Majumder, Santanu Phadikar and Arif Ahmed Sekh
- **Year:** 2021
- **Journal:** Research and Practice in Technology Enhanced Learning
- **Volume:** 16, Article 5
- **DOI:** https://doi.org/10.1186/s41039-021-00151-1
- **Research area:** Question generation and automated assessment

**Research focus:** Surveys techniques for generating questions and automatically assessing answers from textual and pictorial learning resources.

**Methodology:** Literature survey of automatic question-generation and answer-assessment strategies.

**Key findings:** Identifies automatic question generation as an important component of automated assessment and self-learning systems.

**Limitations / concerns:** As a survey, it reviews existing methods rather than presenting a single new end-to-end educational platform.

**Relevance to Note AI:** Directly supports the design of document-based question generation and automated assessment.

**Official Research Sources:**

- [Springer Nature — Full Research Paper](https://link.springer.com/article/10.1186/s41039-021-00151-1)
- [Download Original PDF](https://rptel.apsce.net/index.php/RPTEL/article/download/2021-16005/29/62)
- [DOI Link](https://doi.org/10.1186/s41039-021-00151-1)

### Paper 3

**Title:** Automatic question generation and answer assessment for subjective examination

- **Authors:** Verify the complete author list from the publisher's final article before citation.
- **Year:** 2022
- **Journal:** Cognitive Systems Research
- **Volume:** 72
- **Pages:** 14–22
- **DOI:** https://doi.org/10.1016/j.cogsys.2021.11.002
- **Research area:** Subjective question generation and answer evaluation

**Research focus:** Studies automatic generation of subjective questions and evaluation of student responses.

**Methodology:** Extracts key phrases from a curriculum, generates subjective questions, and evaluates student responses using a multi-criteria decision-making approach and model answers.

**Key findings:** Demonstrates a combined approach to subjective question generation and answer evaluation.

**Limitations / concerns:** The method relies on model answers from textbooks and subject experts. Its suitability for different subjects and answer styles needs further examination.

**Relevance to Note AI:** Provides a useful reference for generating descriptive questions and comparing student answers with reference answers.

**Official Research Sources:**
- [ScienceDirect — Publisher Page](https://www.sciencedirect.com/science/article/pii/S1389041721000826)
- [DOI Link](https://doi.org/10.1016/j.cogsys.2021.11.002)

---

## 3. Semantic Similarity and Automated Short-Answer Grading

### Paper 4

**Title:** Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks

- **Authors:** Nils Reimers and Iryna Gurevych
- **Year:** 2019
- **Conference:** EMNLP-IJCNLP 2019
- **Pages:** 3982–3992
- **DOI:** https://doi.org/10.18653/v1/D19-1410
- **Research area:** Semantic similarity and sentence embeddings

**Research focus:** Develops Sentence-BERT for generating semantically meaningful sentence embeddings.

**Methodology:** Uses Siamese and triplet network structures to generate sentence representations that can be compared using cosine similarity.

**Key findings:** Makes semantic similarity comparisons substantially more efficient than independently processing sentence pairs with BERT.

**Limitations / concerns:** Semantic similarity alone does not determine whether an answer contains all the concepts required by an academic marking rubric.

**Relevance to Note AI:** Provides a technical foundation for comparing student answers with reference answers.

### Paper 5

**Title:** GradeAid: a framework for automatic short answers grading in educational contexts—design, implementation and evaluation

- **Authors:** Emiliano del Gobbo, Alfonso Guarino, Barbara Cafarelli, et al.
- **Year:** 2023
- **Journal:** Knowledge and Information Systems
- **Volume:** 65
- **Pages:** 4295–4334
- **DOI:** https://doi.org/10.1007/s10115-023-01892-9
- **Research area:** Automated short-answer grading

**Research focus:** Develops a framework for automatically grading short student answers.

**Methodology:** Combines lexical features using TF-IDF with semantic features derived from BERT Cross-Encoder similarity and applies machine-learning regressors.

**Key findings:** Reports competitive results across multiple datasets, with root mean squared error as low as 0.25 for particular dataset-question combinations.

**Limitations / concerns:** The paper identifies limited public datasets, inconsistent evaluation methods and a lack of end-user tools as issues in the field.

**Relevance to Note AI:** Strong reference for combining lexical and semantic information rather than relying only on keyword matching or cosine similarity.

### Paper 6

**Title:** Automated Short Answer Scoring Using an Ensemble of Neural Networks and Latent Semantic Analysis Classifiers

- **Authors:** Christopher Ormerod, Susan Lottridge, Amy E. Harris, Milan Patel, Paul van Wamelen, Balaji Kodeswaran, Sharon Woolf and Mackenzie Young
- **Year:** 2023
- **Journal:** International Journal of Artificial Intelligence in Education
- **Volume:** 33, Issue 3
- **Pages:** 467–496
- **DOI:** https://doi.org/10.1007/s40593-022-00294-2
- **Research area:** Automated answer scoring

**Research focus:** Develops a short-answer scoring engine for constructed student responses.

**Methodology:** Combines an ensemble of deep neural networks with a Latent Semantic Analysis-based classifier.

**Key findings:** Investigates combining neural and semantic approaches for scoring short constructed responses.

**Limitations / concerns:** Full-text analysis is needed to document its experimental limitations and generalisability accurately.

**Relevance to Note AI:** Provides a comparative reference for hybrid answer-scoring approaches.

### Paper 7

**Title:** Are rubrics all you need? Towards rubric-based automatic short answer scoring via guided rubric-answer alignment

- **Authors:** Sebastian Gombert, Zhifan Sun, Fabian Zehner, Jannik Lossjew, Tobias Wyrwich, Berrit Katharina Czinczel, David Bednorz, Marcus Kubsch, Daniele Di Mitri, Knut Neumann and Hendrik Drachsler
- **Year:** 2026
- **Conference:** Learning Analytics and Knowledge Conference (LAK26)
- **Pages:** 272–282
- **Publisher:** Association for Computing Machinery
- **DOI:** https://doi.org/10.1145/3785022.3785064
- **Research area:** Rubric-based automated assessment

**Research focus:** Investigates the use of marking rubrics as explicit scoring references for automated short-answer assessment.

**Methodology:** Introduces guided rubric-answer alignment and two transformer-based architectures, GRAASP and ToLeGRAA.

**Key findings:** Reports competitive performance against multiple baselines on ALICE-LP and ASAP-SAS datasets.

**Limitations / concerns:** Full-text analysis is required to understand the experimental scope and applicability to other subjects and educational levels.

**Relevance to Note AI:** Highly relevant to teacher-defined marking rubrics and criterion-based descriptive-answer evaluation.

---

## 4. Text Summarisation and Natural Language Generation

### Paper 8

**Title:** BART: Denoising Sequence-to-Sequence Pre-training for Natural Language Generation, Translation, and Comprehension

- **Authors:** Mike Lewis, Yinhan Liu, Naman Goyal, Marjan Ghazvininejad, Abdelrahman Mohamed, Omer Levy, Veselin Stoyanov and Luke Zettlemoyer
- **Year:** 2020
- **Conference:** 58th Annual Meeting of the Association for Computational Linguistics (ACL)
- **Pages:** 7871–7880
- **DOI:** https://doi.org/10.18653/v1/2020.acl-main.703
- **Research area:** Text summarisation and natural language generation

**Research focus:** Introduces BART, a denoising sequence-to-sequence pretraining model.

**Methodology:** Corrupts input text using noise functions and trains the model to reconstruct the original text.

**Key findings:** Demonstrates strong performance on text generation, comprehension, question answering and summarisation tasks.

**Limitations / concerns:** The paper presents a general-purpose language model rather than an educational summarisation system specifically.

**Relevance to Note AI:** Provides background on transformer-based summarisation and text generation.

---

## 5. Retrieval-Augmented Generation and Question Answering

### Paper 9

**Title:** Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks

- **Authors:** Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel and Douwe Kiela
- **Year:** 2020
- **Conference:** Advances in Neural Information Processing Systems (NeurIPS 2020)
- **DOI:** https://arxiv.org/abs/2005.11401
- **Research area:** Retrieval-Augmented Generation

**Research focus:** Introduces retrieval-augmented generation for knowledge-intensive NLP tasks.

**Methodology:** Combines a pretrained language-generation model with an external dense vector index and neural retrieval mechanism.

**Key findings:** Shows that retrieval-augmented models can produce more specific, diverse and factual outputs than a parametric-only baseline on evaluated tasks.

**Limitations / concerns:** Retrieval quality, source coverage and generated-answer faithfulness remain important considerations when adapting RAG to a particular domain.

**Relevance to Note AI:** Provides the foundational architecture for answering student questions using uploaded educational documents.

### Paper 10

**Title:** Context-based automatic question generation for educational assessment via lightweight transformer augmentation

- **Authors:** Verify the complete author list from the publisher's final article before citation.
- **Year:** 2026
- **Journal:** Engineering Applications of Artificial Intelligence
- **Volume:** 177, Part 2
- **Article number:** 114953
- **DOI:** https://doi.org/10.1016/j.engappai.2026.114953
- **Research area:** Context-based question generation

**Research focus:** Investigates automatic question generation from contextual information for educational assessment.

**Methodology:** Uses a pretrained encoder-decoder transformer with lightweight convolutional augmentation.

**Key findings:** The publisher's abstract reports competitive lexical precision and semantic alignment against answer-agnostic baselines.

**Limitations / concerns:** Full-text examination is needed to assess the datasets, evaluation protocol and educational applicability.

**Relevance to Note AI:** Provides a recent reference for generating questions directly from educational content.

---

## Preliminary Research Coverage

| Area | Papers |
|---|---:|
| AI in Education | 1 |
| Question Generation | 2 |
| Semantic Similarity and Answer Grading | 4 |
| Summarisation | 1 |
| RAG and Question Answering | 1 |
| Context-based Question Generation | 1 |
| **Total** | **10** |

## Research Verification Status

This list is a preliminary collection, not a completed literature review.

Before final academic submission:

1. Obtain and read the full text of each paper.
2. Verify complete author lists and bibliographic details.
3. Record datasets and experimental settings.
4. Extract the actual results and evaluation metrics.
5. Document limitations based on the authors' discussion.
6. Compare research approaches and identify a defensible research gap.

**Important:** Do not interpret the relevance notes as evidence that Note AI has already implemented or validated these methods.