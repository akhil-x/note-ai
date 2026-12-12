# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## AI-Powered Smart Learning and Automated Assessment System

**Application:** Note AI
**Tagline:** Learn smarter. Assess better.
**Student:** Akhil K B
**Programme:** Bachelor of Computer Applications (BCA)
**College:** KMM College of Arts and Science, Chowara, Aluva
**University:** Mahatma Gandhi University
**Semester:** Sixth Semester | **Academic year:** 2026–2027
**Course code:** MG6SECBCA300 | **Course:** Software Development Lab
**Version:** 1.0 | **Status:** Draft for review | **Date:** 12 December 2026

> This document describes a proposed system. It does not claim that features have been implemented, tested, approved or validated. Requirements and targets must be reviewed with the project supervisor and adjusted to actual college expectations and available resources.

## Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 0.1 | 12 December 2026 | Initial consolidated SRS draft | Draft |
| 1.0 | To be confirmed | Revised after supervisor review | Pending |

## Table of Contents

1. Introduction
2. Overall System Description
3. Functional Requirements
4. Non-Functional Requirements
5. External Interface Requirements
6. Constraints, Assumptions and Dependencies
7. Use Case Specifications
8. Data Requirements
9. Acceptance Criteria and Traceability
10. Appendices

---

# 1. INTRODUCTION

## 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional and non-functional requirements of Note AI, an AI-powered smart learning and automated assessment system. It describes intended capabilities, user roles, interfaces, operating environment, constraints, data requirements and acceptance criteria. It will guide design, implementation, testing and evaluation and establish a shared understanding among the student developer, project supervisor and academic evaluators.

## 1.2 Scope

Note AI is proposed as a web-based educational application combining AI-assisted learning support with teacher-supervised assessment of descriptive answers.

The system is intended to help students work with educational documents by generating summaries, identifying concepts, creating practice questions and answering questions using relevant content from selected documents. It is also intended to help teachers create assessments, define reference answers and rubrics, and review AI-generated assessment estimates.

Primary roles:
- **Student:** Uploads permitted study materials, uses learning tools, attempts assigned assessments and views released results.
- **Teacher:** Manages teaching materials, creates assessments, provides reference answers and rubrics, reviews submissions and finalises marks.
- **Admin:** Manages user accounts, roles and platform access.

Initial scope:
1. Authentication and role-based access.
2. Upload and processing of PDF, DOCX and TXT documents.
3. Text extraction.
4. AI-assisted summarisation.
5. Keyword and concept extraction.
6. Generation of MCQ, short-answer and long-answer practice questions.
7. Document-grounded question answering using retrieval.
8. Teacher-created assessments, reference answers and rubrics.
9. Student assessment submissions.
10. AI-assisted descriptive-answer evaluation estimates.
11. Teacher review and modification of estimated marks.
12. Student results and basic performance information.
13. Basic administrative user management.

The initial implementation is planned primarily for English-language content. Scanned documents, handwriting, additional languages, proctoring and advanced analytics are not confirmed initial-scope features. Note AI is intended to assist learning and assessment workflows, not replace teachers or make unsupervised final assessment decisions.

## 1.3 Intended Audience

| Audience | Interest |
|---|---|
| Student developer | Understand and implement requirements |
| Project supervisor | Review scope, requirements and design |
| Head of Department | Understand the proposed project |
| Evaluation panel | Assess completeness and feasibility |
| Teachers | Understand learning and assessment workflows |
| Students | Understand application features |

## 1.4 Definitions and Abbreviations

| Term | Definition |
|---|---|
| AI | Artificial Intelligence |
| API | Application Programming Interface |
| DB | Database |
| DOCX | Microsoft Word Open XML document format |
| FR | Functional Requirement |
| JWT | JSON Web Token |
| MCQ | Multiple-Choice Question |
| NLP | Natural Language Processing |
| NFR | Non-Functional Requirement |
| PDF | Portable Document Format |
| RAG | Retrieval-Augmented Generation |
| RBAC | Role-Based Access Control |
| SRS | Software Requirements Specification |
| TXT | Plain text file |
| UI / UX | User Interface / User Experience |
| Embedding | Numerical representation of text used for semantic comparison or retrieval |
| Reference answer | Teacher-provided answer used as an assessment reference |
| Rubric | Teacher-defined assessment criteria and marking guidance |
| Semantic similarity | Computational estimate of how closely text passages relate in meaning |

## 1.5 References

Supporting project artefacts:
1. Note AI Project Proposal.
2. Note AI Literature Review.
3. Note AI Research Comparison.
4. Note AI Research Paper List.
5. Note AI Project Gantt Chart.
6. IEEE 29148, *Systems and software engineering — Life cycle processes — Requirements engineering*, used as general requirements-engineering guidance.

Research-paper details must be taken from the maintained project research files. This SRS does not introduce additional research-paper claims.

## 1.6 Document Overview

Section 1 introduces the project. Section 2 describes the product and users. Section 3 defines functional behaviour. Section 4 defines quality requirements. Section 5 describes interfaces. Section 6 records constraints and dependencies. Section 7 describes use cases. Section 8 defines data requirements. Section 9 defines verification criteria and traceability. Section 10 contains appendices.

---

# 2. OVERALL SYSTEM DESCRIPTION

## 2.1 Product Perspective

Note AI is proposed as a modular web application with four logical layers:

1. **Frontend:** React.js and Tailwind CSS interfaces for students, teachers and administrators.
2. **Backend:** Node.js and Express.js for APIs, authentication, authorisation and business logic.
3. **AI service:** Python-based service for document processing and selected NLP or machine-learning tasks.
4. **Database:** MongoDB Atlas with Mongoose for application records and metadata.

