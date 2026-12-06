# PROJECT PROPOSAL

## AI-Powered Smart Learning and Automated Assessment System

**Application Name:** Note AI  
**Tagline:** Learn smarter. Assess better.

**Submitted by:** Akhil K B  
**Course:** Bachelor of Computer Applications (BCA)  
**Institution:** KMM College of Arts and Science, Chowara, Aluva  
**University:** Mahatma Gandhi University  

---

# 1. Introduction

Artificial Intelligence (AI) and Natural Language Processing (NLP) are increasingly being used to improve educational experiences. These technologies provide opportunities to automate learning-related activities, support students in understanding educational materials, and assist teachers in evaluating student performance.

Students often spend considerable time preparing notes, identifying important concepts, creating practice questions, and revising large amounts of study material. Teachers also spend significant time preparing assessments and evaluating descriptive answers.

The proposed project, **AI-Powered Smart Learning and Automated Assessment System**, aims to develop an AI-powered web application called **Note AI**. The platform will allow users to upload educational documents and use artificial intelligence to generate summaries, extract important concepts, create practice questions, and answer questions based on the uploaded material.

The system will also provide an automated assessment module that evaluates descriptive student answers using semantic similarity, keyword coverage, and teacher-defined marking rubrics. Teachers will be able to review and adjust AI-generated marks.

The main objective is to create an integrated learning and assessment platform that supports students and assists teachers through AI-based educational tools.

# 2. Problem Statement

Students frequently depend on manually prepared notes, textbooks, and separate online platforms to understand and revise educational materials. Preparing summaries, identifying important concepts, and generating practice questions can be time-consuming.

Teachers also face challenges when evaluating descriptive answers. Students may express the same concept using different words or sentence structures, making simple keyword-based evaluation insufficient.

Traditional automated assessment approaches may fail to consider semantic meaning, completeness, and the relevance of an answer. Similarly, using semantic similarity alone does not guarantee that an answer is factually correct or contains all required concepts.

There is a need for an integrated platform that combines AI-assisted learning tools with an explainable and teacher-supervised automated assessment system.

Therefore, this project proposes the development of Note AI, a web-based platform that processes educational documents, generates learning materials, provides document-grounded question answering, and assists in evaluating descriptive answers.

# 3. Aim and Objectives

## 3.1 Aim

To develop an AI-powered web application that supports learning through automated educational content generation and document-based question answering, while assisting teachers in evaluating descriptive answers.

## 3.2 Objectives

1. Develop a web application that allows users to upload educational documents in PDF, DOCX, and TXT formats.
2. Extract and process text from uploaded documents.
3. Generate concise summaries of educational materials using NLP techniques.
4. Identify important concepts and keywords from uploaded documents.
5. Automatically generate multiple-choice, short-answer, and long-answer questions.
6. Implement document-grounded question answering using Retrieval-Augmented Generation (RAG).
7. Develop an assessment module that evaluates descriptive answers using semantic similarity, keyword coverage, and teacher-defined rubrics.
8. Generate estimated marks and meaningful feedback for student answers.
9. Provide teachers with assessment creation, answer review, and mark adjustment capabilities.
10. Evaluate the functionality and performance of the developed system using suitable testing methods and evaluation metrics.

# 4. Proposed System

Note AI will be a web-based educational platform with three primary user roles:

- **Admin:** Manages users and oversees the platform.
- **Teacher:** Uploads learning materials, creates assessments, defines marking rubrics, and reviews student submissions.
- **Student:** Accesses learning materials, generates study resources, attempts assessments, and views feedback.

The system will contain the following major modules:

## 4.1 User Management

- User registration and login.
- Role-based access control.
- Separate interfaces for administrators, teachers, and students.
- Secure authentication and authorization.

## 4.2 Document Processing

- Upload PDF, DOCX, and TXT files.
- Extract text from supported documents.
- Preprocess extracted text.
- Divide large documents into manageable sections for AI processing.

## 4.3 AI-Based Summarisation

- Generate summaries from uploaded documents.
- Provide concise learning materials.
- Support section-wise summarisation where applicable.

## 4.4 Important Concept and Keyword Extraction

- Identify important concepts.
- Extract relevant keywords.
- Help students identify important topics for revision.

## 4.5 Automatic Question Generation

- Generate multiple-choice questions (MCQs).
- Generate short-answer questions.
- Generate long-answer questions.
- Generate questions based on uploaded educational content.

## 4.6 Document-Based Question Answering

