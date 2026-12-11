# Comparative Analysis of Research Papers

## 1. Introduction

This document presents a comparative analysis of ten selected research papers related to Artificial Intelligence in education, automatic question generation, automated answer assessment, semantic similarity, natural language processing, and retrieval-augmented generation.

The purpose of this analysis is to understand the contributions of existing research, identify relevant limitations and research opportunities, and establish a research gap for the proposed project, **AI-Powered Smart Learning and Automated Assessment System (Note AI)**.

The selected papers cover different technical and educational aspects that provide the research foundation for the proposed system. The analysis considers their research areas, main contributions, relevance to Note AI, and potential opportunities for further investigation.

## 2. Comparative Analysis of the 10 Research Papers

| Paper | Research Area | Main Contribution | Relevance to Note AI | Identified Limitation or Research Opportunity |
|---|---|---|---|---|
| **1. A Systematic Review of AI-Driven Intelligent Tutoring Systems (ITS) in K-12 Education (2025)** | Intelligent Tutoring Systems | Reviews AI-driven intelligent tutoring systems and their applications in K-12 education. | Provides an overview of AI applications in personalised learning and intelligent tutoring. | As a systematic review, it synthesises existing research rather than implementing an integrated learning and automated assessment platform. |
| **2. Automatic Question Generation and Answer Assessment: A Survey (2021)** | Question Generation and Answer Assessment | Surveys 78 research articles covering objective and subjective question generation, automated answer evaluation, related datasets, and research challenges. | Provides a research foundation for generating MCQs, short-answer questions, and long-answer questions, as well as evaluating student responses. | Identifies challenges involving informative-sentence extraction, question generation from multiple sentences, reliable descriptive-answer assessment, consistent evaluation standards, and limited educational suitability of some existing datasets. |
| **3. Automatic Question Generation and Answer Assessment for Subjective Examination (2022)** | Subjective Question Generation and Assessment | Presents an approach for generating subjective questions from syllabus keyphrases and assessing answers using multiple similarity measures and multi-criteria decision-making. | Provides relevant approaches for generating assessment questions and evaluating descriptive student responses. | The reported answer-assessment system evaluates single-sentence responses; its effectiveness for longer descriptive answers has not been established. The approach also depends on the availability and quality of model answers, and its applicability across different subjects, question types, and student answer styles requires further examination. |
| **4. Sentence-BERT: Sentence Embeddings Using Siamese BERT-Networks (2019)** | Semantic Similarity and NLP | Introduces Siamese and triplet network architectures for generating fixed-size sentence embeddings that can be compared efficiently using cosine similarity. Evaluates the approach on semantic similarity, argument similarity, and transfer-learning tasks. | Can support semantic comparison between student answers and reference answers when their wording differs. | Performance varies across evaluation tasks. The cross-topic Argument Facet Similarity experiment shows reduced generalisation to unfamiliar topics. Semantic similarity alone does not establish factual correctness, answer completeness, or rubric coverage. |
| **5. GradeAid: A Framework for Automatic Short Answers Grading in Educational Contexts (2023)** | Automatic Short Answer Grading and NLP | Combines TF-IDF lexical features and BERT Cross-Encoder semantic similarity using five supervised regression models. Evaluated on ASAP, SAG, SciEntBank, CU-NLP and the Italian STITA dataset. | Demonstrates the value of combining lexical and semantic features for automated answer grading. Provides a foundation for Note AI's descriptive-answer assessment module. | Improvements were statistically significant for ASAP and Cu-NLP, but not for SAG and SciEntBank. Regression predictions can exceed score boundaries; non-English evaluation is limited, and translation may introduce bias. Interpretability and teacher oversight remain important. |
| **6. Automated Short Answer Scoring Using an Ensemble of Neural Networks and Latent Semantic Analysis Classifiers (2023)** | Automated Answer Scoring | Develops an ensemble scoring engine combining four deep neural networks with an LSA-based classifier and a statistical combination model. Evaluates 81 assessment items using human-scored responses and holistic rubrics. | Provides a reference for combining different text representations and scoring models, comparing automated marks with human scores, evaluating subgroup performance and flagging uncertain responses for educator review. | Evaluated within a particular national assessment programme using specific subjects, questions and holistic rubrics. Its transferability to other educational settings requires validation. The study also identifies subgroup bias and limitations in confidence estimation and model explainability. |
| **7. Are Rubrics All You Need? Towards Rubric-Based Automatic Short Answer Scoring via Guided Rubric-Answer Alignment (2026)** | Rubric-Based Automatic Assessment | Introduces two transformer-based architectures, GRAASP and ToLeGRAA, which align student answers with rubric performance-level descriptions at span and token levels. Evaluates the models using ALICE-LP (118 German school questions) and ASAP-SAS (10 US high-school questions), comparing them with SBERT, transformer classifiers and generative language models. | Demonstrates the potential of using teacher-defined rubrics as explicit scoring references. Provides architectural ideas for criterion-based answer evaluation and highlights the importance of testing generalisation to unseen questions. | Both datasets use holistic rubrics, and the experiments do not establish effectiveness with analytic rubrics or more detailed scoring scales. Performance on unseen questions remains challenging. Token-level attention provides qualitative alignment information, not a complete explanation of model decisions. |
| **8. BART: Denoising Sequence-to-Sequence Pre-training for Natural Language Generation, Translation, and Comprehension (2020)** | Transformer-Based Text Generation and Summarisation | Introduces a denoising sequence-to-sequence architecture combining a bidirectional encoder and autoregressive decoder. Evaluates several corruption techniques, including text infilling, token deletion and sentence permutation, across language generation and comprehension benchmarks. | Demonstrates that text-infilling-based pretraining can provide strong performance across multiple NLP tasks. Reports competitive results on GLUE and SQuAD and improvements on abstractive summarisation benchmarks such as CNN/DailyMail and XSum. | The model is a general-purpose NLP architecture rather than an educational system. Its generated summaries can contain unsupported information, and performance varies across tasks. The study does not directly validate educational accuracy, pedagogical quality or automated student assessment. |
| **9. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)** | Retrieval-Augmented Generation | Introduces a framework combining a pretrained BART generator, a Dense Passage Retrieval (DPR) retriever and an external dense document index. Evaluates RAG-Sequence and RAG-Token across question answering, knowledge-intensive generation and fact verification tasks. | Provides the architectural foundation for answering student questions by retrieving relevant passages from uploaded educational documents and using them as context for generated answers. | The original experiments use a Wikipedia-based index and general NLP benchmarks rather than educational documents. Retrieval quality, source coverage, generated-answer reliability and source attribution must be evaluated when adapting RAG to Note AI. |
| **10. Context-based Automatic Question Generation for Educational Assessment via Lightweight Transformer Augmentation (2026)** | Answer-agnostic automatic question generation | Compares BART-base, BART-large and T5-small and introduces a lightweight BART-base–CNN architecture. Evaluates generation on SQuAD and investigates zero-shot transfer across HotpotQA, MS MARCO, SciQ and DROP using BLEU-4, ROUGE-L and METEOR. The proposed model reports BLEU-4 38.56, ROUGE-L 26.05 and METEOR 36.65 on SQuAD, with approximately 0.75% parameter overhead and 3% inference latency overhead. | Provides a recent reference for generating questions directly from uploaded educational content without requiring predefined answer spans. Its lightweight architecture and computational-efficiency analysis can inform the selection and evaluation of Note AI's question-generation model. | The reported automatic metrics do not directly measure pedagogical appropriateness or cognitive difficulty. Cross-dataset technical performance does not establish educational effectiveness. The complete publisher PDF was inaccessible during this audit; therefore, this entry is based on the abstract, research highlights and indexed article sections rather than full-text verification. |

