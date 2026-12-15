# NOTE AI – SYSTEM ARCHITECTURE DESIGN

**Project Title:** AI-Powered Smart Learning and Automated Assessment System  
**Application Name:** Note AI  
**Document:** System Architecture Design  
**Version:** 0.1  
**Date:** 15 December 2026  
**Status:** Initial Draft – Pending Supervisor Review  

---

## Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 0.1 | 15 December 2026 | Initial system architecture design | Draft |

> This document describes the proposed architecture of Note AI. It is a design document, not evidence that the components have already been implemented, integrated, tested or approved. Technology choices marked as open or provisional require further evaluation and supervisor review.

---

# 1. INTRODUCTION

## 1.1 Purpose

This document describes the proposed system architecture of Note AI, an AI-powered smart learning and automated assessment system.

It identifies the major software components, their responsibilities, communication paths, data management approach, security considerations and deployment considerations. It provides a technical foundation for detailed database design, API documentation, implementation and testing.

## 1.2 Scope

The architecture covers the following proposed capabilities:

- User registration, authentication and role-based access.
- Document upload, validation and text extraction.
- AI-assisted summarisation.
- Keyword and concept extraction.
- Practice-question generation.
- Document-grounded question answering.
- Teacher-created assessments and assignment.
- Student assessment attempts and submissions.
- AI-assisted descriptive-answer evaluation.
- Teacher review and finalisation of marks.
- Student results and teacher performance reporting.
- Administrative user and access management.

The initial document formats are PDF, DOCX and TXT. The initial implementation is planned primarily for English-language content.

Scanned-document OCR, handwriting recognition, proctoring and advanced analytics are not confirmed as initial-scope features.

## 1.3 Architectural Approach

Note AI will follow a modular, layered web application architecture.

The proposed architecture separates the user interface, application logic, AI processing and persistent data management.

The Node.js/Express backend acts as the central application coordinator. It receives frontend requests, validates authentication and permissions, applies business rules, communicates with the database and invokes the Python AI service when required.

The AI service performs selected document-processing, NLP and machine-learning tasks. It does not independently make application access-control decisions or finalise assessment marks.

Before invoking AI processing, the backend verifies the user's permissions and supplies only the document content and context required for the authorised operation.

## 1.4 Intended Audience

- Student developer.
- Project supervisor and project guide.
- Head of Department.
- Academic evaluation panel.
- Developers involved in implementation and testing.

---

# 2. ARCHITECTURE OVERVIEW

## 2.1 Proposed Architecture Style

The system uses a layered architecture with separately defined frontend, backend, AI-service and database responsibilities.

The major layers are:

1. Presentation Layer – React.js and Tailwind CSS.
2. Application Layer – Node.js and Express.js.
3. AI Processing Layer – Python-based processing and AI functionality.
4. Data Layer – MongoDB Atlas with Mongoose.

This separation is intended to improve modularity, maintainability, testing and the ability to change individual technologies without redesigning the entire application.

## 2.2 High-Level Architecture Diagram

```mermaid
flowchart LR
    U["Users<br/>Student | Teacher | Admin"]

    subgraph PL["1. Presentation Layer"]
        FE["React.js Frontend<br/>Tailwind CSS"]
    end

    subgraph AL["2. Application Layer<br/>Node.js / Express.js"]
        API["API and Request Handling"]
        SERVICES["Backend Application Services<br/><br/>Authentication and RBAC<br/>User Management<br/>Document Management<br/>Learning Assistance and Q&A<br/>Assessment Management<br/>AI Evaluation and Teacher Review<br/>Results and Reporting"]
    end

    subgraph AIL["3. AI Processing Layer<br/>Python"]
        AIS["AI Service Interface"]
        MODULES["AI Processing Modules<br/><br/>Document Processing and Text Extraction<br/>Summarisation<br/>Keyword and Concept Extraction<br/>Practice Question Generation<br/>Document-grounded Q&A<br/>Answer Evaluation"]
    end

    subgraph DL["4. Data Layer"]
        DB[("MongoDB Atlas<br/>Application Data and Metadata")]
        FS["File Storage<br/>Provider to be decided"]
        VS[("Retrieval / Vector Storage<br/>Optional - if selected")]
    end

    U --> FE
    FE -->|"HTTPS / API requests"| API
    API -->|"Authenticated requests"| SERVICES

    SERVICES <-->|"AI requests and results"| AIS
    AIS -->|"Processing tasks"| MODULES

    SERVICES -->|"Authorised data operations"| DB
    SERVICES -->|"Controlled file operations"| FS

    MODULES <-->|"Retrieval, if selected"| VS
```