The backend coordinates requests between the frontend, database and AI service. The AI service performs selected language-processing tasks. The database persists application data and does not itself perform AI inference.

Typical request flow: the frontend sends an authenticated request; the backend validates identity, role and requested operation; the backend reads or writes permitted data and may call the AI service; the backend validates the result and returns it to the frontend.

## 2.2 Product Functions

- User registration, login and role-based access.
- Document upload, validation, extraction and management.
- Summary generation and keyword/concept extraction.
- Practice-question generation.
- Retrieval of relevant passages and document-grounded Q&A.
- Teacher assessment creation and rubric management.
- Student assessment submissions.
- AI-assisted descriptive-answer evaluation.
- Teacher review and finalisation of marks.
- Student result viewing and teacher performance monitoring.
- Administrative user and access management.

## 2.3 User Classes and Characteristics

### Student
Students use learning support and assigned assessments. They are expected to have basic computer and browser skills. They may manage permitted profile information, upload authorised documents, generate learning material, ask questions about permitted documents, attempt assigned assessments and view released results. They must not access another student's private documents, submissions or unreleased results.

### Teacher
Teachers manage learning materials and assessment workflows. They may create assessments, questions, reference answers and rubrics; assign assessments; view authorised submissions; review AI estimates; modify and finalise marks; and view relevant student performance information.

### Admin
Administrators manage accounts, roles and platform access. Administrative permissions should be limited to necessary platform functions. Admin access does not automatically imply unrestricted access to private document contents or student answers.

## 2.4 Operating Environment

**Client:** Windows, macOS or Linux; current supported versions of Chrome, Edge, Firefox or equivalent modern browsers; responsive web interface; network connectivity.

**Server:** Node.js, Express.js, Python AI service and MongoDB Atlas. Mongoose is proposed for data modelling. Selected AI libraries may include Hugging Face Transformers, PyTorch and Sentence-Transformers.

**Development:** Visual Studio Code, Git, GitHub and Google Colab where appropriate. Docker may be considered if useful and feasible. Hosting and deployment choices remain design decisions.

## 2.5 Design and Implementation Constraints

1. Work must fit the college-approved academic schedule.
2. The proposed stack is React.js, Node.js/Express, Python and MongoDB Atlas.
3. Initial document support is PDF, DOCX and TXT.
4. The AI service must communicate with the backend through a defined interface.
5. Authentication and role-based access must protect restricted functions and data.
6. AI assessment outputs are estimates and must be reviewable by teachers.
7. Model and retrieval choices depend on compatibility, resources, licence, latency and cost.
8. External services may impose availability, rate, privacy or usage constraints.
9. Text extraction quality may vary by document structure and encoding.
10. Invalid files and processing failures must be handled safely.

## 2.6 User Documentation

The completed application should include guidance for registration, login, role navigation, document upload, learning tools, document Q&A, assessment creation and attempts, AI estimate review, mark finalisation, results and basic administration. Technical documentation should describe architecture, database, APIs, configuration and deployment.

## 2.7 Assumptions and Dependencies

Assumptions:
- Users have a supported browser and suitable network connection.
- Users provide valid account information.
- Files are supported and within configured size limits.
- Documents contain extractable text or a suitable extraction process is available.
- Teachers provide meaningful reference answers and rubrics.
- Required libraries and models are available under suitable licences.
- Database and application services are accessible.
- Initial content is primarily English.
- AI outputs may contain errors and require review.
- Teachers retain responsibility for final assessment decisions.

Dependencies include database and hosting availability, selected models and libraries, document-processing compatibility, computing resources, network access and supervisor/college feedback.

---

# 3. FUNCTIONAL REQUIREMENTS

## 3.1 Conventions

**Shall** indicates required behaviour within the approved scope. **Should** indicates desirable behaviour that may be deferred. Priority: High = core; Medium = important support; Low = optional enhancement. Requirement IDs should be retained when linking design, implementation and tests.

## 3.2 Authentication and User Management (FR-AUTH)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-AUTH-001 | The system shall allow permitted users to register with required account information. | Student/Teacher | High |
| FR-AUTH-002 | The system shall validate credentials during login. | All | High |
| FR-AUTH-003 | The system shall authenticate users before protected operations. | All | High |
| FR-AUTH-004 | The system shall associate each account with an authorised role. | System | High |
| FR-AUTH-005 | The system shall enforce role-based access to protected functions. | System | High |
| FR-AUTH-006 | The system shall allow authenticated users to log out. | All | High |
| FR-AUTH-007 | The system shall reject unauthenticated access to protected resources. | System | High |
| FR-AUTH-008 | The system should allow users to view and update permitted profile information. | Student/Teacher | Medium |
| FR-AUTH-009 | The system shall provide an appropriate response when registration or login validation fails. | System | High |

## 3.3 Document Management (FR-DOC)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-DOC-001 | The system shall allow authorised users to upload educational documents. | Student/Teacher | High |
| FR-DOC-002 | The initial implementation shall support PDF, DOCX and TXT formats. | System | High |
| FR-DOC-003 | The system shall validate file type and configured size limits. | System | High |
| FR-DOC-004 | The system shall extract readable text from supported documents where technically possible. | System | High |
| FR-DOC-005 | The system shall record filename, owner and upload time as document metadata. | System | High |
| FR-DOC-006 | The system shall associate each document with its owner or authorised context. | System | High |
| FR-DOC-007 | The system shall allow authorised users to list and view permitted documents. | Student/Teacher | High |
| FR-DOC-008 | The system shall allow authorised deletion subject to retention rules. | Student/Teacher | Medium |
| FR-DOC-009 | The system shall inform users when upload or extraction fails. | System | Medium |
| FR-DOC-010 | The system shall make processed content available to authorised learning and retrieval functions. | System | High |
| FR-DOC-011 | The system shall prevent access to documents by unauthorised users. | System | High |

