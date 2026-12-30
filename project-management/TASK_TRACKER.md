
# Note AI â€” Task Tracker

**Project:** AI-Powered Smart Learning and Automated Assessment System

**Application:** Note AI

**Student:** Akhil K B

**Course:** Bachelor of Computer Applications (BCA)

**Academic Year:** 2026â€“2027

Legend:
- [x] Completed
- [ ] Pending
- [~] In Progress
- [!] Requires verification or approval

---

# Phase 0 â€” Domain Study and Proposal

## 0.1 Project Setup
- [x] Finalise project name and academic title.
- [x] Create GitHub repository.
- [x] Configure Git and clone repository.
- [x] Create project directory structure.
- [x] Create project management documentation.
- [x] Push initial project documentation to GitHub.

## 0.2 Domain Study and Literature Review
- [x] Collect an initial list of 10 research papers.
- [x] Complete detailed literature review of Paper 1.
- [x] Complete detailed literature review of Paper 2.
- [!] Obtain and verify full texts of Papers 3 and 10.
- [x] Complete literature reviews for Papers 3â€“10 using available sources.
- [x] Compare research methodologies and findings.
- [x] Identify limitations in existing research.
- [x] Identify and document the research gap.
- [x] Prepare research paper list.
- [x] Prepare research comparison document.
- [x] Complete ten-paper literature review audit.

## 0.3 Project Proposal
- [x] Prepare the problem statement.
- [x] Define project objectives.
- [x] Define project scope and limitations.
- [x] Conduct feasibility analysis.
- [x] Finalise the proposed methodology.
- [x] Identify tools and technologies.
- [x] Define expected outcomes.
- [x] Prepare project Gantt chart.
- [x] Complete project proposal document.
- [x] Prepare Review 0 presentation.
- [ ] Present proposal to the evaluation panel.
- [ ] Obtain proposal approval.

## 0.4 Phase 0 Documentation
- [x] Prepare Review 0 presentation speaker notes.
- [x] Prepare project proposal presentation.
- [x] Prepare college Gantt Chart.
- [x] Maintain project diary and changelog.
- [x] Push completed Phase 0 research documentation to GitHub.

---

# Phase 1 â€” Requirement Engineering and System Design

## 1.1 Requirements Engineering
- [ ] Identify and document all project stakeholders.
- [x] Gather functional requirements (82 unique requirements).
- [x] Gather non-functional requirements (64 unique requirements).
- [x] Define initial user roles and permissions.
- [x] Define initial system constraints and assumptions.
- [x] Prepare complete Software Requirements Specification (SRS) draft.
- [ ] Review SRS requirements with the project supervisor.
- [ ] Resolve open design decisions.
- [ ] Finalise and obtain approval for the SRS.


## 1.2 System Analysis and Modelling

- [x] Prepare initial use-case specifications (16 use cases).
- [x] Create initial use-case diagram (16 use cases).
- [x] Create initial Context Diagram.
- [x] Create Level 0 Data Flow Diagram.
- [x] Create Level 1 DFD for Process 1.0 â€” Authentication and User Management.
- [x] Create Level 1 DFD for Process 2.0 â€” Document Management and Text Extraction.
- [x] Create Level 1 DFD for Process 3.0 â€” AI Learning Assistance and Document Q&A.
- [x] Create Level 1 DFD for Process 4.0 â€” Assessment Management and Submission.
- [x] Create Level 1 DFD for Process 5.0 â€” AI Evaluation and Teacher Review.
- [x] Create Level 1 DFD for Process 6.0 â€” Results and Performance Reporting.
- [!] Confirm whether any additional UML diagrams are explicitly required by the syllabus; do not create unrequired diagrams.
- [ ] Define and validate major system workflows.
- [x] Create initial UML Class Diagram based on the proposed SRS and database design (pending visual refinement and supervisor review).
- [!] Review and validate diagrams with the project supervisor.


## 1.3 System Design
- [x] Prepare initial system architecture design and high-level diagram (pending supervisor review).
- [!] Review and obtain supervisor approval for the system architecture.
- [x] Create initial Entity Relationship (ER) diagram (pending supervisor review).
- [x] Identify database entities and relationships.
- [x] Prepare the proposed MongoDB collection design.
- [x] Define API endpoints.
- [ ] Design frontend component structure.
- [ ] Design UI/UX screens.
- [x] Define authentication and authorisation design.
- [ ] Complete technical design documentation.

## 1.4 Phase 1 Documentation
- [x] Prepare complete SRS draft.
- [ ] Review and approve SRS.
- [x] Prepare initial system architecture documentation (pending supervisor review).
- [!] Review and approve system architecture documentation with the project supervisor.
- [x] Prepare the initial database design documentation (pending supervisor review).
- [!] Review and obtain supervisor approval for the database design.
- [x] Complete API design documentation.
- [!] Initial use-case, Context, DFD, sequence and class diagram drafts prepared; confirm syllabus requirements and obtain supervisor review.
- [ ] Review and update project documentation.
- [x] Update project diary and changelog.
- [ ] Commit and push Phase 1 deliverables to GitHub.