**Diagram note:** This is a logical architecture view. It does not prescribe the final hosting topology, file-storage provider, vector database or exact network protocol. Those decisions remain open.

If retrieval or vector storage is selected, retrieval operations must remain restricted to the document scope authorised by the backend.

## 2.3 Main Architectural Components

| Component | Proposed technology | Main responsibility |
|---|---|---|
| Frontend | React.js, Tailwind CSS | User interface and interaction |
| Backend | Node.js, Express.js | APIs, business logic and access control |
| Data modelling | Mongoose | MongoDB schemas and data access |
| Database | MongoDB Atlas | Persistent application records and metadata |
| AI service | Python | AI and NLP processing |
| NLP/ML libraries | Hugging Face Transformers, PyTorch, Sentence-Transformers, as selected | Model and language-processing operations |
| Document processing | PyMuPDF, python-docx and suitable TXT handling | Text extraction from supported documents |
| Retrieval storage | To be decided | Storage or retrieval of document chunks and embeddings, if required |
| File storage | To be decided | Storage of uploaded document files |

---

# 3. COMPONENT DESIGN AND RESPONSIBILITIES

## 3.1 Presentation Layer – React.js Frontend

The frontend provides the interface through which students, teachers and administrators interact with Note AI.

### Responsibilities

- Display registration and login interfaces.
- Display role-appropriate dashboards and navigation.
- Allow permitted users to upload and manage documents.
- Display document-processing status.
- Provide interfaces for summaries, keywords, concepts and practice questions.
- Provide document-based question and answer interaction.
- Allow teachers to create and assign assessments.
- Allow students to attempt and submit assessments.
- Allow teachers to review AI-generated estimates and finalise marks.
- Display released results and permitted performance information.
- Display validation messages, errors and operation status.

### Proposed technology

- React.js.
- Tailwind CSS.
- JavaScript.
- Browser-based HTTP communication with backend APIs.

The frontend is responsible for presentation and client-side interaction. Security-sensitive validation and permission enforcement must also be performed by the backend.

## 3.2 Application Layer – Node.js and Express.js Backend

The backend is the central coordinator of the application.

### Responsibilities

- Receive and process frontend API requests.
- Authenticate users and enforce role-based access.
- Validate incoming data and application operations.
- Manage user and account operations.
- Manage document metadata and document ownership.
- Coordinate file upload and text-extraction workflows.
- Verify document permissions before supplying content to the AI service.
- Control access to original files and maintain document ownership and storage references.
- Request AI processing from the Python service.
- Manage assessment creation, assignment and submission.
- Coordinate AI-assisted answer evaluation.
- Store AI estimates separately from teacher-finalised marks.
- Retrieve permitted results and performance information.
- Return structured responses and safe error messages.

### Proposed internal modules

| Module | Responsibility |
|---|---|
| Authentication Module | Registration, login, logout and authentication checks |
| User Management Module | Account details, roles and permitted account operations |
| Document Management Module | Upload, validation, ownership, metadata and processing status |
| Learning Assistance Module | Coordination of summaries, keywords, concepts and practice questions |
| Question Answering Module | Document permissions, retrieval coordination and answer delivery |
| Assessment Module | Assessment creation, questions, assignment and submission |
| Evaluation Module | AI evaluation coordination, estimate validation and teacher review |
| Reporting Module | Released results and permitted performance information |
| Common Middleware | Request validation, error handling and access-control support |

These modules represent logical responsibilities. Their final source-code folder and file structure will be defined during implementation.