## 3.4 Learning Assistance (FR-LEARN)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-LEARN-001 | The system shall allow an authorised user to request a summary of a processed document. | Student/Teacher | High |
| FR-LEARN-002 | The system shall generate a summary from extracted document content. | System | High |
| FR-LEARN-003 | The system shall display the generated summary. | System | High |
| FR-LEARN-004 | The system shall handle empty, insufficient or unreadable extracted content. | System | Medium |
| FR-LEARN-005 | The system should support summary options if included in final design. | Student/Teacher | Low |
| FR-LEARN-006 | The system shall identify important keywords from processed content. | System | High |
| FR-LEARN-007 | The system should identify important concepts or topics. | System | Medium |
| FR-LEARN-008 | The system shall display extracted keywords and concepts. | System | Medium |
| FR-LEARN-009 | The system shall generate multiple-choice practice questions. | System | High |
| FR-LEARN-010 | The system shall generate short-answer practice questions. | System | High |
| FR-LEARN-011 | The system should generate long-answer practice questions. | System | Medium |
| FR-LEARN-012 | For generated MCQs, the system shall provide options and an expected answer where supported. | System | High |
| FR-LEARN-013 | The system shall display generated questions. | System | High |
| FR-LEARN-014 | The system should allow question regeneration if supported by final design. | Student/Teacher | Low |

Generated content must be identified as AI-generated and may require verification.

## 3.5 Document-Grounded Question Answering (FR-QA)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-QA-001 | The system shall allow authorised users to ask questions about selected documents or permitted document sets. | Student/Teacher | High |
| FR-QA-002 | The system shall retrieve relevant passages from authorised content. | System | High |
| FR-QA-003 | The system shall use retrieved passages as context when generating an answer. | System | High |
| FR-QA-004 | The system shall display the generated answer. | System | High |
| FR-QA-005 | The system should display supporting passages or source references where feasible. | System | Medium |
| FR-QA-006 | The system shall respond appropriately when relevant information cannot be found. | System | High |
| FR-QA-007 | The system shall enforce document permissions during retrieval. | System | High |
| FR-QA-008 | The system should communicate uncertainty where supported by the selected method. | System | Medium |

RAG is the proposed approach. The embedding model, retrieval method, vector store and language model remain subject to implementation evaluation.

## 3.6 Assessment Management (FR-ASSESS)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-ASSESS-001 | The system shall allow an authorised teacher to create an assessment. | Teacher | High |
| FR-ASSESS-002 | The system shall allow a teacher to enter a title and instructions. | Teacher | High |
| FR-ASSESS-003 | The system shall allow a teacher to add questions. | Teacher | High |
| FR-ASSESS-004 | The system shall allow a teacher to define maximum marks for each question. | Teacher | High |
| FR-ASSESS-005 | The system shall allow a teacher to provide reference answers for descriptive questions. | Teacher | High |
| FR-ASSESS-006 | The system shall allow a teacher to define rubrics or marking guidance. | Teacher | High |
| FR-ASSESS-007 | The system shall allow a teacher to assign or publish an assessment to authorised students. | Teacher | High |
| FR-ASSESS-008 | The system shall allow students to view assessments assigned to them. | Student | High |
| FR-ASSESS-009 | The system shall allow students to submit answers. | Student | High |
| FR-ASSESS-010 | The system shall record submissions and relevant submission time. | System | High |
| FR-ASSESS-011 | The system shall prevent unauthorised access to assessments and submissions. | System | High |
| FR-ASSESS-012 | The system should support availability dates or deadlines if required by the final workflow. | Teacher | Medium |

## 3.7 AI-Assisted Answer Evaluation (FR-EVAL)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-EVAL-001 | The system shall retrieve a submitted descriptive answer when evaluation is requested. | System | High |
| FR-EVAL-002 | The system shall compare the submitted answer with the teacher's reference answer. | System | High |
| FR-EVAL-003 | The system shall calculate or obtain semantic similarity using the selected method. | System | High |
| FR-EVAL-004 | The system shall assess relevant keyword or concept coverage using the selected method. | System | High |
| FR-EVAL-005 | The system shall consider configured rubric criteria when generating an estimate. | System | High |
| FR-EVAL-006 | The system shall generate an estimated mark within the question's maximum mark limit. | System | High |
| FR-EVAL-007 | The system should generate explanatory feedback where supported. | System | Medium |
| FR-EVAL-008 | The system shall make the estimate and feedback available to an authorised teacher. | System | High |
| FR-EVAL-009 | The system shall allow the teacher to modify the estimated mark. | Teacher | High |
| FR-EVAL-010 | The system shall record the teacher-finalised mark separately from the AI estimate. | System | High |
| FR-EVAL-011 | The system shall distinguish AI estimates from teacher-finalised results. | System | High |
| FR-EVAL-012 | The system shall not present an AI estimate as final before required teacher review. | System | High |

The proposed scoring approach may consider semantic similarity, concept coverage and rubric alignment. The formula and weights in the project proposal are provisional and require experimental evaluation. No validated accuracy is claimed.