- Allow students to ask questions about uploaded documents.
- Retrieve relevant information from document sections.
- Generate answers using Retrieval-Augmented Generation.
- Provide relevant source references from the uploaded material.

## 4.7 Automated Assessment

- Allow teachers to create assessments.
- Store reference answers and marking rubrics.
- Accept descriptive student answers.
- Evaluate answers using semantic similarity, keyword coverage, and rubric alignment.
- Generate estimated marks and feedback.

## 4.8 Teacher Review

- Display AI-generated assessment results.
- Allow teachers to review student answers.
- Allow teachers to adjust estimated marks.
- Maintain teacher supervision over assessment decisions.

## 4.9 Student Performance

- Display assessment results.
- Provide feedback on submitted answers.
- Show available performance information.
- Help students identify areas requiring improvement.

# 5. Project Scope

The project focuses on developing an AI-powered educational web application that combines document processing, intelligent learning assistance, and automated assessment.

The initial system will support:

- PDF, DOCX, and TXT document uploads.
- Text extraction and preprocessing.
- AI-generated summaries.
- Important concept and keyword extraction.
- MCQ, short-answer, and long-answer question generation.
- Document-grounded question answering.
- Teacher-created assessments.
- Reference answers and marking rubrics.
- Automated descriptive answer evaluation.
- Estimated marks and feedback.
- Teacher review and mark adjustment.
- Student assessment results.

The application will primarily target students and teachers who need tools for learning, revision, assessment preparation, and evaluation.

# 6. Project Limitations

The initial implementation will have the following limitations:

1. Support will initially be limited to PDF, DOCX, and TXT files.
2. Scanned documents and handwritten content may require OCR support, which may not be included in the initial version.
3. AI-generated summaries and questions may occasionally contain inaccurate or incomplete information.
4. Automated assessment results may differ from human evaluation.
5. The initial implementation will primarily focus on English-language educational content.
6. AI model performance may depend on available hardware and computational resources.
7. Internet connectivity may be required for selected services and model integrations.
8. AI-generated marks will be treated as estimated results and will remain subject to teacher review.
9. The project will not attempt to replace teachers or provide a complete institutional Learning Management System.

# 7. Feasibility Analysis

## 7.1 Technical Feasibility

The project is technically feasible using available open-source technologies and frameworks.

The proposed system will use React.js for the frontend, Node.js and Express.js for backend development, MongoDB Atlas for database management, and Python-based AI and NLP libraries for intelligent features.

Libraries such as Hugging Face Transformers, PyTorch, Sentence-Transformers, PyMuPDF, and python-docx can support the AI and document-processing requirements.

## 7.2 Economic Feasibility

The project can be developed primarily using free and open-source technologies.

Development tools such as Visual Studio Code, Git, GitHub, Python, Node.js, and MongoDB Atlas provide accessible development environments.

However, additional expenses may arise from cloud hosting, storage, paid AI APIs, domain registration, or higher computational requirements.

## 7.3 Operational Feasibility

The system will provide a web-based interface accessible through modern browsers.

Students and teachers will be able to use the platform without installing specialised desktop software. Separate user roles and interfaces will help organise the learning and assessment workflows.

## 7.4 Schedule Feasibility

The project will follow a phased development approach covering research, requirements analysis, system design, implementation, testing, and final documentation.

A provisional project timeline is included in Section 11.

## 7.5 Legal and Ethical Feasibility

The project will consider user privacy, secure authentication, access control, educational content copyright, and responsible AI usage.

Automated assessment results will be presented as AI-generated estimates rather than guaranteed human-equivalent judgments. Teacher supervision will be maintained.

# 8. Project Methodology

The project will follow an **iterative and incremental development methodology**. The system will be divided into manageable modules, developed and tested progressively, and integrated into the final application.

## 8.1 Requirement Analysis

- Identify the needs of students, teachers, and administrators.
- Define functional and non-functional requirements.
- Identify the required AI and NLP capabilities.
- Define the scope and limitations of the system.

## 8.2 System Design

- Design the system architecture.
- Prepare use-case diagrams and data flow diagrams.
- Design the database structure.
- Prepare UML diagrams.
- Design user interfaces and application workflows.

## 8.3 System Development

The application will be divided into three primary layers:

**Frontend Layer**
- React.js
- Tailwind CSS
- React Router
- Axios or Fetch API

**Backend Layer**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT authentication

**AI Service Layer**
- Python
- Hugging Face Transformers
- PyTorch
- Sentence-Transformers
- NLP and document-processing libraries

## 8.4 AI and NLP Implementation

The AI modules will be developed and evaluated separately before integration.

The proposed techniques include:

