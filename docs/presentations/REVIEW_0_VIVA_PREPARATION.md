# NOTE AI – REVIEW 0 VIVA PREPARATION

## AI-Powered Smart Learning and Automated Assessment System

**Application:** Note AI  
**Tagline:** Learn smarter. Assess better.  
**Review:** Review 0 – Project Proposal  
**Course:** Bachelor of Computer Applications (BCA)

---

# 1. Project Overview

## 1.1 What is Note AI?

Note AI is a proposed AI-powered educational web application designed to support students in learning and assist teachers in evaluating descriptive answers.

The platform combines educational document processing, AI-generated summaries, keyword extraction, automatic question generation, document-based question answering, and teacher-supervised assessment.

## 1.2 Main Aim

To develop an AI-powered web application that supports learning through automated educational content generation and document-based question answering, while assisting teachers in evaluating descriptive answers.

## 1.3 Main Objectives

1. Allow users to upload PDF, DOCX, and TXT documents.
2. Extract and process text from educational documents.
3. Generate concise summaries.
4. Identify important concepts and keywords.
5. Generate MCQs, short-answer questions, and long-answer questions.
6. Implement document-grounded question answering using RAG.
7. Evaluate descriptive answers using semantic similarity, keyword coverage, and teacher-defined rubrics.
8. Generate estimated marks and feedback.
9. Allow teachers to review and adjust AI-generated marks.
10. Evaluate the functionality and performance of the developed system.

---

# 2. Important Viva Questions and Answers

## Q1. What is the main purpose of your project?

The main purpose of Note AI is to combine AI-powered learning assistance and automated assessment in one educational platform. It will help students understand study materials and practise questions while assisting teachers with descriptive answer evaluation.

## Q2. Why did you choose this project?

I chose this project because students spend considerable time preparing notes, identifying important concepts, and creating practice questions. Teachers also spend time evaluating descriptive answers.

I wanted to develop a platform that applies artificial intelligence and natural language processing to support both learning and assessment.

## Q3. What problem does your project solve?

The project addresses two major challenges:

- Students find it time-consuming to prepare notes, identify important concepts, generate practice questions, and find answers in lengthy documents.
- Teachers face difficulties evaluating descriptive answers consistently because students may express the same concept using different words.

Note AI proposes an integrated platform to assist with these activities.

## Q4. Who are the intended users?

The system has three primary user roles:

**Student**
- Upload educational materials.
- Generate summaries and questions.
- Ask questions about documents.
- Attempt assessments.
- View estimated marks and feedback.

**Teacher**
- Upload learning materials.
- Create assessments.
- Define reference answers and marking rubrics.
- Review AI-generated evaluation results.
- Adjust estimated marks.

**Admin**
- Manage users.
- Manage roles and platform access.

## Q5. What makes Note AI different from a normal educational website?

Note AI proposes to combine several capabilities in one platform:

- Document processing.
- AI summarisation.
- Keyword and concept extraction.
- Automatic question generation.
- Document-grounded question answering.
- Multi-factor descriptive answer assessment.
- Teacher review and feedback.

The project focuses on integrating these capabilities into one learning and assessment workflow.

## Q6. What is the research gap in your project?

The literature review covers several research areas, including automatic question generation, semantic answer assessment, rubric-based evaluation, sentence embeddings, summarisation, and retrieval-augmented generation.

The project opportunity identified through the review is to integrate these capabilities into a single educational platform with teacher-supervised descriptive assessment and interpretable feedback.

I am not claiming that comparable systems do not exist. The focus is on the proposed integration of these capabilities.

## Q7. Why is teacher supervision necessary?

AI-generated assessment results may not always be accurate. A student's answer can be correct even when it uses different wording from the reference answer.

Teachers can review AI-generated marks, consider the context, and adjust the results when necessary.

The purpose is to assist teachers, not replace them.

---

# 3. Literature Review Questions

## Q8. How many research papers did you study?

I selected ten research papers covering six major research areas:

1. Intelligent tutoring systems.
2. Automatic question generation.
3. Automatic answer assessment.
4. Sentence embeddings.
5. Text summarisation.
6. Retrieval-Augmented Generation.

## Q9. Why did you select these research papers?

I selected them because they cover the major technologies and research concepts required for Note AI.

Some papers focus on generating educational questions, others investigate evaluating descriptive answers, while others provide methods for semantic similarity, summarisation, and document-grounded question answering.

Together, they provide a research foundation for the proposed system.

## Q10. What is automatic question generation?

Automatic question generation is the process of using computational techniques, including natural language processing and machine learning, to generate questions from source text or educational content.