## 3.3 AI Processing Layer – Python Service

The Python service is responsible for selected document-processing, NLP and machine-learning tasks.

### Responsibilities

- Extract text from supported PDF, DOCX and TXT documents when requested through the backend-controlled workflow.
- Process extracted document content for subsequent AI and NLP operations.
- Generate document summaries.
- Identify keywords and concepts.
- Generate supported practice-question types.
- Support retrieval-based document question answering.
- Analyse descriptive answers using the selected evaluation method.
- Return processing results to the backend.
- Report processing errors and unavailable-service conditions.

### Proposed technologies

- Python.
- Hugging Face Transformers.
- PyTorch.
- Sentence-Transformers.
- PyMuPDF.
- python-docx.
- Other compatible libraries selected during implementation.

The final model names, versions and inference method have not yet been selected.

The Python service is a supporting processing component. It must accept processing requests only through the authenticated backend-controlled workflow. The backend remains responsible for application authentication, authorisation, persistence and workflow control. The exact service-to-service authentication mechanism remains to be decided.

## 3.4 Data Layer – MongoDB Atlas

MongoDB Atlas is the proposed persistent database. Mongoose is proposed for schema modelling, validation and data access from the Node.js backend.

### Expected logical data groups

| Data group | Information |
|---|---|
| Users | Account details, password hashes, roles and status |
| Documents | File metadata, owner, storage reference and processing status |
| Processed Content | Extracted text, processed-content references and document chunks |
| Generated Materials | Summaries, concepts, keywords and practice questions |
| Assessments | Teacher, title, instructions, assignment and status |
| Questions | Question text, type, maximum marks, reference answers and rubrics |
| Submissions | Student answers, assessment association and submission status |
| Evaluations | AI estimates, feedback, evaluation metadata and teacher-finalised marks |

These are logical data groups, not final MongoDB collection definitions. The final schema, indexes, references and embedding-storage arrangement will be specified in the database-design document. Extracted text and document chunks are content data; embeddings and vector indexes are retrieval-related data and may require a separate storage mechanism.

---

# 4. COMPONENT COMMUNICATION

## 4.1 Frontend-to-Backend Communication

The React frontend communicates with the Node.js/Express backend through application APIs.

The proposed interaction uses HTTP-based API requests. Exact routes, methods, request schemas, response schemas and error codes will be documented separately in the API documentation.

The backend must validate authentication, input data and permissions before performing protected operations.

## 4.2 Backend-to-AI-Service Communication

The Node.js/Express backend communicates with the Python AI service to request selected document-processing, NLP and machine-learning operations.

The backend is responsible for preparing and validating each request before sending it to the AI service. Only the document content and context required for the authorised operation should be supplied.

Examples include:

- Document text extraction or processing requests.
- Summary-generation requests.
- Keyword and concept extraction requests.
- Practice-question generation requests.
- Document-grounded question-answering requests.
- Descriptive-answer evaluation requests.

The Python service processes the supplied content and returns results or error information to the backend.

The backend validates the returned result and determines whether it should be stored, reviewed or presented to the user. The AI service does not independently control application workflows, user permissions or final assessment decisions.

The exact service communication protocol, service authentication method and request/response contract remain to be finalised.

Communication between the backend and Python AI service must be restricted to authenticated service requests. The AI service must not accept arbitrary unauthenticated processing requests. The exact service authentication mechanism remains to be finalised.

## 4.3 Backend-to-Database Communication

The Node.js/Express backend uses Mongoose to interact with MongoDB Atlas.

The backend is the application component responsible for database access and application-level data operations.

Database operations include:

- Creating and retrieving user records.
- Managing document metadata and ownership.
- Recording document-processing status.
- Storing generated learning materials where required.
- Managing assessments and questions.
- Recording student submissions.
- Storing AI estimates and teacher-finalised marks separately.
- Retrieving authorised results and performance information.

The Python AI service does not directly access MongoDB Atlas in the proposed architecture. Required application data and authorised content are supplied through the backend-controlled workflow.

## 4.4 File Storage Communication

Uploaded document files require a storage mechanism separate from application metadata.