## 3.8 Reporting (FR-REPORT)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-REPORT-001 | The system shall allow students to view released assessment results. | Student | High |
| FR-REPORT-002 | The system shall display teacher-finalised marks as official results. | System | High |
| FR-REPORT-003 | The system should allow students to view released feedback. | Student | Medium |
| FR-REPORT-004 | The system shall allow teachers to view results they are authorised to manage. | Teacher | High |
| FR-REPORT-005 | The system should provide basic performance summaries to authorised teachers. | Teacher | Medium |
| FR-REPORT-006 | The system shall enforce access restrictions on results and performance information. | System | High |

## 3.9 Administration (FR-ADMIN)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-ADMIN-001 | The system shall provide administrative functions to authenticated administrators. | Admin | High |
| FR-ADMIN-002 | The system shall allow administrators to view registered accounts. | Admin | High |
| FR-ADMIN-003 | The system shall allow administrators to manage account status. | Admin | High |
| FR-ADMIN-004 | The system shall allow authorised administrators to manage roles and permissions. | Admin | High |
| FR-ADMIN-005 | The system shall restrict administrative functions to authorised administrators. | System | High |

## 3.10 General Requirements (FR-GEN)

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-GEN-001 | The system shall provide a responsive interface for supported screen sizes. | System | High |
| FR-GEN-002 | The system shall display appropriate success, validation and error messages. | System | Medium |
| FR-GEN-003 | The system shall maintain ownership and access associations for user data. | System | High |
| FR-GEN-004 | The system shall handle unexpected failures without exposing sensitive internal details. | System | High |
| FR-GEN-005 | The system shall preserve submissions and teacher-finalised results according to defined data-management rules. | System | High |

## 3.11 Functional Requirements Summary

| Module | Prefix | Responsibility |
|---|---|---|
| Authentication | FR-AUTH | Registration, login and access control |
| Documents | FR-DOC | Upload, validation, extraction and access |
| Learning | FR-LEARN | Summaries, concepts and question generation |
| Q&A | FR-QA | Retrieval and document-grounded answers |
| Assessments | FR-ASSESS | Creation, assignment and submissions |
| Evaluation | FR-EVAL | AI estimates and teacher review |
| Reporting | FR-REPORT | Results and performance |
| Administration | FR-ADMIN | Account and role management |
| General | FR-GEN | Cross-system behaviour |

---

# 4. NON-FUNCTIONAL REQUIREMENTS

The following are proposed prototype quality requirements. Targets depending on hosting or model performance must be measured and revised during testing.

## 4.1 Performance

| ID | Requirement |
|---|---|
| NFR-PERF-001 | Under the agreed test environment, ordinary non-AI API requests should complete within 3 seconds for at least 95% of test requests. AI inference and large-file processing are excluded from this target. |
| NFR-PERF-002 | Long-running operations shall show a processing or status indicator. |
| NFR-PERF-003 | Document processing shall respect configured file-size and resource limits. |
| NFR-PERF-004 | AI processing time shall be measured during evaluation; no inference-time guarantee is made before model selection. |
| NFR-PERF-005 | Large documents should be processed using resource-aware methods such as chunking where appropriate. |

## 4.2 Security

| ID | Requirement |
|---|---|
| NFR-SEC-001 | Passwords shall never be stored as plain text. |
| NFR-SEC-002 | Credentials and tokens shall be handled using established security practices. |
| NFR-SEC-003 | Protected API endpoints shall validate authentication and authorisation. |
| NFR-SEC-004 | Role-based access control shall be enforced on the backend. |
| NFR-SEC-005 | Users shall only access documents, assessments and results permitted by their role and ownership. |
| NFR-SEC-006 | Secrets and API keys shall not be committed to the public repository. |
| NFR-SEC-007 | Uploaded files shall be validated and unsupported or invalid inputs rejected. |
| NFR-SEC-008 | Production deployment shall use HTTPS. |
| NFR-SEC-009 | Error responses shall not expose secrets or unnecessary internal stack traces. |
| NFR-SEC-010 | Administrative operations shall require an authorised administrator account. |

## 4.3 Usability

| ID | Requirement |
|---|---|
| NFR-USE-001 | The interface shall provide role-appropriate navigation and functions. |
| NFR-USE-002 | Common operations shall be accessible through clear navigation. |
| NFR-USE-003 | Forms shall provide labels and understandable validation messages. |
| NFR-USE-004 | Long-running operations shall provide visible status feedback where possible. |
| NFR-USE-005 | AI-generated content and estimated marks shall be clearly identified. |
| NFR-USE-006 | The interface should use consistent terminology and interaction patterns. |

## 4.4 Reliability and Availability

| ID | Requirement |
|---|---|
| NFR-REL-001 | Expected service failures and invalid inputs shall not terminate the entire application. |
| NFR-REL-002 | Failed document or AI processing shall produce an understandable error state. |
| NFR-REL-003 | An incomplete assessment submission shall not be recorded as successful. |
| NFR-REL-004 | Database operations affecting assessment records shall preserve data consistency. |
| NFR-REL-005 | Backup and recovery procedures should match the selected hosting and database capabilities. |
| NFR-REL-006 | Actual availability shall be observed during testing; it is dependent on hosting and external services. |

## 4.5 Maintainability

| ID | Requirement |
|---|---|
| NFR-MNT-001 | The application shall be organised into logical frontend, backend, AI-service and data-access modules. |
| NFR-MNT-002 | Source code shall follow consistent naming and formatting conventions. |
| NFR-MNT-003 | Configuration values and secrets shall be separated from source code. |
| NFR-MNT-004 | API routes and major modules shall be documented. |
| NFR-MNT-005 | Git shall maintain source-code and documentation history. |
| NFR-MNT-006 | Important events should be logged without unnecessary sensitive information. |

