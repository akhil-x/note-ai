# Comparative Analysis of Research Papers

## 1. Introduction

This document presents a comparative analysis of ten selected research papers related to Artificial Intelligence in education, automatic question generation, automated answer assessment, semantic similarity, natural language processing, and retrieval-augmented generation.

The purpose of this analysis is to understand the contributions of existing research, identify relevant limitations and research opportunities, and establish a research gap for the proposed project, **AI-Powered Smart Learning and Automated Assessment System (Note AI)**.

The selected papers cover different technical and educational aspects that provide the research foundation for the proposed system. The analysis considers their research areas, main contributions, relevance to Note AI, and potential opportunities for further investigation.

## 2. Comparative Analysis of the 10 Research Papers

| Paper | Research Area | Main Contribution | Relevance to Note AI | Identified Limitation or Research Opportunity |
|---|---|---|---|---|
| **1. A Systematic Review of AI-Driven Intelligent Tutoring Systems (ITS) in K-12 Education (2025)** | Intelligent Tutoring Systems | Reviews AI-driven intelligent tutoring systems and their applications in K-12 education. | Provides an overview of AI applications in personalised learning and intelligent tutoring. | As a systematic review, it synthesises existing research rather than implementing an integrated learning and automated assessment platform. |
| **2. Automatic Question Generation and Answer Assessment: A Survey (2021)** | Question Generation and Answer Assessment | Surveys existing techniques for automatic question generation and answer assessment. | Provides a research foundation for automated question generation and student answer evaluation. | Focuses on reviewing existing approaches rather than implementing and evaluating a complete integrated educational system. |
| **3. Automatic Question Generation and Answer Assessment for Subjective Examination (2022)** | Subjective Question Generation and Assessment | Presents an approach for generating subjective questions from syllabus keyphrases and assessing answers using multiple similarity measures and multi-criteria decision-making. | Provides relevant approaches for generating assessment questions and evaluating descriptive student responses. | The approach depends on the availability and quality of model answers. Its applicability across different subjects, question types, and student answer styles requires further examination. |
| **4. Sentence-BERT: Sentence Embeddings Using Siamese BERT-Networks (2019)** | Semantic Similarity and NLP | Introduces a method for generating semantically meaningful sentence embeddings using Siamese and triplet network structures. | Can support semantic comparison between student answers and reference answers. | Semantic similarity alone does not establish factual correctness, completeness, or coverage of assessment criteria. It should be considered alongside additional assessment factors. |
| **5. GradeAid: A Framework for Automatic Short Answers Grading in Educational Contexts—Design, Implementation and Evaluation (2023)** | Automated Short-Answer Grading | Presents a framework combining lexical and semantic information for automatic short-answer grading. | Provides relevant techniques for evaluating student responses and measuring grading performance. | Its primary focus is short-answer grading. Integrating such techniques with learning material processing, question generation, and document-grounded learning presents a further research opportunity. |
| **6. Automated Short Answer Scoring Using an Ensemble of Neural Networks and Latent Semantic Analysis Classifiers (2023)** | Automated Answer Scoring | Combines an ensemble of deep neural networks with a Latent Semantic Analysis (LSA)-based model for scoring constructed student responses. | Demonstrates the potential of combining different machine-learning approaches for answer evaluation. | Its evaluation is associated with a particular assessment programme. Further investigation can examine performance across different educational materials and question types. |
| **7. Are Rubrics All You Need? Towards Rubric-Based Automatic Short Answer Scoring via Guided Rubric-Answer Alignment (2026)** | Rubric-Based Assessment | Investigates rubric-guided alignment between assessment criteria and student answers. Introduces two Transformer-based architectures, GRAASP and ToLeGRAA. | Provides a foundation for criterion-based scoring and more interpretable assessment feedback. | Focuses on rubric-based short-answer scoring. Integrating rubric-guided evaluation into a broader document-based learning and assessment workflow presents a research opportunity. |
| **8. BART: Denoising Sequence-to-Sequence Pre-training for Natural Language Generation, Translation, and Comprehension (2020)** | Transformer-Based NLP | Introduces a denoising sequence-to-sequence pre-training approach for language generation and comprehension tasks. | Provides a possible technical foundation for text generation and related NLP tasks. | It is a general-purpose NLP model rather than an educational learning or assessment system. Its suitability for specific Note AI tasks would require experimentation. |
| **9. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)** | Retrieval-Augmented Generation | Combines information retrieval with text generation to improve responses to knowledge-intensive questions. | Provides the technical foundation for investigating question answering using uploaded educational documents as a knowledge source. | The original research addresses knowledge-intensive NLP tasks rather than teacher-defined educational rubric assessment. RAG would therefore need to be combined with separate assessment techniques for Note AI's evaluation functionality. |
| **10. Context-Based Automatic Question Generation for Educational Assessment via Lightweight Transformer Augmentation (2026)** | Context-Based Question Generation | Investigates answer-agnostic, context-based question generation using lightweight convolutional augmentation of a pretrained encoder-decoder Transformer. | Provides recent research relevant to generating questions directly from educational content. | Technical question-generation metrics do not necessarily establish pedagogical validity. Question appropriateness and cognitive difficulty require separate evaluation. |

