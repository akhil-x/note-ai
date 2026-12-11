# Note AI Research Paper Collection

**Project:** AI-Powered Smart Learning and Automated Assessment System
**Purpose:** Phase 0 Literature Review
**Minimum Required Papers:** 10
**Status:** Ten-paper collection reviewed. Eight papers received full-text reviews; Papers 3 and 10 have partial-source reviews, as detailed in Section 8.

> **Bibliographic note:** The titles, author names, publication details, and source links below have been checked against publisher pages, proceedings pages, or authoritative bibliographic records where available. The research-focus, methodology, findings, limitations, and relevance notes are concise collection notes. Detailed claims should be verified against each full paper before being used in the final academic report.

---

## 1. Artificial Intelligence in Education

### Paper 1

**Title:** A Systematic Review of AI-Driven Intelligent Tutoring Systems (ITS) in K-12 Education

- **Authors:** Angélique Létourneau, Marion Deslandes Martineau, Patrick Charland, John Alexander Karran, Jared Boasen, and Pierre Majorique Léger
- **Year:** 2025
- **Journal:** npj Science of Learning
- **Volume:** 10
- **Issue:** 1
- **Article Number:** 29
- **DOI:** https://doi.org/10.1038/s41539-025-00320-7
- **Research Area:** AI in Education

**Research Focus:**

Examines the effects of AI-driven intelligent tutoring systems on K-12 students' learning and academic performance and investigates the experimental designs used to evaluate these systems.

**Methodology:**

The authors conducted a systematic review following PRISMA guidelines. They searched the ERIC and Scopus databases for peer-reviewed empirical studies published in English between 2009 and 14 January 2025.

The review used two-stage screening and data extraction procedures involving two screeners. Citation snowballing was also used to identify additional relevant studies.

The final review included 26 articles containing 28 studies and a total of 4,597 students.

**Key Findings:**

The review found that the effects of intelligent tutoring systems on K-12 students' learning and performance were generally positive, but varied according to the comparison condition.

Seven of eight studies comparing ITS with teacher-led instruction reported positive effects favouring ITS. However, when ITS was compared with non-intelligent tutoring systems, only one of four studies showed an advantage for ITS.

The review also identified personalisation, adaptivity, immediate feedback, guided practice, and teacher involvement as important features associated with effective intelligent tutoring.

**Limitations / Concerns:**

The authors identify several limitations:

- The review was restricted to English-language publications.
- Only two databases, ERIC and Scopus, were searched.
- Publication and reporting bias may have influenced the results.
- The review focused on learning and performance rather than other educational outcomes such as interest, attitude, and motivation.
- Intervention durations and experimental designs varied, making general conclusions difficult.
- Ethical considerations were not addressed in the studies included in the review.

The authors recommend longer interventions, larger and more diverse samples, stronger experimental controls, and further investigation of ethical implications.

**Relevance to Note AI:**

Provides research background for AI-supported learning, personalised assistance, guided practice, immediate feedback, and teacher-supervised educational systems.

The findings support considering teacher involvement and understandable feedback in Note AI. However, the study focuses on K-12 intelligent tutoring systems and does not directly validate the proposed document-processing, RAG, or automated descriptive-answer assessment features.

**Official Research Sources:**