## 3. Major Findings from the Literature

The analysis of the ten selected research papers provides the following findings.

### 3.1 Automatic Question Generation Is an Established Research Area

Das et al. (2021) surveyed 78 research articles covering automatic question generation and answer assessment. The survey categorises question generation into objective and subjective approaches.

Objective question generation includes multiple-choice, cloze, open-cloze, fill-in-the-blank, and true/false questions. Subjective question generation includes short-answer and long-answer questions.

The authors observe that most existing research at the time focused on objective question generation, particularly MCQs and cloze questions, while comparatively fewer studies investigated subjective question generation.

Das et al. (2022) investigate question generation and answer assessment for subjective examinations, while Qorich and El Ouazzani (2026) investigate context-based automatic question generation using Transformer-based techniques.

**Finding:** Automatic question generation is an established research area. The proposed project should focus on applying, adapting, and integrating suitable existing approaches rather than claiming that question generation itself is a new contribution.

### 3.2 Automated Descriptive-Answer Evaluation Requires Multiple Factors

Das et al. (2021) review different approaches to automated answer evaluation, including TF-IDF, cosine similarity, K-nearest neighbours, Latent Semantic Analysis, Probabilistic LSA, Latent Dirichlet Allocation, BLEU-based approaches, word-ordering graphs, and neural-network-based methods.