## 4.6 Scalability

| ID | Requirement |
|---|---|
| NFR-SCL-001 | Modules should be independently modifiable where practical. |
| NFR-SCL-002 | Document processing shall use configurable resource limits. |
| NFR-SCL-003 | The data model should support additional users, documents and assessments. |
| NFR-SCL-004 | The initial prototype is intended for academic demonstration; production-scale concurrency is not guaranteed. |

## 4.7 Compatibility and Portability

| ID | Requirement |
|---|---|
| NFR-COMP-001 | The application shall support selected current versions of major modern browsers. |
| NFR-COMP-002 | The interface shall adapt to desktop and common mobile screen widths. |
| NFR-COMP-003 | Backend and AI service shall communicate through documented interfaces. |
| NFR-COMP-004 | Deployment should not depend on a single developer's local machine configuration. |

## 4.8 Privacy and Data Protection

| ID | Requirement |
|---|---|
| NFR-PRIV-001 | Personal information and educational records shall be restricted by user permissions. |
| NFR-PRIV-002 | Uploaded documents shall not be exposed to unrelated users. |
| NFR-PRIV-003 | Data sent to an external AI provider shall be reviewed for privacy, retention and provider-policy implications. |
| NFR-PRIV-004 | A data-retention and deletion approach shall be defined before final deployment. |
| NFR-PRIV-005 | Logs shall avoid passwords, tokens and unnecessary document contents. |

## 4.9 AI Quality and Human Oversight

| ID | Requirement |
|---|---|
| NFR-AI-001 | AI-generated summaries, questions and answers shall be treated as generated content that may require verification. |
| NFR-AI-002 | Document-grounded answers should use retrieved content and handle insufficient evidence. |
| NFR-AI-003 | AI assessment estimates shall be distinguishable from teacher-finalised marks. |
| NFR-AI-004 | Teachers shall be able to review and modify AI-generated estimates. |
| NFR-AI-005 | AI outputs shall be evaluated using suitable examples and documented criteria. |
| NFR-AI-006 | Known limitations, including hallucination, extraction errors, retrieval errors and scoring inconsistency, shall be documented. |

## 4.10 Accessibility

| ID | Requirement |
|---|---|
| NFR-ACC-001 | Text and controls should provide sufficient visual contrast. |
| NFR-ACC-002 | Form controls should have clear labels. |
| NFR-ACC-003 | Primary navigation and form operations should support keyboard use where feasible. |
| NFR-ACC-004 | Important information should not be communicated through colour alone. |

---

# 5. EXTERNAL INTERFACE REQUIREMENTS

## 5.1 User Interfaces

The application shall provide role-specific interfaces.

**Common:** Login, registration, role-appropriate navigation, account controls, notifications and responsive layouts.

**Student:** Dashboard, document upload/list, learning tools, document Q&A, assigned assessments, submission interface, results and feedback.

**Teacher:** Dashboard, teaching-document management, assessment creation, question/reference-answer/rubric management, submission review, AI estimate review, mark finalisation and performance information.

**Admin:** User listing, account management, role/access management and basic platform administration.

Detailed layouts will be documented in separate UI/UX artefacts.

## 5.2 Hardware Interfaces

No specialised hardware interface is required for the initial web application. Users access it through standard computers or mobile devices with a compatible browser and network connection. Server resources must be selected according to the chosen AI models and deployment environment.

## 5.3 Software Interfaces

| Component | Proposed technology | Responsibility |
|---|---|---|
| Browser client | React.js | User interface and API requests |
| Styling | Tailwind CSS | Responsive presentation |
| Backend | Node.js / Express.js | APIs and business logic |
| Database | MongoDB Atlas | Persistent application data |
| Data modelling | Mongoose | Schema and data access |
| AI service | Python | NLP and model processing |
| Document extraction | PyMuPDF, python-docx and TXT handling | Text extraction |
| AI libraries | Transformers, PyTorch, Sentence-Transformers as selected | Model inference and semantic processing |

Backend-to-AI communication may use an internal HTTP API or another documented method selected during implementation. Request and response formats must be defined before integration.

## 5.4 Communication Interfaces

1. Browser-to-backend communication shall use HTTP in local development and HTTPS in production.
2. API requests and responses should use JSON except for file transfer.
3. File uploads should use an appropriate multipart format.
4. Backend-to-database communication shall use MongoDB-compatible drivers and Mongoose.
5. Backend-to-AI communication shall use a documented interface with validation and error handling.
6. Authentication information shall be transmitted and stored securely.

## 5.5 Proposed API Groups

| Endpoint group | Purpose |
|---|---|
| `/api/auth` | Registration and login |
| `/api/users` | User profiles and permitted account operations |
| `/api/documents` | Upload, list, retrieve and delete documents |
| `/api/learning` | Summaries, concepts and practice questions |
| `/api/qa` | Document-grounded Q&A |
| `/api/assessments` | Assessment creation, assignment and retrieval |
| `/api/submissions` | Student submissions |
| `/api/evaluations` | AI estimates, review and finalisation |
| `/api/reports` | Results and performance |
| `/api/admin` | Administrative operations |

These are proposed endpoint groups, not a final API contract. Detailed paths, methods, schemas and error codes belong in API documentation.

---

# 6. CONSTRAINTS, ASSUMPTIONS AND DEPENDENCIES

## 6.1 Technical Constraints

- Web-based application architecture.
- Proposed React, Node.js/Express, Python and MongoDB Atlas stack.
- Initial PDF, DOCX and TXT support.
- Backend/AI-service compatibility.
- Authentication and role-based access.
- Teacher review of AI assessment estimates.
- Model choice constrained by hardware, memory, latency, licence and cost.