- Transformer-based text summarisation.
- Keyword and concept extraction.
- Automatic question generation.
- Sentence embeddings.
- Semantic similarity.
- Retrieval-Augmented Generation.
- Rubric-based answer evaluation.

The final selection of models and algorithms will depend on experimental results, available resources, and implementation feasibility.

## 8.5 Automated Assessment Method

The proposed assessment module will consider three major factors:

1. Semantic similarity between the student's answer and the reference answer.
2. Coverage of important keywords and concepts.
3. Alignment with teacher-defined marking rubrics.

A provisional scoring model is:

S = M × (0.40C + 0.25K + 0.35R)

Where:

- S = Estimated score.
- M = Maximum marks.
- C = Semantic similarity score.
- K = Keyword and concept coverage score.
- R = Rubric alignment score.

All component scores will be normalised to a common scale between 0 and 1 before calculating the estimated score. The weights are provisional experimental values and will be tested and adjusted using teacher-evaluated answers. The formula will not be treated as a validated scoring model before evaluation.

## 8.6 Testing and Evaluation

The system will undergo:

- Unit testing.
- Integration testing.
- System testing.
- Functional testing.
- Authentication and authorization testing.
- Performance testing.
- AI output quality evaluation.

The AI assessment module will be evaluated by comparing its results with teacher-assigned marks using suitable metrics such as Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and agreement analysis.

# 9. Tools and Technologies

| Category | Proposed Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Programming Languages | JavaScript, Python, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Database ODM | Mongoose |
| Authentication | JWT, bcrypt |
| AI Framework | Hugging Face Transformers |
| Deep Learning | PyTorch |
| Semantic Similarity | Sentence-Transformers |
| NLP | NLTK, Scikit-learn, KeyBERT |
| Document Processing | PyMuPDF, python-docx |
| Retrieval-Augmented Generation | Embeddings and vector search |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |
| API Testing | Postman |
| Python Testing | Pytest |
| JavaScript Testing | Jest or Vitest |
| Containerisation | Docker, Docker Compose |
| AI Experimentation | Google Colab |

The final AI models, vector database, and deployment services will be selected based on feasibility and experimental results.

# 10. Expected Outcomes

The expected outcome is a functional web-based application that integrates AI-powered learning assistance and automated assessment.

The system is expected to provide:

1. A responsive web application with student, teacher, and administrator roles.
2. Educational document upload and text extraction.
3. AI-generated summaries.
4. Important concept and keyword extraction.
5. Automatic generation of different question types.
6. Document-grounded question answering.
7. Teacher-created assessments and marking rubrics.
8. Automated descriptive answer evaluation.
9. Estimated marks and feedback.
10. Teacher review and mark adjustment.
11. Student assessment results and performance information.

The project will also produce technical and academic documentation, system diagrams, testing records, evaluation results, and a final project report.

# 11. Project Timeline

The following is a provisional 16-week development schedule. It will be adjusted according to the official academic calendar and project review dates.

| Phase | Activities | Duration |
|---|---|---|
| Phase 0 | Literature review, research gap, proposal preparation | Weeks 1–3 |
| Phase 1 | Requirements analysis, SRS, system design, database design | Weeks 4–6 |
| Phase 2 | Frontend, backend, AI modules, and system integration | Weeks 7–12 |
| Phase 3 | Testing, AI evaluation, optimisation, and final demonstration | Weeks 13–15 |
| Final Submission | Final report, presentation, demonstration, and submission | Week 16 |

## 11.1 Major Milestones

| Milestone | Target |
|---|---|
| Review 0 – Proposal Approval | Week 3 |
| Review 1 – Design Review | Week 6 |
| Review 2 – Development Progress (60%) | Week 12 |
| Review 3 – Final Internal Demonstration | Week 15 |
| Final Project Submission | Week 16 |

A detailed activity-wise Gantt chart is maintained separately in `PROJECT_TIMELINE.md`.

# 12. Conclusion

The proposed AI-Powered Smart Learning and Automated Assessment System aims to provide an integrated platform that supports students and teachers through artificial intelligence and natural language processing.

By combining document processing, automated summarisation, question generation, document-grounded question answering, and descriptive answer assessment, Note AI seeks to make learning and evaluation more efficient.

The project will also investigate the effectiveness of combining semantic similarity, keyword coverage, and rubric-based evaluation for descriptive answers. Teacher supervision will remain an important part of the assessment process.

The successful implementation of this project is expected to demonstrate the practical application of AI and NLP technologies in an educational environment.

---

**End of Project Proposal**