## 3. Major Findings from the Literature

The analysis of the ten selected research papers provides the following findings.

### 3.1 Automatic Question Generation Is an Established Research Area

Das et al. (2021) survey existing approaches to automatic question generation and answer assessment. Das et al. (2022) investigate question generation and answer assessment for subjective examinations. Qorich and El Ouazzani (2026) investigate context-based automatic question generation using Transformer-based techniques.

These studies demonstrate that questions can be generated from educational text, syllabus keyphrases, and contextual passages using NLP and Transformer-based approaches.

**Finding:** Automatic question generation is an established research area. The proposed project should focus on applying, adapting, and integrating suitable existing approaches rather than claiming that question generation itself is a new contribution.

### 3.2 Automated Descriptive-Answer Evaluation Requires Multiple Factors

Das et al. (2022), del Gobbo et al. (2023), Ormerod et al. (2023), and Gombert et al. (2026) investigate different approaches to automated answer assessment.

These approaches include similarity measures, lexical and semantic features, neural networks, Latent Semantic Analysis, and rubric-based answer alignment.

**Finding:** Automated answer evaluation can benefit from considering multiple assessment factors. A system should investigate semantic relevance, important concept coverage, and assessment criteria rather than relying exclusively on a single similarity score.

### 3.3 Semantic Similarity Is Useful but Not Sufficient

Reimers and Gurevych (2019) introduced Sentence-BERT, which generates sentence embeddings that can be used to measure semantic similarity.

Semantic similarity can help identify whether a student's answer conveys meaning similar to a reference answer. However, a similarity score alone cannot reliably establish factual accuracy, completeness, or whether all expected assessment criteria have been addressed.

**Finding:** Semantic similarity should be considered alongside other assessment techniques, such as keyword or concept coverage and rubric-based evaluation.

### 3.4 Retrieval-Augmented Generation Supports Document-Grounded Question Answering

Lewis et al. (2020) introduced Retrieval-Augmented Generation (RAG), which combines information retrieval with language generation.

This approach retrieves relevant information from an external knowledge source and uses it to support generated responses.

**Finding:** RAG provides a suitable technical foundation for investigating a question-answering feature that uses uploaded educational documents as its knowledge source. The quality of such a feature would also depend on document processing, retrieval accuracy, and the reliability of generated responses.

### 3.5 Educational Quality Requires More Than Technical Performance

Létourneau et al. (2025) review AI-driven intelligent tutoring systems and their applications in education. Qorich and El Ouazzani (2026) investigate automatic question generation for educational assessment.

These research areas highlight the importance of considering educational applications in addition to technical performance.

For example, a generated question may be grammatically correct but still be unclear, irrelevant, or unsuitable for the intended learning level.

**Finding:** The proposed system should consider the educational relevance and quality of generated questions and feedback, not only automatic NLP evaluation metrics.

### 3.6 Rubric-Based Evaluation Can Improve Assessment Transparency

Gombert et al. (2026) investigate rubric-guided alignment between assessment criteria and student answers.

A rubric-based approach can help evaluate whether a response addresses the expected criteria. It can also provide a structured basis for explaining assessment decisions.

**Finding:** Incorporating teacher-defined assessment criteria can make automated evaluation more structured and support the generation of meaningful, criterion-based feedback.

## 4. Identified Limitations and Research Opportunities

Based on the comparison of the selected research papers, the following research opportunities have been identified.

### 4.1 Fragmented Educational AI Capabilities

The selected papers investigate different aspects of educational AI, including intelligent tutoring, question generation, semantic similarity, answer assessment, and retrieval-augmented generation.

These research areas provide useful individual techniques. However, the selected literature does not establish a single validated workflow combining all the capabilities proposed for Note AI.

**Research opportunity:** Develop and evaluate an integrated platform that connects learning material processing, question generation, document-grounded question answering, and automated assessment.

### 4.2 Limited Integration of Learning and Assessment Functions

Question generation and automated answer assessment are closely related educational activities. However, the selected studies often investigate these as separate technical problems or focus on particular assessment tasks.

**Research opportunity:** Integrate learning support and assessment functions into a unified platform where students can study uploaded materials, practise generated questions, submit answers, and receive feedback.

### 4.3 Need for More Comprehensive Descriptive-Answer Evaluation

Some selected studies focus on short-answer scoring. Evaluating longer descriptive answers may require considering multiple concepts, the relevance of explanations, and assessment criteria.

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