## 6.2 Project Constraints

- College academic schedule.
- Individual BCA project scope.
- Limited development and evaluation time.
- Potential resource limitations for locally hosted models.
- External API rate, cost and availability limitations.
- Core features may take priority over optional enhancements.

## 6.3 Assumptions

- Users have basic computer and browser skills.
- Teachers can provide reference answers and rubrics.
- Users have permission to upload and process their documents.
- Required libraries and models are available under suitable licences.
- Initial implementation focuses on English content.

## 6.4 Dependencies

- Database and hosting availability.
- Availability of selected models, libraries or AI APIs.
- Document-processing library compatibility.
- Suitable computing resources.
- Network access for hosted components.
- Supervisor and college feedback.

## 6.5 Open Decisions Requiring Confirmation

1. Whether students and teachers can self-register or require administrator-created accounts.
2. Whether teachers can access only their own classes and assessments.
3. Whether assessments require deadlines and time limits.
4. Whether MCQs are automatically marked.
5. Maximum upload size and document limits.
6. Whether scanned PDFs are in initial scope.
7. Final AI models and local versus external inference.
8. Final vector store or retrieval implementation.
9. Data-retention and deletion policy.
10. Hosting and deployment arrangement.

---

# 7. USE CASE SPECIFICATIONS

## 7.1 Actors

| Actor | Description |
|---|---|
| Student | Uses learning tools and attempts assigned assessments |
| Teacher | Manages materials and assessments |
| Admin | Manages accounts and platform access |
| AI Service | Performs requested NLP and evaluation tasks |
| Database | Stores and retrieves application records |

AI Service and Database are supporting components, not human user roles.

## 7.2 Use Case Summary

| ID | Use case | Primary actor |
|---|---|---|
| UC-001 | Register account | Student/Teacher |
| UC-002 | Log in | All users |
| UC-003 | Upload document | Student/Teacher |
| UC-004 | Generate summary | Student/Teacher |
| UC-005 | Extract keywords and concepts | Student/Teacher |
| UC-006 | Generate practice questions | Student/Teacher |
| UC-007 | Ask document-based question | Student/Teacher |
| UC-008 | Create assessment | Teacher |
| UC-009 | Assign assessment | Teacher |
| UC-010 | Attempt assessment | Student |
| UC-011 | Submit assessment | Student |
| UC-012 | Generate AI evaluation estimate | System |
| UC-013 | Review and finalise marks | Teacher |
| UC-014 | View results | Student |
| UC-015 | View student performance | Teacher |
| UC-016 | Manage user accounts | Admin |

## 7.3 Detailed Use Cases

### UC-001: Register Account
**Actor:** Student or Teacher
**Precondition:** User is not already registered with the same account identifier.
**Trigger:** User selects registration.

**Main flow:**
1. User opens registration page.
2. System displays the form.
3. User enters required information.
4. System validates fields and account identifier.
5. System securely stores account information.
6. System confirms registration.

**Alternatives:** Invalid or missing fields produce validation messages; duplicate account is rejected; storage failure produces a safe error.

**Postcondition:** Account is created subject to configured activation policy.

### UC-002: Log In
**Actor:** Student, Teacher or Admin
**Precondition:** Account is permitted to log in.
**Main flow:** User enters credentials; system validates them; identifies role; establishes authenticated session/token; displays role-appropriate dashboard.

**Alternatives:** Invalid credentials, disabled account or service failure results in denied access and an appropriate message.

**Postcondition:** User is authenticated or access is denied.

### UC-003: Upload Document
**Actor:** Student or Teacher
**Precondition:** User is authenticated.
**Main flow:** User selects file; system validates format and size; stores file or managed reference; extracts text; records metadata and ownership; displays processing status.

**Alternatives:** Unsupported file, excessive size, extraction failure or storage failure produces a clear error.

**Postcondition:** Successfully processed document is associated with authorised user.

### UC-004: Generate Summary
**Actor:** Student or Teacher; supporting actor: AI Service
**Precondition:** User can access a processed document.
**Main flow:** User selects document and requests summary; backend verifies access; sends suitable extracted content to AI service; receives result; displays it as AI-generated.

**Alternatives:** Missing extracted text, content limit or unavailable AI service produces an appropriate error.

**Postcondition:** Summary is displayed or failure is reported.

### UC-005: Extract Keywords and Concepts
**Actor:** Student or Teacher; supporting actor: AI Service
**Precondition:** Processed content is available.
**Main flow:** User requests extraction; system processes content; displays extracted keywords and concepts.

**Alternatives:** Insufficient content or processing failure is reported.

**Postcondition:** Extracted items are displayed if successful.

### UC-006: Generate Practice Questions
**Actor:** Student or Teacher; supporting actor: AI Service
**Precondition:** User can access processed content.
**Main flow:** User selects document and supported question type; system validates request; AI service generates questions; system displays results and supported answer information.

**Alternatives:** Unsupported type, insufficient content or generation failure is reported.

**Postcondition:** Questions are displayed or failure is reported.

### UC-007: Ask Document-Based Question
**Actor:** Student or Teacher; supporting actor: AI Service
**Precondition:** User is authorised to access selected content.
**Main flow:** User selects document and submits question; backend verifies permission; retrieval finds relevant passages; AI service generates answer using retrieved context; system displays answer and available source references.

**Alternatives:** No relevant passages, unprocessed document or service failure results in an insufficient-evidence or error response.

**Postcondition:** Grounded response or appropriate failure message is displayed.