Das et al. (2022) propose a Question Generation and Answer Assessment (QGAA) system that combines multiple similarity measures using a Multi-Criteria Decision-Making approach. Their system uses syllabus keyphrases for subjective question generation and model answers from textbooks and subject experts for answer evaluation.

The authors' conclusion specifies that their answer-assessment system evaluates single-sentence responses. This leaves the effectiveness of the approach for longer descriptive answers unestablished.

Other selected studies, including del Gobbo et al. (2023), Ormerod et al. (2023), and Gombert et al. (2026), investigate additional lexical, semantic, neural-network, and rubric-based approaches.

**Finding:** Automated answer evaluation can benefit from considering multiple assessment factors. The proposed system should investigate semantic relevance, important concept coverage, and assessment criteria rather than relying exclusively on a single similarity score.

### 3.3 Semantic Similarity Is Useful but Not Sufficient

Reimers and Gurevych (2019) introduced Sentence-BERT (SBERT), a modification of pretrained BERT and RoBERTa models that uses Siamese and triplet network structures to generate semantically meaningful sentence embeddings.

The resulting embeddings can be compared using cosine similarity, allowing efficient semantic comparison without repeatedly processing complete sentence pairs through a cross-encoder.

The authors evaluate SBERT on several semantic similarity and transfer-learning tasks and report improvements over multiple existing sentence-embedding methods.

However, the Argument Facet Similarity experiment demonstrates that performance can decrease when evaluating unfamiliar topics. This highlights the importance of testing model generalisation across different subject areas.

SBERT measures semantic similarity, but it does not independently determine factual correctness, answer completeness, or whether all assessment criteria have been addressed.

**Finding:** Semantic similarity should be considered alongside other assessment techniques, such as keyword or concept coverage and rubric-based evaluation.

### 3.4 Retrieval-Augmented Generation Supports Document-Grounded Question Answering

Lewis et al. (2020) introduced Retrieval-Augmented Generation (RAG), which combines information retrieval with language generation.

This approach retrieves relevant information from an external knowledge source and uses it to support generated responses.

**Finding:** RAG provides a suitable technical foundation for investigating a question-answering feature that uses uploaded educational documents as its knowledge source. The quality of such a feature would also depend on document processing, retrieval accuracy, and the reliability of generated responses.

### 3.5 Educational Quality Requires More Than Technical Performance

Létourneau et al. (2025) reviewed 28 studies involving 4,597 students to investigate the effects of AI-driven intelligent tutoring systems on K-12 learning and academic performance.

The review found generally positive effects, but these varied according to the comparison condition. Seven of eight studies comparing ITS with teacher-led instruction reported positive effects favouring ITS. However, only one of four studies comparing ITS with non-intelligent tutoring systems showed an advantage.

The authors also identified personalisation, adaptivity, immediate feedback, guided practice, and teacher involvement as important features associated with effective intelligent tutoring systems.

**Finding:** Educational AI systems should consider pedagogical quality, learner needs, immediate feedback, and teacher involvement rather than focusing exclusively on technical performance.