MongoDB Atlas is proposed for application records and metadata. The exact provider and method for storing original uploaded files have not yet been decided.

The proposed file-handling workflow is:

1. The frontend submits a document through the backend.
2. The backend validates the upload and the user's permission to perform the operation.
3. The backend manages the file-storage operation.
4. The backend records the document metadata, ownership and storage reference.
5. When AI processing is required, the backend provides the authorised document content or an appropriately controlled means of access to the Python service.
6. The AI service returns processing results to the backend.

The Python AI service does not independently access the original file-storage system in the proposed architecture.

The file-storage provider, access method, retention policy and deployment configuration must be decided during detailed design.

## 4.5 Retrieval Communication

Document-grounded question answering requires relevant passages from authorised document content.

The proposed retrieval workflow is:

1. The backend verifies the user's access to the requested document or learning material.
2. The required processed content and authorised retrieval scope are supplied to the AI processing workflow.
3. The AI processing modules prepare suitable text chunks where required.
4. A selected embedding method may be used if semantic retrieval is adopted.
5. Retrieval information may be stored or indexed in a separate vector-storage system, if selected.
6. The AI processing modules retrieve relevant passages within the authorised document scope.
7. The selected generation method uses the retrieved context to prepare an answer.
8. The answer and available source references are returned to the backend.
9. The backend handles the result and delivers it to the authorised user.

The backend must supply a trusted retrieval scope based on the user's verified document permissions. The retrieval operation must apply this scope when searching for relevant passages and must not return content outside the authorised scope. Client-supplied document identifiers alone must not be treated as proof of access permission.

The retrieval mechanism must not expand the user's access beyond the document permissions established by the backend.

The final embedding model, retrieval method, vector-storage implementation and retrieval-scope enforcement mechanism remain open decisions.

# 5. MAJOR SYSTEM WORKFLOWS

## 5.1 User Authentication Workflow

1. A user opens the Note AI frontend.
2. The user submits registration or login information.
3. The frontend sends the request to the backend.
4. The backend validates the input and account information.
5. For login, the backend verifies credentials and account status.
6. The backend establishes the configured authenticated session or token.
7. The frontend receives the appropriate response and displays the role-specific interface.

The backend enforces permissions for protected operations. Hiding a frontend control alone is not an access-control mechanism.


## 5.2 Document Upload and Processing Workflow

1. An authenticated student or teacher selects a PDF, DOCX or TXT file.
2. The frontend sends the file to the backend.
3. The backend checks authentication, authorisation, file type and configured size limits.
4. The backend manages storage of the original file using the selected file-storage mechanism.
5. The backend records document metadata, ownership and the storage reference.
6. The backend initiates text extraction through the Python AI service using the authorised uploaded file content.
7. The Python service extracts readable text and returns the processing result or an error to the backend.
8. The backend validates the extraction result and records the extracted-content reference and processing status.
9. The frontend displays the document-processing result or an appropriate failure message.

The design must handle cases where file storage succeeds but metadata persistence fails. Appropriate cleanup or recovery procedures must be defined to prevent inconsistent document records or orphaned files.

Text-extraction failures and unavailable AI-service conditions must also be handled without reporting the document as successfully processed.


## 5.3 AI Learning Assistance Workflow

1. The user selects an authorised processed document.
2. The frontend sends a request for a summary, keywords, concepts or practice questions.
3. The backend verifies document access and request validity.
4. The backend obtains suitable processed content.
5. The backend sends the processing request to the Python AI service.
6. The AI service performs the selected task.
7. The backend validates the response.
8. The frontend displays the generated material.

AI-generated material should be identified as such and may require human verification.

## 5.4 Document-Grounded Question Answering Workflow

1. The user selects an authorised document and submits a question.
2. The backend verifies document ownership and access permissions.
3. The system retrieves relevant passages from the permitted document content.
4. The selected AI processing method generates an answer using the retrieved context.
5. Available source references are associated with the response.
6. The backend returns the answer to the frontend.
7. If relevant information cannot be found, the system reports insufficient evidence rather than presenting unsupported content as document-grounded.