### UC-008 and UC-009: Create and Assign Assessment
**Actor:** Teacher
**Precondition:** Teacher is authenticated.
**Main flow:** Teacher enters title and instructions; adds questions; defines marks, reference answers and rubrics; system validates; teacher saves and assigns/publishes assessment; system makes it available to authorised students.

**Alternatives:** Missing data, invalid marks or save failure is reported.

**Postcondition:** Assessment is stored and available to its assigned audience.

### UC-010 and UC-011: Attempt and Submit Assessment
**Actor:** Student
**Precondition:** Student is authenticated and assessment is assigned and available.
**Main flow:** Student opens instructions; enters answers; reviews responses; submits; system validates and stores answers and submission time; confirms receipt.

**Alternatives:** Unassigned/unavailable assessment, missing mandatory response or network/service failure is handled without falsely confirming submission.

**Postcondition:** Valid submission is stored or failure is reported.

### UC-012: Generate AI Evaluation Estimate
**Actor:** System; supporting actor: AI Service
**Precondition:** Answer, reference answer, maximum marks and applicable rubric are available.
**Main flow:** System retrieves inputs; evaluation service analyses answer; generates estimate and supported feedback; backend validates mark range; stores estimate separately from final mark; makes it available to authorised teacher.

**Alternatives:** Missing reference/rubric, service failure, invalid range or incomplete result is recorded as failed or pending.

**Postcondition:** Valid estimate is available for teacher review.

### UC-013: Review and Finalise Marks
**Actor:** Teacher
**Precondition:** Teacher is authorised and submission is available.
**Main flow:** Teacher views answer, reference and rubric; reviews AI estimate; enters or adjusts mark; confirms; system validates and stores teacher-finalised mark separately.

**Alternatives:** Out-of-range mark is rejected; cancellation leaves result unfinalised; save failure is reported.

**Postcondition:** Teacher-finalised result is stored.

### UC-014: View Results
**Actor:** Student
**Precondition:** Student is authenticated and result released.
**Main flow:** Student opens results; system retrieves only that student's released results; displays final marks and available feedback.

**Alternatives:** No released result or unauthorised result request is handled appropriately.

**Postcondition:** Only authorised results are displayed.

### UC-015: View Student Performance
**Actor:** Teacher
**Precondition:** Teacher is authenticated and authorised for the relevant students/assessments.
**Main flow:** Teacher opens performance area; system retrieves permitted assessment data; displays available marks and performance information.

**Alternatives:** No data or unauthorised request produces an appropriate response.

**Postcondition:** Permitted performance information is displayed.

### UC-016: Manage User Accounts
**Actor:** Admin
**Precondition:** Admin is authenticated and authorised.
**Main flow:** Admin opens user management; views permitted accounts; selects account; performs authorised status or role operation; system validates and stores change.

**Alternatives:** Insufficient permission, invalid operation or save failure is reported.

**Postcondition:** Account change is stored or safely rejected.

---

# 8. DATA REQUIREMENTS

## 8.1 Overview

MongoDB Atlas is proposed as the database. Mongoose is proposed for schemas, validation and data access. The following entities are logical requirements, not final collection definitions.

## 8.2 Main Entities

| Entity | Purpose | Expected attributes |
|---|---|---|
| User | Account and role | User ID, name, email/account ID, password hash, role, status, timestamps |
| Document | Uploaded file metadata | Document ID, owner ID, filename, format, storage reference, size, upload time, processing status |
| ProcessedContent | Extracted text and chunks | Content ID, document ID, text/reference, chunk metadata, processing time |
| GeneratedMaterial | Summaries, concepts and questions | ID, source document, requesting user, type, generated content, processing metadata, timestamp |
| Assessment | Teacher-created assessment | Assessment ID, teacher ID, title, instructions, assignment, availability, status |
| Question | Assessment question | Question ID, assessment ID, text, type, maximum marks, reference answer, rubric, order |
| Submission | Student response | Submission ID, assessment ID, student ID, answers, status, submission time |
| Evaluation | Estimate and final mark | Evaluation ID, submission ID, question ID, AI estimate, feedback, method metadata, final mark, review status, reviewer and review time |

## 8.3 Logical Relationships

- A user may own multiple documents.
- A document may have processed-content records or chunks.
- A document may generate multiple learning outputs.
- A teacher may create multiple assessments.
- An assessment may contain multiple questions.
- An assessment may be assigned to multiple students.
- A student may submit multiple assessments.
- A submission may contain answers to multiple questions.
- An answer may have an AI estimate and a teacher-finalised result.

Exact relationships and collection design will be defined in the ER diagram and database-design document.

## 8.4 Data Validation

The system should validate required user fields, unique account identifiers, file types and size limits, assessment and question references, mark ranges, submission ownership, role permissions and evaluation result structure.

## 8.5 Data Security and Retention

Passwords must be securely hashed. Personal and educational data must be access-controlled. Files must not be publicly exposed without authorisation. Secrets must not be stored in public source files. Retention, deletion and backup policies must be defined for the selected deployment. Logs must avoid unnecessary personal information and document contents.

## 8.6 Retrieval Data

If vector retrieval is selected, the system may store text chunks, document/chunk IDs, embeddings, source page or offset references, access-control metadata and model/version information. The final vector store and schema remain open design decisions.

---

# 9. ACCEPTANCE CRITERIA AND REQUIREMENTS TRACEABILITY

## 9.1 Acceptance Approach

Requirements will be verified through functional tests, integration tests, security checks, usability checks and AI-output evaluation. A requirement is verified only when test evidence demonstrates that the implemented system satisfies the expected behaviour.