### 3.6 Rubric-Based Evaluation Can Improve Assessment Transparency

Gombert et al. (2026) investigate rubric-guided alignment between assessment criteria and student answers.

A rubric-based approach can help evaluate whether a response addresses the expected criteria. It can also provide a structured basis for explaining assessment decisions.

**Finding:** Incorporating teacher-defined assessment criteria can make automated evaluation more structured and support the generation of meaningful, criterion-based feedback.

## 4. Identified Limitations and Research Opportunities

Based on the comparison of the selected research papers, the following research opportunities have been identified.

### 4.1 Fragmented Educational AI Capabilities

The selected papers investigate different aspects of educational AI, including intelligent tutoring, question generation, semantic similarity, answer assessment, and retrieval-augmented generation.

Létourneau et al. (2025) identify important features of intelligent tutoring systems, including personalisation, adaptivity, immediate feedback, and teacher involvement. Other selected studies investigate specific techniques for question generation, semantic answer comparison, and automated assessment.

These research areas provide useful individual techniques. However, the selected literature does not establish a single validated workflow combining all the capabilities proposed for Note AI.

**Research opportunity:** Develop and evaluate an integrated platform that connects learning material processing, question generation, document-grounded question answering, and automated assessment.

### 4.2 Limited Integration of Learning and Assessment Functions

Question generation and automated answer assessment are closely related educational activities. Das et al. (2021) review both areas and identify challenges involving informative-sentence extraction, question generation from multiple sentences, and reliable descriptive-answer evaluation.

However, the selected studies investigate different parts of the educational assessment process, often focusing on particular question types, datasets, or evaluation techniques.

**Research opportunity:** Integrate learning support and assessment functions into a unified platform where students can study uploaded materials, practise generated questions, submit answers, and receive feedback.

### 4.3 Need for More Comprehensive Descriptive-Answer Evaluation

Das et al. (2022) propose an MCDM-based approach for evaluating subjective answers using multiple similarity measures. However, their conclusion specifies that the proposed assessment system evaluates responses written in a single sentence.

Reimers and Gurevych (2019) demonstrate that Sentence-BERT can generate semantically meaningful sentence embeddings for comparing text with different wording. However, their work focuses on semantic similarity rather than assigning educational marks.

Other selected studies, including del Gobbo et al. (2023), Ormerod et al. (2023), and Gombert et al. (2026), investigate automated short-answer assessment using different lexical, semantic, neural-network, and rubric-based approaches.

These studies provide useful foundations for automated answer evaluation, but further investigation is needed to establish how different assessment techniques can be applied reliably to longer descriptive responses.

**Research opportunity:** Investigate a combined assessment approach using semantic similarity, keyword or concept coverage, and rubric alignment for descriptive student responses.

### 4.4 Need for Interpretable Assessment Feedback

Providing only a numerical score may not sufficiently explain a student's performance.

Students need to understand which important concepts were covered, which assessment criteria were satisfied, and which areas require improvement.

**Research opportunity:** Generate feedback that explains the strengths and missing elements of a student's answer based on teacher-defined assessment criteria.

### 4.5 Need for Document-Grounded Learning Support

Students may need answers and explanations based on their specific learning materials rather than general responses from a language model.

**Research opportunity:** Apply Retrieval-Augmented Generation to provide answers grounded in uploaded educational documents, with references to relevant source sections where possible.

### 4.6 Need for Educational Validation

Technical metrics alone cannot establish whether an educational system provides reliable assessment or useful learning support.

The effectiveness of automated assessment should be investigated by comparing system-generated scores with teacher-assigned scores. Question quality and feedback usefulness should also be examined.

**Research opportunity:** Evaluate the proposed system using educational materials, teacher-reviewed questions, and teacher-labelled student answers. Compare automated scores with teacher-assigned scores and examine question quality and feedback usefulness.

## 5. Proposed Research Gap

### 5.1 Research Gap Statement

The selected research papers demonstrate significant progress in intelligent tutoring systems, automatic question generation, semantic answer evaluation, rubric-based scoring, Transformer-based natural language processing, and retrieval-augmented generation.