## 5.5 Assessment Creation and Submission Workflow

1. A teacher creates an assessment through the frontend.
2. The backend validates the teacher's permissions and assessment information.
3. The teacher adds questions, maximum marks, reference answers and applicable rubrics.
4. The backend validates and stores the assessment.
5. The teacher assigns or publishes it to an authorised student audience.
6. Assigned students access the assessment.
7. Students enter and review answers.
8. Students submit their responses.
9. The backend validates and records the submission and submission time.
10. The frontend confirms successful receipt only after the save operation succeeds.

## 5.6 AI Evaluation and Teacher Review Workflow

1. The backend retrieves a valid submitted answer.
2. It obtains the corresponding reference answer, maximum marks and applicable rubric.
3. The backend sends the required evaluation information to the Python AI service.
4. The AI service analyses the answer using the selected evaluation method.
5. The service returns an estimated mark and supported feedback.
6. The backend validates the result and mark range.
7. The AI estimate is stored separately from the teacher-finalised mark.
8. The backend verifies the teacher's permission to access the relevant assessment and student submission before allowing the teacher to review the AI estimate.
9. The teacher may adjust the mark.
10. The backend validates and stores the teacher-finalised mark separately.
11. The result becomes available to the student according to the configured release workflow.

AI evaluation is an assistive function. The architecture does not permit an AI estimate to replace teacher review and finalisation.

## 5.7 Results and Performance Workflow

1. A student requests their results.
2. The backend verifies the authenticated student identity.
3. The backend retrieves only that student's released results.
4. The frontend displays finalised marks and available feedback.

For teacher performance views:

1. A teacher requests performance information.
2. The backend verifies the teacher's access to the relevant students and assessments.
3. The backend retrieves permitted information.
4. The frontend displays the available performance data.

---

# 6. SECURITY ARCHITECTURE

## 6.1 Authentication

Users must authenticate before accessing protected functions.

Passwords must never be stored as plain text. Credentials and authentication tokens or sessions must be handled using established security practices.

The final session or token implementation will be recorded in detailed technical design.

## 6.2 Role-Based Access Control

The system has three primary user roles:

| Role | Main permissions |
|---|---|
| Student | Use permitted learning tools, access assigned assessments, submit answers and view own released results |
| Teacher | Manage permitted learning materials, create and assign assessments, review submissions, finalise marks and view authorised performance information |
| Admin | Manage permitted accounts, roles and platform access |

Role permissions must be enforced by the backend.

## 6.3 Data Ownership and Authorisation

- Students must only access their own private documents, submissions and released results.
- Teachers must only access students, assessments and submissions permitted by their assigned scope.
- Administrative permissions must be limited to necessary platform operations.
- Admin access does not automatically grant unrestricted access to private document contents or student answers.
- Document retrieval for AI operations must respect the same ownership and permission rules as normal document access.
- The backend must verify document permissions before supplying content to the Python AI service.
- The Python AI service must not independently access MongoDB Atlas or the original file-storage system.
- If a separate retrieval or vector-storage system is selected, retrieval must remain restricted to the authorised document scope.

## 6.4 File Security

- Validate uploaded file types and configured size limits.
- Reject unsupported or invalid files.
- Avoid exposing uploaded files through unrestricted public URLs.
- Protect file access through appropriate authorisation.
- Route file-storage operations through the backend-controlled workflow.
- Do not expose unrestricted file-storage credentials or direct storage access to frontend users or the AI service.
- Define file-retention and deletion procedures.
- Handle storage and processing failures safely.

## 6.5 API and Application Security

- Validate incoming request data.
- Protect restricted API endpoints.
- Enforce backend authentication and authorisation.
- Avoid exposing passwords, secrets or internal stack traces in error responses.
- Keep API keys and credentials out of source code and public repositories.
- Use HTTPS in production deployment.

## 6.6 AI Assessment Integrity

- Keep AI estimates separate from final marks.
- Validate estimated marks against maximum marks.
- Restrict estimate and submission access to authorised teachers.
- Record teacher-finalised marks separately.
- Do not expose unreleased results to students.
- Preserve appropriate evaluation and review information for testing and audit purposes.