Note AI plans to generate:
- Multiple-choice questions.
- Short-answer questions.
- Long-answer questions.

## Q11. What is Sentence-BERT?

Sentence-BERT, also called SBERT, is a sentence embedding approach based on BERT.

It converts sentences into numerical vector representations. These representations can be compared to estimate semantic similarity.

In Note AI, sentence embeddings are proposed for comparing a student's answer with a reference answer.

## Q12. What is BART?

BART is a transformer-based sequence-to-sequence model developed for tasks such as text generation, translation, and comprehension.

It uses a denoising pre-training approach.

It is relevant to the text summarisation research considered in this project. The final summarisation model will be selected based on experiments and available resources.

## Q13. What is Retrieval-Augmented Generation?

Retrieval-Augmented Generation, or RAG, combines information retrieval with text generation.

Instead of relying only on information learned during model training, the system retrieves relevant information from an external knowledge source and uses it as context when generating an answer.

In Note AI, RAG is proposed for answering questions based on uploaded educational documents.

## Q14. What is the benefit of RAG in Note AI?

RAG can help the system generate answers grounded in the user's uploaded educational material.

It can also provide relevant source references from the document, helping students identify where the answer came from.

However, retrieval quality and generated-answer accuracy will need to be evaluated.

---

# 4. AI and Automated Assessment Questions

## Q15. How will the automated assessment module work?

The proposed assessment module will consider three factors:

1. Semantic similarity between the student's answer and the reference answer.
2. Coverage of important keywords and concepts.
3. Alignment with teacher-defined marking rubrics.

The system will combine these factors to generate estimated marks and feedback.

Teachers will be able to review and adjust the results.

## Q16. Why is keyword matching alone insufficient?

Keyword matching checks whether particular words appear in an answer.

However, students may express the same concept using different words or sentence structures.

Simple keyword matching may therefore overlook correct answers or give credit to answers that contain keywords without demonstrating proper understanding.

Semantic similarity and rubric-based evaluation can provide additional information.

## Q17. What is semantic similarity?

Semantic similarity measures how closely two pieces of text are related in meaning.

For example:

Reference answer:
"The heart pumps blood throughout the body."

Student answer:
"The heart circulates blood to different parts of the body."

The wording is different, but the meanings are similar.

Sentence embeddings can help estimate this similarity.

## Q18. What is rubric-based assessment?

A marking rubric is a set of criteria used to evaluate an answer.

For example, a teacher may divide a five-mark question into criteria covering:

- Definition: 1 mark.
- Explanation: 2 marks.
- Important concepts: 1 mark.
- Example: 1 mark.

The proposed system will compare the student's response against teacher-defined criteria to estimate rubric coverage.

## Q19. What scoring formula are you proposing?

The proposal includes this provisional scoring formula:

S = M × (0.40C + 0.25K + 0.35R)

Where:

- S = Estimated score.
- M = Maximum marks.
- C = Semantic similarity score.
- K = Keyword and concept coverage score.
- R = Rubric alignment score.

All three component scores will be normalised between 0 and 1 before calculating the estimated score.

The weights are provisional experimental values. They will be tested and adjusted using teacher-evaluated answers.

## Q20. Why did you choose 40%, 25%, and 35%?

These are initial experimental weights, not values established through completed experiments.

Semantic similarity receives an initial weight of 40%, keyword and concept coverage receives 25%, and rubric alignment receives 35%.

The final weights will depend on evaluation against teacher-assigned marks.

## Q21. How will you measure assessment accuracy?

The proposed evaluation will compare AI-generated estimated marks with teacher-assigned marks.

The project will consider:

- Mean Absolute Error (MAE).
- Root Mean Squared Error (RMSE).
- Agreement analysis between AI-generated and teacher-assigned marks.

These measures will help evaluate how closely the automated assessment results correspond to teacher evaluations.

## Q22. Can AI completely replace teachers in assessment?

No.

The purpose of Note AI is to assist teachers by generating preliminary assessment results.

Teachers will retain the ability to review answers and adjust estimated marks. Human supervision is important because AI-generated assessments can contain errors or overlook context.

---

# 5. System Architecture and Technology Questions

## Q23. What is your proposed technology stack?

**Frontend**
- React.js
- Tailwind CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**AI and Machine Learning**
- Python
- PyTorch
- Hugging Face Transformers
- Sentence-Transformers

**Natural Language Processing**
- NLTK
- Scikit-learn
- KeyBERT

**Document Processing**
- PyMuPDF
- python-docx

**Development and Testing**
- VS Code
- Git
- GitHub
- Postman
- Docker
- Google Colab

The final models, libraries, and deployment services may be refined based on experiments and implementation feasibility.