However, the selected literature investigates these research areas through different approaches and individual technical tasks. The comparison identifies an opportunity to design and evaluate an integrated educational platform that combines document processing, AI-generated learning summaries, automatic question generation, document-grounded question answering, and rubric-based descriptive-answer assessment.

The proposed system aims to provide students with a unified learning and assessment environment in which uploaded educational materials can be converted into useful learning resources and assessment activities.

It will also investigate a combined answer-evaluation approach using:

1. **Semantic similarity:** To estimate the semantic relationship between a student's answer and the reference answer.
2. **Keyword or concept coverage:** To examine whether important concepts expected in the answer are addressed.
3. **Rubric alignment:** To evaluate the response against teacher-defined assessment criteria.

These components will be investigated as complementary assessment indicators rather than independent proof of answer correctness. Their effectiveness and relative importance will require validation using teacher-labelled student answers.

The system will retain teacher supervision so that automated assessment results can be reviewed and adjusted when necessary.

### 5.2 Key Research Gap Areas

The proposed research focuses on the following areas:

1. Integration of document processing, AI-assisted learning, question generation, and automated assessment.
2. Application of Retrieval-Augmented Generation for question answering based on uploaded educational materials.
3. Combination of semantic similarity, concept coverage, and rubric alignment for descriptive-answer evaluation.
4. Generation of understandable feedback explaining the strengths and missing concepts in student responses.
5. Evaluation of the proposed system using teacher-reviewed questions and teacher-labelled student answers.

## 6. How the Proposed System Addresses the Research Gap

The proposed project, **AI-Powered Smart Learning and Automated Assessment System (Note AI)**, aims to investigate the identified research opportunities through the following proposed features.

| Identified Research Opportunity | Proposed Note AI Feature | Expected Contribution |
|---|---|---|
| Processing educational learning materials | Upload and extract text from PDF, DOCX, and TXT files. | Converts educational documents into machine-processable content. |
| Supporting personalised learning | Generate summaries and extract important concepts and keywords. | Helps students understand and revise learning materials. |
| Automatic question generation | Generate MCQs, short-answer questions, and long-answer questions. | Provides automated assessment and practice resources. |
| Document-grounded question answering | Implement RAG-based question answering using uploaded documents. | Provides responses grounded in relevant learning material. |
| More comprehensive descriptive-answer evaluation | Combine semantic similarity, keyword or concept coverage, and rubric alignment. | Supports structured evaluation of student responses. |
| Transparent assessment | Generate criterion-based feedback identifying covered and missing concepts. | Helps students understand their assessment results. |
| Reliable automated assessment | Provide teacher review and manual mark adjustment. | Retains human oversight over assessment decisions. |

The proposed features represent the intended direction of the project. Their implementation, technical feasibility, and effectiveness will be examined during the subsequent development and evaluation phases.

## 7. Conclusion

The comparative analysis of the ten selected research papers establishes the technical and academic foundation for the proposed Note AI system.

Existing research provides methods for intelligent tutoring, automatic question generation, semantic text comparison, automated answer scoring, rubric-based assessment, Transformer-based text generation, and retrieval-augmented generation.

The analysis identifies an opportunity to integrate selected capabilities into a unified educational platform and evaluate their effectiveness in a practical learning environment.

The proposed Note AI system will investigate how AI and NLP techniques can support students in understanding educational materials, generating practice assessments, obtaining document-grounded answers, and receiving automated feedback on descriptive responses.

The project will also investigate the reliability of automated assessment by comparing system-generated scores with teacher-assigned scores and retaining teacher supervision.

The expected contribution is an integrated implementation and evaluation of these capabilities, rather than a claim that the individual underlying techniques are new.

## 8. References

The complete bibliographic details, DOI links, and source links for the ten selected research papers are maintained in:

`docs/literature-review/RESEARCH_PAPER_LIST.md`

The author–year citations used throughout this document correspond to the selected papers listed in that reference document. Ensure that the author names, publication years, paper titles, and bibliographic details remain consistent between the two files.