---

# 7. DATA ARCHITECTURE OVERVIEW

## 7.1 Main Data Entities

The proposed system includes the following logical entities:

1. User
2. Document
3. ProcessedContent
4. GeneratedMaterial
5. Assessment
6. Question
7. Submission
8. Evaluation

Their detailed attributes, relationships, validation rules and collection structure will be defined in the database-design documentation.

## 7.2 Data Ownership

Each user-owned document must be associated with its owner or authorised context.

Assessment records must be associated with their creating teacher and assigned audience.

Submissions must be associated with the relevant student and assessment.

Evaluation records must preserve the distinction between the AI-generated estimate and teacher-finalised result.

## 7.3 Data Storage Responsibilities

| Data | Proposed storage responsibility |
|---|---|
| User accounts and roles | MongoDB Atlas |
| Document metadata | MongoDB Atlas |
| Original uploaded files | Separate file-storage mechanism; provider undecided |
| Extracted text and processing metadata | MongoDB Atlas and/or suitable content storage, subject to detailed design |
| Generated learning materials | MongoDB Atlas |
| Assessment and question records | MongoDB Atlas |
| Student submissions | MongoDB Atlas |
| AI estimates and teacher-finalised marks | MongoDB Atlas |
| Retrieval chunks and embeddings | Optional retrieval or vector-storage system, if selected; implementation undecided |

---

# 8. DEPLOYMENT ARCHITECTURE

## 8.1 Proposed Deployment Components

The logical system is expected to require the following deployable components:

- React frontend hosting.
- Node.js/Express backend hosting.
- Python AI-service hosting or an appropriately managed inference environment.
- MongoDB Atlas database.
- File storage for uploaded documents, if required separately.
- Retrieval or vector-storage infrastructure, if selected.

## 8.2 Deployment Considerations

The final hosting arrangement must consider:

- Available computing resources.
- Python model memory and processing requirements.
- AI inference latency.
- File-upload size and storage requirements.
- Database connectivity and security.
- External API availability, limits and cost.
- HTTPS and environment configuration.
- Deployment and maintenance complexity.

Google Colab may be used for experimentation and model evaluation where appropriate. It is not assumed to be the permanent production hosting environment.

## 8.3 Environment Configuration

Sensitive configuration values must be stored outside committed source files.

Examples include:

- Database connection strings.
- Authentication secrets.
- AI service credentials.
- External API keys.
- Environment-specific service URLs.

Development, testing and production configurations should be kept separate where practical.

The final deployment topology and hosting provider remain undecided.

---

# 9. QUALITY AND RELIABILITY CONSIDERATIONS

## 9.1 Performance

Ordinary API requests and AI processing tasks have different performance characteristics.

The proposed SRS target for ordinary non-AI API requests is to complete within three seconds for at least 95% of test requests under the agreed test environment.

AI inference and large-file processing are excluded from that target and must be measured separately.

Long-running operations should provide processing status or progress feedback where feasible.

## 9.2 Scalability

The separation of frontend, backend and AI processing responsibilities allows these components to be evaluated and scaled independently if required.

Actual scaling arrangements will depend on the selected hosting platform, model resource requirements and project constraints.

## 9.3 Reliability and Error Handling

The architecture must account for:

- Database connection failures.
- Invalid authentication and permissions.
- Unsupported or oversized uploads.
- File-storage failures.
- Text-extraction failures.
- AI-service timeouts or unavailable services.
- Invalid or incomplete AI responses.
- Failed assessment or result persistence.

The system must not report an operation as successful when the required persistence operation has failed.

## 9.4 Maintainability

Logical modules should have clear responsibilities and well-defined interfaces.

The project should maintain:

- Source-code organisation.
- API documentation.
- Database design documentation.
- Version control and Git history.
- Testing documentation.
- Configuration documentation.
- Records of unresolved design decisions.

---

# 10. ARCHITECTURAL DECISIONS AND OPEN QUESTIONS