## Q24. Why did you choose React.js?

React.js is a JavaScript library for building user interfaces.

It supports reusable components, state management, and the development of responsive and interactive web applications.

It is suitable for creating separate interfaces for students, teachers, and administrators.

## Q25. Why Node.js and Express.js?

Node.js provides a JavaScript runtime for server-side development.

Express.js provides a framework for building backend APIs.

Together, they will handle application requests, authentication, database operations, and communication with the Python AI service.

## Q26. Why MongoDB Atlas?

MongoDB is a document-oriented NoSQL database.

It stores data in flexible document structures, which is suitable for managing application information such as users, uploaded documents, assessments, questions, and results.

MongoDB Atlas provides a managed cloud database service.

## Q27. Why use Python for the AI service?

Python has a strong ecosystem of machine-learning and natural language processing libraries.

Libraries such as PyTorch, Hugging Face Transformers, and Sentence-Transformers support the proposed AI functionality.

Separating the AI service from the Node.js backend also allows the AI components to be developed and tested independently.

## Q28. How will the frontend, backend, database, and AI service communicate?

The React frontend will send requests to the Node.js and Express backend through APIs.

The backend will manage application logic, authentication, and database operations.

When an AI operation is required, the backend will communicate with the Python AI service.

The AI service will process the request and return the generated result to the backend, which will then send the response to the frontend.

## Q29. What is the purpose of PyMuPDF and python-docx?

PyMuPDF is a Python library used to work with PDF documents, including text extraction.

python-docx is used to read and work with Microsoft Word DOCX documents.

These libraries will support the document-processing module.

## Q30. What is the purpose of Google Colab?

Google Colab provides a cloud-based Python notebook environment.

It can be used to experiment with machine-learning models, test NLP techniques, and evaluate AI components without requiring all experiments to run on the local development machine.

---

# 6. Methodology and Project Planning Questions

## Q31. Which software development methodology will you follow?

The project will follow an iterative and incremental development methodology.

The application will be divided into manageable modules. Each module will be developed, tested, refined, and integrated progressively.

## Q32. Why did you choose this methodology?

Note AI contains several independent components, including document processing, summarisation, question generation, RAG, and automated assessment.

Developing and testing these components incrementally will make it easier to identify errors, refine individual modules, and integrate them into the complete system.

## Q33. What are the project phases?

**Phase 0 – Domain Study and Proposal**
- Literature review.
- Research gap identification.
- Problem statement.
- Project proposal.

**Phase 1 – System Design**
- Requirements analysis.
- SRS documentation.
- Architecture.
- Database design.
- UML diagrams.

**Phase 2 – Development and Implementation**
- Frontend development.
- Backend development.
- AI modules.
- Database integration.
- System integration.

**Phase 3 – Testing and Evaluation**
- Functional testing.
- Integration and system testing.
- AI evaluation.
- Bug fixing and optimisation.

**Final Submission**
- Final report.
- Demonstration.
- Presentation.
- Viva.

## Q34. What is the proposed project duration?

The presentation contains a provisional 16-week plan.

- Weeks 1–3: Phase 0.
- Weeks 4–6: Phase 1.
- Weeks 7–12: Phase 2.
- Weeks 13–15: Phase 3.
- Week 16: Final submission.

The schedule will be adjusted according to the official college timetable.

## Q35. What is the Review 2 target?

The proposed target is at least 60% implementation completion by Review 2.

---

# 7. Limitations and Future Scope

## Q36. What are the limitations of your project?

The initial version has the following limitations:

1. Initial document support is limited to PDF, DOCX, and TXT.
2. Scanned documents and handwritten content may require OCR support.
3. AI-generated summaries and questions may contain inaccuracies.
4. Automated assessment marks may differ from teacher-assigned marks.
5. The initial implementation primarily focuses on English-language content.
6. AI performance may depend on available hardware and computational resources.
7. Some services may require internet connectivity.
8. AI-generated marks will remain subject to teacher review.

## Q37. How will you handle incorrect AI-generated answers?

The system will use document-grounded retrieval where applicable and will provide relevant source references.

The generated output will still need evaluation. Teachers will be able to review assessment results, and the system's AI components will be tested for accuracy and reliability.

## Q38. What are the possible future improvements?

Possible future improvements include:

- OCR for scanned documents.
- Support for additional document formats.
- Multilingual educational content.
- Improved question-generation models.
- Advanced assessment and feedback methods.
- Additional learning analytics.
- Better retrieval and source-grounding mechanisms.
- More extensive evaluation using teacher-labelled datasets.

These are possible extensions and are not all part of the initial project scope.

---