## 9.2 Functional Acceptance Criteria

| Test ID | Acceptance criterion | Related requirements |
|---|---|---|
| AT-001 | A permitted user can register and log in with valid credentials. | FR-AUTH-001–004 |
| AT-002 | Unauthenticated users cannot access protected functions. | FR-AUTH-003, 007 |
| AT-003 | A valid PDF, DOCX or TXT within configured limits can be uploaded. | FR-DOC-001–003 |
| AT-004 | Unsupported or oversized files are rejected with a clear message. | FR-DOC-003, 009 |
| AT-005 | Readable text is extracted from suitable test documents. | FR-DOC-004 |
| AT-006 | An authorised user can request and view a document summary. | FR-LEARN-001–004 |
| AT-007 | Keywords or concepts can be displayed for suitable content. | FR-LEARN-006–008 |
| AT-008 | Supported practice question types can be generated from suitable content. | FR-LEARN-009–013 |
| AT-009 | Document Q&A returns a response or insufficient-evidence message and respects document permissions. | FR-QA-001–007 |
| AT-010 | A teacher can create an assessment with questions, marks and applicable references/rubrics. | FR-ASSESS-001–006 |
| AT-011 | An assigned student can submit an assessment and the system records it. | FR-ASSESS-007–010 |
| AT-012 | An estimate can be generated for a supported descriptive answer when required inputs and service are available. | FR-EVAL-001–008 |
| AT-013 | A teacher can modify an estimate and save a separate final mark. | FR-EVAL-008–012 |
| AT-014 | A student can view released teacher-finalised results belonging to that student. | FR-REPORT-001–003 |
| AT-015 | An administrator can perform permitted account-management operations. | FR-ADMIN-001–005 |
| AT-016 | Users cannot access documents, submissions or results outside their permissions. | FR-DOC-011, FR-QA-007, FR-REPORT-006 |

## 9.3 Non-Functional Acceptance Criteria

| Test ID | Acceptance criterion | Related requirements |
|---|---|---|
| NFR-AT-001 | Passwords are not stored in plain text. | NFR-SEC-001 |
| NFR-AT-002 | Backend endpoints enforce authentication and role permissions. | NFR-SEC-003, 004 |
| NFR-AT-003 | Ordinary API response performance is measured in a documented environment. | NFR-PERF-001 |
| NFR-AT-004 | Long-running operations show status feedback. | NFR-PERF-002, NFR-USE-004 |
| NFR-AT-005 | Application is checked on selected desktop and mobile browser sizes. | NFR-COMP-001, 002 |
| NFR-AT-006 | Expected failures do not expose secrets or unnecessary internal details. | NFR-REL-001, NFR-SEC-009 |
| NFR-AT-007 | AI estimates are visibly distinguished from teacher-finalised marks. | NFR-AI-003 |
| NFR-AT-008 | AI evaluation is compared with a suitable teacher-reviewed reference set where feasible. | NFR-AI-005 |

## 9.4 AI Evaluation Plan

Successful execution alone does not establish AI quality. The project should prepare suitable examples and document limitations. Evaluation may include summary relevance and factual consistency, question clarity and answerability, retrieval relevance, source support of generated answers, and comparison of AI estimates with teacher-assigned marks.

The number of examples, metrics and acceptable thresholds must be decided based on available data, time and supervisor guidance. No accuracy percentage is claimed in this SRS.

## 9.5 Requirements Traceability

For each requirement, maintain a record connecting:
1. Requirement ID.
2. Design component or module.
3. Implementation file or API.
4. Test case ID.
5. Test result.
6. Related defect or approved change.

This traceability record will help demonstrate that requirements are implemented and tested.

---

# 10. APPENDICES

## 10.1 Proposed Technology Summary

| Layer | Proposed technology |
|---|---|
| Frontend | React.js, Tailwind CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Data modelling | Mongoose |
| AI service | Python |
| NLP/model libraries | Hugging Face Transformers, PyTorch, Sentence-Transformers, as selected |
| Document processing | PyMuPDF, python-docx and suitable TXT handling |
| Version control | Git and GitHub |
| Development | Visual Studio Code |
| Experimentation | Google Colab where appropriate |
| Containerisation | Docker, if required |

These are proposed technologies. Final model, vector store, hosting and deployment decisions will be recorded during detailed design.

## 10.2 Open Design Decisions

- Final language model for summarisation and question generation.
- Final embedding model.
- Vector database or retrieval implementation.
- Local inference versus external AI API.
- Maximum upload size and accepted document limits.
- Account-registration and account-approval workflow.
- Assessment scheduling and deadline rules.
- Exact API request and response schemas.
- Final database fields and indexes.
- Hosting provider and production resource configuration.

## 10.3 Requirement Change Management

A requirement change should record the affected ID or section, proposed change, reason, impact on scope/schedule/implementation, review status and updated document version/date.

## 10.4 SRS Review Checklist

- [ ] Project title and student details are correct.
- [ ] Scope matches the project proposal.
- [ ] User roles and permissions are confirmed.
- [ ] Functional requirements are reviewed with the supervisor.
- [ ] Non-functional targets are feasible and measurable.
- [ ] Interfaces match the proposed architecture.
- [ ] Use cases cover the main workflows.
- [ ] Data requirements align with the ER diagram and database design.
- [ ] AI assessment remains teacher-supervised.
- [ ] Open design decisions are resolved or recorded.
- [ ] Requirements are mapped to implementation tasks and test cases.
- [ ] Document has been reviewed and approved as required by the college.

---

**End of Software Requirements Specification — Note AI**

**Document status:** Draft for academic and technical review.