## 10.1 Provisional Decisions

| ID | Decision | Current position |
|---|---|---|
| ADR-001 | Application architecture | Layered modular web application |
| ADR-002 | Frontend technology | React.js and Tailwind CSS |
| ADR-003 | Backend technology | Node.js and Express.js |
| ADR-004 | AI processing | Separate Python-based service |
| ADR-005 | Application database | MongoDB Atlas |
| ADR-006 | Data modelling | Mongoose |
| ADR-007 | Assessment workflow | AI estimate followed by teacher review and finalisation |
| ADR-008 | Initial document formats | PDF, DOCX and TXT |
| ADR-009 | Application access control | The backend is authoritative for authentication, authorisation and protected application-data access |

These decisions reflect the current project requirements and proposed technology stack. They are subject to supervisor review and technical evaluation.

## 10.2 Open Technical Decisions

| ID | Open question | Required investigation |
|---|---|---|
| OPEN-001 | Which language model should be used? | Compare suitability, resource requirements, licence and output quality |
| OPEN-002 | Which embedding model should be selected? | Evaluate retrieval relevance and compatibility |
| OPEN-003 | Which retrieval or vector-storage method should be used? | Compare implementation complexity, resource requirements and retrieval quality |
| OPEN-004 | Should AI inference run locally or use an external API? | Evaluate cost, privacy, availability, latency and hardware |
| OPEN-005 | Where should original uploaded files be stored? | Evaluate access control, storage limits, cost and integration |
| OPEN-006 | How should the backend communicate with the Python service? | Define protocol, authentication, request format and error handling |
| OPEN-007 | Which hosting provider should be used? | Evaluate deployment compatibility, cost and available resources |
| OPEN-008 | What are the final upload and document-processing limits? | Establish practical limits and test them |
| OPEN-009 | What data-retention and deletion policy is required? | Define retention, deletion and backup behaviour |
| OPEN-010 | What is the final account activation workflow? | Confirm self-registration and administrator approval rules |

## 10.3 Architecture Validation

The proposed architecture should be reviewed against:

- Functional requirements in the SRS.
- Non-functional requirements in the SRS.
- Use-case specifications.
- Context Diagram and Data Flow Diagrams.
- Sequence diagrams.
- Database design.
- API documentation.
- Project resource and schedule constraints.

Any approved changes should be reflected in the architecture document and related design artefacts.

---

# 11. REQUIREMENTS-TO-COMPONENT MAPPING

| Requirement area | Main architectural component |
|---|---|
| FR-AUTH – Authentication | Backend Authentication Module |
| FR-ADMIN – Administration | Backend User Management Module |
| FR-DOC – Document Management | Frontend, Backend Document Module and AI extraction support |
| FR-LEARN – Learning Assistance | Frontend, Backend Learning Module and Python AI Service |
| FR-QA – Document Q&A | Backend Question Answering Module, AI Service and retrieval storage |
| FR-ASSESS – Assessment Management | Backend Assessment Module |
| FR-EVAL – AI Evaluation | Backend Evaluation Module and Python AI Service |
| FR-REPORT – Reporting | Backend Reporting Module and MongoDB Atlas |
| FR-GEN – General Requirements | All relevant system layers |

This is a high-level mapping. Detailed requirement-to-component-to-test traceability will be maintained as implementation and testing progress.

---

# 12. CONCLUSION

The proposed Note AI architecture separates presentation, application processing, AI functionality and persistent data management into distinct logical layers.

The React frontend provides role-based user interfaces. The Node.js/Express backend coordinates application workflows and enforces authentication and authorisation. The Python AI service performs selected document-processing and AI tasks. MongoDB Atlas provides persistent application data storage.

This architecture supports the intended learning and assessment workflows while preserving teacher oversight of AI-assisted evaluation.

The design remains provisional in areas where model selection, retrieval technology, file storage, hosting and deployment arrangements have not yet been decided. These matters must be evaluated and reviewed before the architecture is treated as final.

---

**End of System Architecture Design – Note AI**

**Document Status:** Initial Draft – Pending Supervisor Review.