---

# Phase 2 â€” Development and Implementation

## 2.1 Development Environment
- [x] Configure frontend environment.
- [x] Configure backend environment.
- [x] Configure MongoDB Atlas connection.
- [x] Set up Python AI service environment.
- [x] Configure environment variables.
- [x] Establish development and testing workflow.

## 2.2 Frontend Development
- [x] Create responsive application layout.
- [x] Develop authentication screens.
- [x] Develop student dashboard.
- [x] Develop teacher assessment-management interface (teacher dashboard functionality for assessment workflows).
- [x] Develop admin interface (administrator user management, role-aware navigation and account controls).
- [x] Develop document upload interface.
- [x] Develop learning and assessment interfaces for the implemented workflows.

## 2.3 Backend Development
- [x] Configure Express server.
- [x] Implement authentication and authorisation.
- [x] Create database schemas and models.
- [x] Implement user management.
- [x] Implement document management.
- [x] Implement assessment management for the current single-question assessment workflow.
- [~] Implement and integrate the required REST APIs for the current learning and assessment workflows; review remaining reporting/API requirements.

## 2.4 AI Service Development
- [x] Configure Python AI service.
- [x] Implement document text extraction.
- [x] Implement text summarisation.
- [x] Implement keyword and concept extraction.
- [x] Implement question generation.
- [x] Implement document retrieval.
- [ ] Implement RAG-based question answering.
- [ ] Implement semantic similarity.
- [~] Implement provisional reference-term coverage estimation; semantic evaluation and validation remain pending.

### Current Scope Clarification (29 December 2026)
- Dedicated keyword and concept extraction has been removed from the active learning-feature scope.
- The historical completed extraction task above is retained as a record of earlier implementation.
- Assessment keyword/concept coverage and missing-concept feedback remain in scope.
- Existing saved `keywords` and `concepts` generated-material records remain supported for legacy compatibility.
- The Process 3.0 DOT and PlantUML sources have been updated to reflect the revised eight-process workflow.
- The regenerated Process 3.0 SVG and PNG passed technical generation checks; the PNG layout is not visually approved.
- No further Process 3.0 diagram redesign is planned as part of this scope-alignment activity.
## 2.5 Integration
- [x] Integrate frontend and backend for implemented learning workflows.
- [x] Integrate backend and database.
- [x] Integrate backend and AI service.
- [x] Integrate implemented learning modules.
- [x] Integrate assessment creation, assignment, submission, review and result-release modules.
- [~] Verify the learning and assessment workflows; broader integration and security verification remain pending.

---

# Phase 3 â€” Testing, Validation and Evaluation

## 3.1 Functional Testing
- [x] Test user authentication.
- [x] Test role-based access.
- [x] Test administrator login, role-based routing, user listing, search and filters.
- [x] Verify student and teacher accounts are denied direct access to administrator API endpoints (HTTP 403).
- [x] Verify administrators cannot change their own role or account status (HTTP 403).
- [x] Verify administrator role changes revoke existing access and refresh sessions (HTTP 401).
- [x] Verify account suspension revokes existing access sessions and blocks login; verify reactivation permits login.
- [x] Verify the disposable security-test account was restored to active student status.
- [x] Test document uploads and extraction.
- [x] Test summarisation.
- [x] Test question generation.
- [x] Test practice-question regeneration and saved-set retrieval after revisiting a document.
- [x] Test document-grounded Q&A.
- [x] Test assessment creation, assignment, publication and student submission.
- [~] Test provisional reference-term coverage estimation; semantic evaluation accuracy remains unverified.
- [x] Test teacher review, final-mark adjustment, saving and result release.

## 3.2 AI Evaluation
- [ ] Evaluate summary quality.
- [ ] Evaluate generated question quality.
- [ ] Evaluate retrieval relevance.
- [ ] Evaluate answer assessment accuracy.
- [ ] Compare AI-generated marks with teacher-assigned marks where feasible.
- [ ] Analyse errors and limitations.

## 3.3 Quality Assurance
- [x] Establish the automated Python testing environment for the AI service.
- [x] Implement and execute automated AI-service unit and API tests; 29 pytest cases passed for the assessment evaluation endpoint.
- [ ] Implement backend integration tests for assessment evaluation and reporting.
- [ ] Perform integration testing.
- [ ] Perform usability testing.
- [ ] Perform security checks.
- [ ] Independently test last-active-administrator protection and concurrent account-management transaction behaviour.
- [x] Test assessment access isolation with a second student account, including unassigned assessment access, submission attempts and released-result access; five direct API checks passed.
- [ ] Fix identified bugs.
- [ ] Conduct final system validation.

---

# Final Phase â€” Documentation and Submission