# 8. Testing and Evaluation Questions

## Q39. How will you test your application?

The project will use:

- Unit testing.
- Integration testing.
- System testing.
- Functional testing.
- Authentication and authorization testing.
- Performance testing.
- AI output quality evaluation.

## Q40. How will you evaluate the quality of generated summaries and questions?

The generated summaries and questions will need to be checked for relevance, correctness, clarity, and consistency with the uploaded educational content.

Where possible, teacher or human evaluation will be used to assess the quality of the generated outputs.

The exact evaluation procedure and criteria will be finalised during implementation and testing.

## Q41. How will you protect user data?

The proposed system will consider:

- Secure authentication.
- Role-based access control.
- Restricted access to uploaded documents.
- Secure handling of user information.
- Protection of credentials and API keys.
- Appropriate database access controls.

The implementation will follow suitable security practices during development.

---

# 9. Difficult Questions the Review Panel May Ask

## Q42. Is your project already developed?

No. This presentation is for Review 0, which is the project proposal stage.

The research review, proposal, initial architecture, technology selection, and project planning have been prepared. Implementation will follow the requirements and system-design phases.

## Q43. How will you prove that your project is useful?

The system will be evaluated through functional testing and AI quality assessment.

For the automated assessment module, AI-generated marks will be compared with teacher-assigned marks using MAE, RMSE, and agreement analysis.

The usefulness of the learning features will also be assessed through their output quality and relevance to uploaded educational content.

## Q44. What if the AI gives incorrect marks?

The system will present marks as estimates, not guaranteed results.

Teachers can review the student's answer and adjust the marks. The assessment model will also be evaluated and refined using teacher-evaluated answers.

## Q45. What if a student writes a correct answer using completely different wording?

This is one reason the proposed system uses semantic similarity rather than relying only on exact keyword matching.

Sentence embeddings can help compare the meanings of answers even when their wording differs.

Keyword coverage and rubric alignment will provide additional evaluation information.

## Q46. Why should the panel approve this project?

Note AI addresses practical challenges faced by both students and teachers.

It combines several AI and NLP techniques in an educational application and includes a teacher-supervised assessment approach.

The project also provides opportunities to study document processing, transformer-based models, semantic similarity, retrieval-augmented generation, and automated answer evaluation.

The proposed work is technically achievable using the selected technologies, subject to implementation and experimental evaluation.

---

# 10. Important Concepts to Revise Before Review 0

Make sure you can explain these concepts in your own words:

| Concept | What you should understand |
|---|---|
| Artificial Intelligence | Machines performing tasks that typically require human intelligence |
| Natural Language Processing | Processing and understanding human language using computational techniques |
| Transformer | A neural network architecture based on attention mechanisms |
| BERT | A transformer-based language representation model |
| BART | A denoising sequence-to-sequence transformer model |
| Sentence-BERT | A method for generating sentence embeddings |
| Embeddings | Numerical vector representations of text |
| Cosine Similarity | A measure of similarity between two vectors |
| RAG | Retrieval-Augmented Generation |
| Semantic Similarity | Similarity between the meanings of two text passages |
| Keyword Extraction | Identifying important terms and concepts |
| Marking Rubric | A structured set of criteria used to evaluate answers |
| MAE | Mean Absolute Error |
| RMSE | Root Mean Squared Error |
| MongoDB | A document-oriented NoSQL database |
| API | An interface through which software components communicate |

---

# 11. Presentation Preparation Checklist

## Before Review 0

- [ ] Understand the problem statement.
- [ ] Explain the project aim and objectives.
- [ ] Understand all three user roles.
- [ ] Explain the seven main feature groups.
- [ ] Understand the ten selected research papers.
- [ ] Explain the research gap without claiming that no comparable systems exist.
- [ ] Explain the proposed architecture.
- [ ] Understand the responsibility of each technology.
- [ ] Explain RAG and Sentence-BERT.
- [ ] Explain the provisional assessment formula.
- [ ] Understand the project limitations.
- [ ] Explain the 16-week provisional timeline.
- [ ] Prepare answers to the panel questions.
- [ ] Rehearse the complete presentation.
- [ ] Check that the PowerPoint and speaker notes are ready.

## Important Reminders

1. Do not claim that Note AI is already implemented.
2. Do not describe provisional scoring weights as experimentally validated.
3. Do not claim that AI can replace teachers.
4. Do not claim that no comparable educational platforms exist.
5. Explain that the 16-week timeline is provisional.
6. Distinguish proposed technologies from technologies already integrated.
7. If you do not know an answer, explain what you understand and how you plan to investigate it.

---

**End of Review 0 Viva Preparation**