- [Publisher — Nature](https://www.nature.com/articles/s41539-025-00320-7)
- [PubMed Central — Full Text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12078640/)
- [PubMed Record](https://pubmed.ncbi.nlm.nih.gov/40368938/)
- [DOI Link](https://doi.org/10.1038/s41539-025-00320-7)

---

## 2. Automatic Question Generation and Assessment

### Paper 2

**Title:** Automatic Question Generation and Answer Assessment: A Survey

- **Authors:** Bidyut Das, Mukta Majumder, Santanu Phadikar, and Arif Ahmed Sekh
- **Year:** 2021
- **Journal:** Research and Practice in Technology Enhanced Learning
- **Volume:** 16
- **Issue:** 1
- **Article Number:** 5
- **DOI:** https://doi.org/10.1186/s41039-021-00151-1
- **Research Area:** Question Generation and Automated Assessment

**Research Focus:**

Surveys techniques for generating questions and automatically assessing answers from textual and pictorial learning resources. It examines objective and subjective question-generation methods, answer-evaluation techniques, related datasets, and challenges in automated educational assessment.

**Methodology:**

The authors conducted a literature survey using research sources including ACL, IEEE, Mendeley, Google Scholar, and Semantic Scholar. The search covered research from approximately the preceding decade and included keywords related to automatic question generation, MCQ generation, cloze question generation, visual question generation, subjective answer evaluation, and short-answer grading.

A total of 78 articles were included in the survey.

The paper primarily examines text-based question generation and answer assessment, while also discussing image-based question generation. Audio and video-based learning are discussed, but their extensive analysis is outside the scope of the study.

**Key Findings:**

The survey identifies two major categories of question generation:

1. Objective question generation, including multiple-choice, cloze, open-cloze, fill-in-the-blank, and true/false questions.
2. Subjective question generation, including short-answer and long-answer questions.

The authors observe that most existing research focuses on objective question generation, particularly MCQs and cloze questions, while comparatively fewer studies investigate subjective question generation.

The survey discusses several answer-evaluation techniques, including TF-IDF, cosine similarity, K-nearest neighbours, Latent Semantic Analysis, Probabilistic LSA, Latent Dirichlet Allocation, BLEU-based approaches, word-ordering graphs, and neural-network-based methods.

It also examines datasets used for question generation and assessment and discusses their suitability and limitations for educational applications.

**Limitations / Concerns:**

The authors identify several research challenges:

- Extracting informative and simple sentences from educational documents for generating clear questions.
- Generating questions from multiple sentences or paragraphs while understanding relationships between them.
- Improving the reliability of automatic short-answer and long-answer assessment.
- Establishing consistent standards for evaluating student answers and comparing assessment methods.
- Extending question generation and assessment to video lectures and other learning modalities.

The survey also notes that many existing datasets are not directly suitable for generating educational questions from source learning materials.

**Relevance to Note AI:**

Directly supports the research foundation for document-based question generation and automated answer assessment.

Its discussion of objective and subjective question generation is relevant to the proposed MCQ, short-answer, and long-answer generation modules.

The identified challenges involving informative-sentence extraction, context-based question generation, descriptive-answer evaluation, and consistent assessment standards are particularly relevant to Note AI's proposed learning and assessment workflow.

**Official Research Sources:**

- [Publisher — Springer Nature](https://link.springer.com/article/10.1186/s41039-021-00151-1)
- [Original PDF](https://rptel.apsce.net/index.php/RPTEL/article/download/2021-16005/29/62)
- [DOI Link](https://doi.org/10.1186/s41039-021-00151-1)

### Paper 3

**Title:** Automatic Question Generation and Answer Assessment for Subjective Examination

- **Authors:** Bidyut Das, Mukta Majumder, Arif Ahmed Sekh, and Santanu Phadikar
- **Year:** 2022
- **Journal:** Cognitive Systems Research
- **Volume:** 72
- **Pages:** 14–22
- **DOI:** https://doi.org/10.1016/j.cogsys.2021.11.002
- **Research Area:** Subjective Question Generation and Answer Evaluation

**Research Focus:**

Presents a computerized Question Generation and Answer Assessment (QGAA) system for generating subjective questions from course curricula and automatically evaluating students' written responses.

**Methodology:**

The proposed system follows three main stages:

1. Extracts important keyphrases from course curricula or syllabi.
2. Generates different types of subjective questions using the extracted keyphrases and predefined question templates.
3. Evaluates student responses by comparing them with a set of model answers obtained from textbooks and subject experts.

For answer assessment, the authors propose a Multi-Criteria Decision-Making (MCDM) approach that combines multiple similarity measures. The Weighted Sum Model (WSM) is initially used for fusion and compared with other MCDM approaches.

The experiments use an in-house dataset called DBSYLLABI.

**Key Findings:**

The authors report that combining multiple similarity measures through an MCDM-based approach can support the automated evaluation of subjective answers and reduce manual assessment effort.

The study discusses string similarity, semantic similarity, and keyword similarity as assessment indicators.

The proposed system also demonstrates the use of syllabus-based keyphrase extraction and subjective-question templates for automated question generation.

**Limitations / Concerns:**

The paper's conclusion specifies that its answer-assessment system evaluates responses written in a single sentence. Therefore, the results do not establish its effectiveness for evaluating longer, multi-paragraph descriptive answers.

Other considerations include:

- The question-generation process depends on the quality of extracted syllabus keyphrases and predefined templates.
- The assessment process depends on the availability and quality of reference answers.
- The experimental evaluation uses the in-house DBSYLLABI dataset.
- Further evaluation would be needed to establish its applicability across different subjects, educational settings, and longer answer formats.

**Relevance to Note AI:**

Provides a relevant research foundation for syllabus- or document-based subjective question generation and automated answer evaluation.

Its use of multiple similarity measures and MCDM-based fusion is relevant to investigating a structured answer-assessment approach.

The single-sentence evaluation setting also identifies an opportunity for Note AI to investigate longer descriptive-answer evaluation using semantic similarity, keyword or concept coverage, and teacher-defined assessment rubrics.

**Official Research Sources:**

- [Publisher — ScienceDirect](https://www.sciencedirect.com/science/article/pii/S1389041721000826)
- [DOI Link](https://doi.org/10.1016/j.cogsys.2021.11.002)

---

## 3. Semantic Similarity and Automated Short-Answer Grading

### Paper 4

**Title:** Sentence-BERT: Sentence Embeddings Using Siamese BERT-Networks

- **Authors:** Nils Reimers and Iryna Gurevych
- **Year:** 2019
- **Conference:** Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP)
- **Publisher:** Association for Computational Linguistics
- **Pages:** 3982–3992
- **DOI:** https://doi.org/10.18653/v1/D19-1410
- **Research Area:** Semantic Similarity and Sentence Embeddings

**Research Focus:**

Introduces Sentence-BERT (SBERT), a modification of pretrained BERT and RoBERTa models that generates semantically meaningful sentence embeddings using Siamese and triplet network structures.

The approach is designed to make semantic similarity comparison, clustering, and information retrieval more computationally efficient.

**Methodology:**

The authors develop a Siamese and triplet network architecture in which two sentences are independently processed through networks with shared weights.

A pooling operation converts the output of each network into a fixed-size sentence embedding. The study evaluates CLS-token, mean-pooling, and max-pooling strategies.

The authors investigate three training objectives:

1. Classification using a softmax classifier.
2. Regression using cosine similarity and mean-squared-error loss.
3. Triplet loss, which trains the model to place semantically related sentences closer together than unrelated sentences.

The models are trained using Natural Language Inference datasets, including SNLI and MultiNLI.

Evaluation is performed using Semantic Textual Similarity datasets (STS12–STS16), the STS Benchmark, SICK-Relatedness, the Argument Facet Similarity corpus, Wikipedia section triplets, and SentEval transfer tasks.

**Key Findings:**

The authors report that SBERT generates sentence embeddings that can be compared efficiently using cosine similarity while maintaining strong performance on the evaluated semantic similarity tasks.

On seven Semantic Textual Similarity tasks, SBERT-NLI-large achieved an average Spearman correlation of 76.55, compared with 65.01 for InferSent and 71.22 for Universal Sentence Encoder.

The authors also report an average score of 87.69 for SBERT-NLI-large across the seven SentEval transfer tasks.

In their computational-efficiency experiment, the authors estimate that finding the most similar pair among 10,000 sentences requires approximately 65 hours using the original BERT cross-encoder, compared with approximately 5 seconds for generating SBERT embeddings and approximately 0.01 seconds for cosine-similarity comparisons.

**Limitations / Concerns:**

The experiments demonstrate that SBERT is effective for the evaluated sentence-similarity and transfer tasks. However, its performance varies across datasets and evaluation settings.

In the Argument Facet Similarity experiment, the authors observe a reduction of approximately seven Spearman-correlation points in cross-topic evaluation compared with ten-fold cross-validation. This indicates that generalisation to unfamiliar topics can be challenging.

The paper focuses on sentence embeddings and semantic similarity rather than educational answer grading. Similarity scores alone do not establish factual correctness, completeness, or coverage of assessment criteria.

The model's suitability for evaluating educational answers would therefore require separate validation using relevant educational datasets and teacher-assigned scores.

**Relevance to Note AI:**

Provides a technical foundation for comparing student responses with reference answers when their wording differs.

SBERT can be investigated as a semantic-similarity component in the proposed automated assessment module. Its output could be considered alongside keyword or concept coverage and teacher-defined assessment rubrics.

The paper also highlights the importance of evaluating model performance across different topics rather than assuming that strong benchmark performance guarantees reliable educational assessment.

**Official Research Sources:**

- [ACL Anthology — Publisher Page](https://aclanthology.org/D19-1410/)
- [Full Research Paper (PDF)](https://aclanthology.org/D19-1410.pdf)
- [arXiv — Research Paper](https://arxiv.org/abs/1908.10084)
- [DOI Link](https://doi.org/10.18653/v1/D19-1410)
- [Sentence Transformers — Research Publication](https://www.sbert.net/docs/publications.html)

### Paper 5: GradeAid: A Framework for Automatic Short Answers Grading in Educational Contexts—Design, Implementation and Evaluation

**Authors:** Emiliano del Gobbo, Alfonso Guarino, Barbara Cafarelli, and Luca Grilli.

**Year:** 2023

**Journal:** Knowledge and Information Systems, Volume 65, pages 4295–4334.

**DOI:** https://doi.org/10.1007/s10115-023-01892-9

**Research Area:** Automatic Short Answer Grading (ASAG), Natural Language Processing, Machine Learning, and Learning Analytics.

**Objective:**
The study proposes GradeAid, a framework for automatically grading students' short, open-ended answers. It aims to assist instructors with answer evaluation and provide students with numerical feedback.

**Methodology:**
GradeAid combines lexical and semantic features to estimate student-answer grades. TF-IDF is used to represent lexical characteristics, while a pretrained BERT Cross-Encoder calculates semantic similarity between a student's answer and its reference answer. The two feature representations are combined and passed to supervised regression models.

The framework evaluates five regression methods:
- Support Vector Regression (SVR)
- Random Forest Regression
- ElasticNet
- Ridge Regression
- Adaptive Boosting Regression

The experiments use question-specific datasets and cross-validation. Ten-fold cross-validation is used for the larger ASAP dataset, while leave-one-out cross-validation is used for smaller datasets.

**Datasets:**
The study evaluates four publicly available datasets: ASAP, SAG, SciEntBank, and Cu-NLP. It also introduces STITA, an Italian-language dataset, for an additional experiment involving machine translation into English.

**Evaluation Metrics:**
- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- Mean Absolute Error (MAE)
- Normalized Root Mean Squared Error (NRMSE)

**Key Findings:**
- Combining lexical and semantic features generally improves grading performance compared with using lexical features alone.
- The improvement is statistically significant for ASAP and Cu-NLP, but not for every dataset.
- Adaptive Boosting, Random Forest, and Support Vector Regression are among the strongest-performing individual regressors in the experiments.
- The reported RMSE reaches 0.25 for particular dataset-question combinations on a 0–5 grading scale.
- The STITA experiment provides evidence that the approach can also be applied to translated non-English answers, although the authors caution that more language and subject evaluations are required.

**Limitations:**
- Regression models can predict grades outside the permitted score range.
- The non-English evaluation is limited to one Italian dataset, translated into English, and one subject.
- Machine translation may introduce errors and bias.
- The original datasets' score distributions were retained, which may not suit every educational context.
- The authors identify explainability and human oversight as important considerations for educational AI.

**Relevance to Note AI:**
This research provides a useful foundation for Note AI's automated descriptive-answer assessment module. It supports combining semantic similarity with lexical features and evaluating predicted marks against teacher-assigned grades. Note AI proposes extending this approach through explicit rubric coverage and key-concept assessment, while retaining teacher review of AI-generated marks.

**Reference:**
del Gobbo, E., Guarino, A., Cafarelli, B., & Grilli, L. (2023). GradeAid: A framework for automatic short answers grading in educational contexts—design, implementation and evaluation. *Knowledge and Information Systems, 65*(10), 4295–4334. https://doi.org/10.1007/s10115-023-01892-9

### Paper 6: Automated Short Answer Scoring Using an Ensemble of Neural Networks and Latent Semantic Analysis Classifiers

- **Authors:** Christopher Ormerod, Susan Lottridge, Amy E. Harris, Milan Patel, Paul van Wamelen, Balaji Kodeswaran, Sharon Woolf and Mackenzie Young
- **Year:** 2023
- **Journal:** International Journal of Artificial Intelligence in Education
- **Volume:** 33
- **Issue:** 3
- **Pages:** 467–496
- **DOI:** https://doi.org/10.1007/s40593-022-00294-2
- **Research area:** Automated short-answer scoring and educational assessment

**Research focus:** Develops and evaluates an automated scoring engine for short constructed student responses from a large national assessment programme. The study examines scoring performance against human-assigned scores and investigates differences across student groups.

**Methodology:** Combines four deep neural network models using different text embeddings (Google News, GloVe, item-specific and student-specific embeddings) with a Latent Semantic Analysis (LSA)-based classifier. The outputs are combined through a statistical classification model. The study uses human-scored responses and two-point and three-point holistic rubrics. A confidence mechanism flags responses below the 15th confidence percentile for educator review.

**Key findings:**
- Evaluates the engine across 81 assessment items: 49 ELA brief-writing items, 24 ELA reading items and 8 mathematics items.
- Reports that the engine met the study's specified performance criteria on 79 of the 81 items.
- Uses Quadratic Weighted Kappa (QWK), Exact Agreement and Absolute Standardized Mean Difference to evaluate scoring performance.
- Investigates performance across gender, ethnicity, English language proficiency, disability status and economically disadvantaged student groups.
- Identifies potential subgroup differences and reports that the ensembling procedure itself contributed to observed bias.

**Limitations / concerns:** The study is based on a particular national assessment programme and its specific question set and holistic rubrics. Its results cannot automatically be generalised to other subjects, languages, educational levels or assessment formats. The authors also identify concerns involving subgroup bias, explainability and robustness to cheating. The confidence analysis has limitations because the confidence model was estimated using the validation set. Further field validation is needed.

**Relevance to Note AI:** Provides a detailed reference for combining multiple computational models in automated answer scoring. It also demonstrates the importance of comparing automated scores with human-assigned marks, evaluating performance across different questions, examining subgroup differences and referring uncertain responses for educator review.

**Official Research Sources:**
- [Publisher — Springer Nature](https://link.springer.com/article/10.1007/s40593-022-00294-2)
- [DOI Link](https://doi.org/10.1007/s40593-022-00294-2)

### Paper 7

**Title:** Are Rubrics All You Need? Towards Rubric-Based Automatic Short Answer Scoring via Guided Rubric-Answer Alignment

- **Authors:** Sebastian Gombert, Zhifan Sun, Fabian Zehner, Jannik Lossjew, Tobias Wyrwich, Berrit Katharina Czinczel, David Bednorz, Marcus Kubsch, Daniele Di Mitri, Knut Neumann, and Hendrik Drachsler
- **Year:** 2026
- **Conference:** Proceedings of the 16th International Learning Analytics and Knowledge Conference (LAK26)
- **Publisher:** Association for Computing Machinery (ACM)
- **Pages:** 272–282
- **DOI:** https://doi.org/10.1145/3785022.3785064
- **Research area:** Rubric-based automatic short-answer scoring and educational assessment

**Research focus:** Investigates how marking rubrics can be used as explicit scoring references in automatic short-answer assessment. Instead of relying only on reference answers or general semantic similarity, the research explores aligning student responses directly with rubric performance-level descriptions.

**Methodology:** Introduces Guided Rubric-Answer Alignment and two transformer-based architectures:

- **GRAASP (Guided Rubric Answer Alignment with Span Pooling):** Uses contextualised transformer embeddings, mean pooling and bilinear attention to calculate alignment between the student answer and rubric descriptions at the text-span level.
- **ToLeGRAA (Token-level Guided Rubric Answer Alignment):** Uses separate projections of answer and rubric token embeddings, followed by token-level attention to calculate alignment between individual answer tokens and rubric descriptions.

The models receive the assessment question, student answer, optional context and rubric descriptions. The predicted performance level is selected based on the alignment scores.

The researchers evaluate the architectures using two datasets:

- **ALICE-LP:** A German dataset containing short-answer responses from formative assessments in authentic school contexts. It covers 118 questions across chemistry, biology, mathematics and physics.
- **ASAP-SAS:** An established short-answer scoring dataset from American high schools, containing responses to 10 questions.

The evaluation compares the proposed architectures with SBERT, transformer-based classifiers and generative large language models. Performance is measured using weighted precision, recall, F1-score and Quadratic Weighted Kappa (QWK).

**Key findings:**

- GRAASP and ToLeGRAA achieve competitive results against multiple baseline approaches on both datasets.
- On ALICE-LP, ToLeGRAA achieves QWK values of approximately 0.75 when evaluating unseen student answers. Performance is lower when models are tested on unseen questions, demonstrating that generalisation across questions remains challenging.
- On ASAP-SAS, the proposed architectures achieve competitive QWK results, although some baseline approaches also perform strongly.
- Rubric-conditioned approaches generally demonstrate better transfer to unseen questions than approaches that rely only on individual training instances.
- SBERT performs significantly worse than the other encoder-based architectures in the reported comparisons.
- The token-level alignment approach produces qualitatively plausible relationships between student-answer tokens and rubric descriptions, particularly for non-zero performance levels. However, the study does not establish that these attention patterns provide complete explanations of model decisions.

**Limitations / concerns:**

- The experiments use two particular datasets, with different educational and language contexts. Results cannot automatically be generalised to all subjects, educational levels or languages.
- Both datasets use holistic rubrics. The effectiveness of the proposed architectures with analytic rubrics has not been experimentally established.
- The scoring scales have relatively few performance levels, such as 0–2 and 0–3. Performance with more detailed scoring scales requires further investigation.
- Generalisation to unseen questions remains challenging, even when rubric information is provided.
- The interpretability analysis is primarily qualitative. Attention-based alignments should not be treated as complete causal explanations of scoring decisions.
- The large language model comparison uses a limited set of prompting conditions and is restricted to the ALICE-LP dataset.
- The study does not establish the long-term educational impact of using these scoring models.

**Relevance to Note AI:** This research is directly relevant to Note AI's planned descriptive-answer assessment module. It provides a research-based approach for using teacher-defined marking rubrics as explicit scoring references rather than depending exclusively on semantic similarity with a model answer.

The GRAASP and ToLeGRAA approaches provide useful architectural references for comparing student responses with individual rubric criteria. The findings also highlight the importance of testing performance on unseen questions and evaluating whether automated scoring decisions can be meaningfully reviewed by teachers.

**Official Research Sources:**
- [ACM Digital Library — Published Conference Paper](https://doi.org/10.1145/3785022.3785064)
- [Leibniz Institute — Publication Record](https://www.leibniz-ipn.de/en/research/publications/are-rubrics-all-you-need-towards-rubric-based-automatic-short-answer-scoring-via-guided-rubric-answer-alignment)
- [DOI Link](https://doi.org/10.1145/3785022.3785064)

---

## 4. Text Summarisation and Natural Language Generation

### Paper 8

**Title:** BART: Denoising Sequence-to-Sequence Pre-training for Natural Language Generation, Translation, and Comprehension

- **Authors:** Mike Lewis, Yinhan Liu, Naman Goyal, Marjan Ghazvininejad, Abdelrahman Mohamed, Omer Levy, Veselin Stoyanov, and Luke Zettlemoyer
- **Year:** 2020
- **Conference:** Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (ACL)
- **Publisher:** Association for Computational Linguistics
- **Pages:** 7871–7880
- **DOI:** https://doi.org/10.18653/v1/2020.acl-main.703
- **Research area:** Natural Language Processing, Text Summarisation and Natural Language Generation

**Research focus:** Introduces BART, a denoising sequence-to-sequence pretraining model that combines a bidirectional encoder with an autoregressive decoder. It investigates how different text-corruption techniques affect downstream language generation and comprehension tasks.

**Methodology:** The researchers corrupt input documents using techniques such as token masking, token deletion, text infilling, sentence permutation and document rotation. BART is trained to reconstruct the original document using a sequence-to-sequence reconstruction objective. The pretrained model is subsequently fine-tuned for downstream tasks.

**Key findings:** Text infilling, particularly when combined with sentence permutation, provides consistently strong results across the evaluated tasks. BART achieves results comparable to RoBERTa on GLUE and SQuAD, and reports improvements over previous approaches on abstractive summarisation, dialogue generation and question answering. On XSum, BART achieves ROUGE-1, ROUGE-2 and ROUGE-L scores of 45.14, 22.27 and 37.25 respectively.

**Limitations / concerns:** BART can generate unsupported information despite producing fluent and coherent text. The authors identify hallucination as an important limitation in abstractive summarisation. Its performance also varies by task; for example, a conventional language model performs better on the ELI5 task in the reported comparison. The paper evaluates general NLP benchmarks rather than educational summarisation or assessment specifically.

**Relevance to Note AI:** Provides a foundational reference for transformer-based text summarisation and natural language generation. Its encoder-decoder architecture and fine-tuning approach can inform the planned summarisation and question-generation components of Note AI. Generated educational content would still require factual verification and evaluation.

**Official Research Sources:**
- [ACL Anthology — Publisher Page](https://aclanthology.org/2020.acl-main.703/)
- [Full Research Paper (PDF)](https://aclanthology.org/2020.acl-main.703.pdf)
- [DOI Link](https://doi.org/10.18653/v1/2020.acl-main.703)

---

## 5. Retrieval-Augmented Generation and Question Answering

### Paper 9

**Title:** Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks

- **Authors:** Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel and Douwe Kiela
- **Year:** 2020
- **Conference:** Advances in Neural Information Processing Systems (NeurIPS 2020)
- **Volume:** 33
- **Pages:** 9459–9474
- **Publisher:** Curran Associates, Inc.
- **arXiv ID:** 2005.11401
- **Research area:** Retrieval-Augmented Generation, Natural Language Processing and Open-Domain Question Answering

**Research focus:** Introduces Retrieval-Augmented Generation (RAG), a framework that combines a pretrained sequence-to-sequence language generator with an external, non-parametric document collection accessed through a neural retrieval system.

**Methodology:** Combines a pretrained BART generator with a Dense Passage Retrieval (DPR) retriever and a dense vector index of Wikipedia. The researchers introduce two architectures, RAG-Sequence and RAG-Token, which differ in how retrieved passages condition the generated output. The retriever and generator are fine-tuned jointly, while the document encoder and index remain fixed during the reported training procedure.

**Datasets and evaluation:** Evaluates the framework on Natural Questions, TriviaQA, WebQuestions, CuratedTrec, MS MARCO, Jeopardy question generation and FEVER fact verification. The Wikipedia index contains approximately 21 million passages created by splitting articles into 100-word chunks. Evaluation includes Exact Match, BLEU, ROUGE-L, Q-BLEU-1, label accuracy and human assessments of factuality and specificity.

**Key findings:**
- RAG achieves strong results on the evaluated open-domain question-answering benchmarks, reporting state-of-the-art results on Natural Questions, WebQuestions and CuratedTrec in the paper's experimental setting.
- RAG-Sequence obtains 44.5 Exact Match on Natural Questions, while RAG-Token obtains 44.1.
- On the evaluated MS MARCO generation task, RAG-Sequence improves over the BART baseline by 2.6 BLEU points and 2.6 ROUGE-L points.
- In the Jeopardy question-generation human evaluation, evaluators considered RAG more factual than BART in 42.7% of comparisons, while BART was considered more factual in 7.1%.
- The study demonstrates that replacing the external document index can update the information available to the system without retraining the entire generator.

**Limitations / concerns:** The experiments use a Wikipedia-based knowledge index and selected knowledge-intensive NLP benchmarks, rather than educational documents or student-learning tasks. Performance depends on the quality, relevance and coverage of retrieved passages. The authors also identify risks associated with inaccurate or biased external knowledge sources and the possibility of generated misleading content. The study does not establish that retrieved context guarantees factual correctness or that RAG alone is sufficient for educational answer evaluation.

**Relevance to Note AI:** Provides the central architectural foundation for the proposed document-grounded question-answering feature. Note AI can adapt the retrieval-and-generation workflow to search uploaded educational documents, supply relevant passages to a language model, and generate answers connected to the student's learning materials. Source references and teacher oversight should be incorporated so that generated answers can be checked against the original documents.

**Official Research Sources:**
- [NeurIPS Proceedings — Publisher Page](https://papers.nips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html)
- [Official NeurIPS Full Paper (PDF)](https://papers.nips.cc/paper_files/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf)
- [arXiv — Full Paper](https://arxiv.org/abs/2005.11401)
- [arXiv DOI](https://doi.org/10.48550/arXiv.2005.11401)

---

## 6. Context-Based Question Generation

### Paper 10

**Title:** Context-based automatic question generation for educational assessment via lightweight transformer augmentation

- **Authors:** Mohammed Qorich and Rajae El Ouazzani
- **Year:** 2026
- **Journal:** Engineering Applications of Artificial Intelligence
- **Volume:** 177, Part 2
- **Publication Date:** 1 August 2026
- **Article Number:** 114953
- **Publisher:** Elsevier
- **DOI:** https://doi.org/10.1016/j.engappai.2026.114953
- **Research Area:** Context-based automatic question generation, Natural Language Processing and AI in Education

**Research Focus:**

Investigates answer-agnostic (context-only) automatic question generation for educational assessment. The study examines how pretrained encoder-decoder transformer architectures can generate questions directly from contextual passages without receiving explicit answer spans.

**Methodology:**

The researchers compare pretrained transformer architectures, including BART-base, BART-large and T5-small, under a unified evaluation protocol.

They introduce a hybrid BART-base–CNN architecture by integrating a one-dimensional convolutional neural network module into the encoder to improve local contextual feature aggregation.

The study evaluates question generation on SQuAD and investigates zero-shot cross-dataset transfer across HotpotQA, MS MARCO, SciQ and DROP.

The evaluation uses sentence-level BLEU-4, ROUGE-L and METEOR metrics. The publisher's accessible methodology also reports training on a single NVIDIA Tesla P100 GPU with 12 GB memory.

**Key Findings:**

The publisher reports that the proposed BART-base–CNN model achieves the following results on SQuAD:

- BLEU-4: 38.56
- ROUGE-L: 26.05
- METEOR: 36.65

The proposed CNN augmentation introduces approximately 0.75% additional parameters and approximately 3% inference latency overhead.

The study reports that the larger BART configuration improves lexical precision but substantially increases computational cost.

The findings suggest that targeted architectural modifications can improve contextual feature aggregation without requiring a substantial increase in model size.

The authors also report competitive lexical precision and semantic alignment against answer-agnostic baselines under controlled decoding conditions.

**Limitations / Concerns:**

The authors explicitly distinguish technical question-generation performance from pedagogical validity.

BLEU, ROUGE and METEOR measure aspects of textual similarity but do not directly establish whether generated questions are educationally appropriate or suitable for a particular cognitive level.

The accessible publisher material does not provide sufficient detail to verify all dataset sizes, preprocessing settings, experimental configurations or complete cross-dataset numerical results.

The research should therefore be treated as evidence of technical question-generation performance rather than proof of educational effectiveness.

**Relevance to Note AI:**

This research is directly relevant to the proposed automatic question-generation module of Note AI.

It provides a reference for generating questions from uploaded educational content without requiring predefined answer spans.

The lightweight CNN augmentation also highlights the importance of balancing generation quality with computational efficiency.

Note AI can investigate context-based question generation from extracted PDF and DOCX content. Generated questions should additionally be evaluated for relevance, clarity, subject accuracy and educational difficulty, with teacher review before formal assessment use.

**Verification Status:** Partial-source review. The publisher's abstract, research highlights and indexed article sections were examined. The complete publisher PDF was not accessible, so full-text verification of all experimental details and limitations remains pending.

**Official Research Sources:**

- [Elsevier / ScienceDirect — Publisher Article](https://www.sciencedirect.com/science/article/pii/S0952197626012352)
- [DOI Link](https://doi.org/10.1016/j.engappai.2026.114953)

---

## 7. Research Coverage

| Research Area | Papers |
|---|---:|
| AI in Education | 1 |
| Automatic Question Generation and Assessment | 2 |
| Semantic Similarity and Automated Short-Answer Grading | 4 |
| Text Summarisation and Natural Language Generation | 1 |
| Retrieval-Augmented Generation and Question Answering | 1 |
| Context-Based Question Generation | 1 |
| **Total** | **10** |

---

## 8. Research Verification Status

The ten selected research papers have undergone a structured review process. The level of source verification differs between papers and is recorded below.

| Papers | Verification status |
|---|---|
| Papers 1, 2, and 4–9 | Full-text review completed |
| Paper 3 | Publisher record and accessible indexed full-text portions reviewed; the complete downloadable PDF could not be independently inspected |
| Paper 10 | Partial-source review based on the publisher's abstract, research highlights, and indexed article sections; the complete publisher PDF was not accessible |

The literature review and comparative analysis have been updated using the available source evidence. Findings that could not be independently verified are not presented as confirmed results.

For Paper 3, the review avoids reporting unverified numerical results and identifies the limitations supported by the accessible material.

For Paper 10, complete experimental settings, dataset details, and all cross-dataset results could not be independently checked. These gaps are identified in the corresponding literature-review entry.

Before final academic submission:

1. Obtain and examine the complete publisher PDF for Paper 3, if accessible.
2. Obtain and examine the complete publisher PDF for Paper 10, if accessible.
3. Recheck bibliographic details against each publisher's version of record.
4. Verify reported datasets, sample sizes, experimental settings, results, and evaluation metrics against the original publications.
5. Maintain consistent citations and referencing style across the research documents.
6. Update the review if additional full-text evidence changes any findings or limitations.

**Important:** The relevance notes describe how published research may inform Note AI. They do not mean that Note AI has already implemented or validated the methods discussed.