- [ ] Prepare final project report.
- [ ] Prepare testing documentation.
- [ ] Prepare user documentation.
- [ ] Prepare technical documentation.
- [ ] Capture application screenshots.
- [ ] Prepare final project presentation.
- [ ] Prepare project demonstration.
- [ ] Complete final GitHub repository documentation.
- [ ] Submit final project.
- [ ] Prepare for project viva.

---

# Project Management

- [x] Create PROJECT_DIARY.md.
- [x] Create CHANGELOG.md.
- [x] Create TASK_TRACKER.md.
- [x] Create BUG_TRACKER.md.
- [ ] Update project diary regularly.
- [ ] Record significant changes in changelog.
- [ ] Track and resolve reported bugs.
- [ ] Commit meaningful changes to Git.
- [ ] Push project progress to GitHub regularly.

---

## Sequence Diagram Documentation

### Sequence Diagram Creation
- [x] Create authentication and user management sequence diagram.
- [x] Create document upload and processing sequence diagram.
- [x] Create AI learning assistance and document Q&A sequence diagram.
- [x] Create assessment creation and assignment sequence diagram.
- [x] Create assessment submission, AI evaluation and teacher review sequence diagram.
- [x] Create results and performance reporting sequence diagram.

### Diagram Exports and Validation
- [x] Prepare PlantUML source files for all six diagrams.
- [x] Generate SVG exports for all six diagrams.
- [x] Generate PNG exports for all six diagrams.
- [x] Validate sequence diagram source content.
- [x] Review all six rendered diagrams.

### Supervisor Review
- [ ] Submit sequence diagrams to project supervisor.
- [ ] Record supervisor feedback.
- [ ] Incorporate required corrections.
- [ ] Obtain supervisor approval.

## Process 5.0 — AI Evaluation and Teacher Review Implementation

- [x] Integrate Gemini API with the Python AI service.
- [x] Implement rubric-based semantic assessment evaluation.
- [x] Return structured criterion-level marks and explanations.
- [x] Identify strengths, missing concepts and factual inaccuracies.
- [x] Generate detailed AI feedback.
- [x] Store AI estimates separately from teacher-final marks.
- [x] Integrate AI evaluation with the Node.js assessment controller.
- [x] Display detailed Gemini evaluation evidence in the teacher interface.
- [x] Preserve teacher-controlled mark adjustment and finalisation.
- [x] Verify teacher-controlled result release.
- [x] Verify student receives the teacher-final mark.
- [x] Verify frontend production build.
- [ ] Test evaluation quality across additional question types and answer styles.
- [ ] Test Gemini quota exhaustion, temporary service failures and retry behaviour.
- [ ] Complete broader assessment security and access-control testing.
- [ ] Review student-data privacy implications before using Gemini with real submissions.
- [x] Establish the AI-service automated testing environment using pytest and FastAPI TestClient.
- [x] Declare the Google GenAI SDK and pin the development testing dependencies.
- [x] Implement automated AI-service evaluation endpoint tests; 29 pytest cases passed.
- [x] Test Gemini response validation, scoring consistency and provider failure handling using mocked provider responses.
- [ ] Implement backend integration tests for evaluation persistence and teacher review.

## Process 6.0 — Results and Performance Reporting Implementation

### Backend

- [x] Implement the student released-results reporting endpoint.
- [x] Implement the teacher performance overview endpoint.
- [x] Implement teacher assessment-level reporting.
- [x] Implement teacher student-level performance reporting.
- [x] Enforce authenticated access and role-based route restrictions.
- [x] Scope reporting data using the authenticated user identity.
- [x] Restrict student result reports to released submissions.
- [x] Restrict teacher reports to assessments and students managed by the authenticated teacher.

### Frontend

- [x] Add role-aware reporting navigation.
- [x] Implement the student My Results page with released marks and teacher feedback.
- [x] Implement the teacher Performance overview.
- [x] Display assessment-level submission and result summaries.
- [x] Display individual student performance and released results.
- [x] Preserve the existing assessment workflows and routes.
- [x] Verify the frontend production build.

### Verification

- [x] Verify unauthenticated reporting requests are rejected with HTTP 401.
- [x] Verify student access to teacher reporting endpoints is rejected with HTTP 403.
- [x] Verify teacher access to the student results endpoint is rejected with HTTP 403.
- [x] Verify authenticated student and teacher reporting responses.
- [x] Manually test teacher overview, assessment report and student performance interfaces.
- [x] Verify role-aware reporting navigation and displayed reporting data.
- [ ] Test teacher-to-teacher reporting isolation using two distinct teacher accounts.
- [ ] Complete broader reporting security, integration and usability testing.

### Historical Status Clarification

- Earlier reporting/API items marked pending are superseded only to the extent explicitly verified in this Process 6.0 implementation and verification entry.
- Process 5.0 Gemini evaluation remains provisional and subject to teacher review.
