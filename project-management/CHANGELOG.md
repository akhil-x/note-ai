# Changelog

All notable project changes will be recorded here.

## [0.1.0] — 04 December 2026

### Added
- Initial GitHub repository.
- Initial project directory structure.
- Project identity and documentation setup.

## [0.2.0] — 06 December 2026

### Added
- Prepared Phase 0 research and literature review documentation.
- Added the project proposal and supporting documents.
- Added research comparison and bibliography.
- Added the Review 0 presentation with speaker notes.
- Prepared the Phase 0 completion checklist.
- Completed the initial project documentation review.

## [0.3.0] — 12 December 2026

### Added
- Created the complete Software Requirements Specification (SRS) draft.
- Documented 82 unique functional requirements.
- Documented 64 unique non-functional requirements.
- Prepared 16 use-case specifications.
- Added system interface requirements and proposed API groups.
- Documented logical data entities and relationships.
- Added acceptance criteria and requirements traceability.
- Recorded open technical and design decisions.

### Changed
- Updated the Phase 1 section of the project task tracker.
- Updated the project diary with the SRS preparation milestone.
- Refined the distinction between completed requirements documentation and pending system design activities.

### Verification
- Verified all 10 major SRS sections.
- Verified unique functional, non-functional, and use-case identifiers.
- Ran Git whitespace checks without reported errors.

### Status
- SRS is a draft pending supervisor review and approval.
- System architecture, database design, diagrams, and API design remain pending.

## [0.4.0] - In Progress

### Added

- Created the initial use-case diagram for Note AI.
- Represented three system actors: Student, Teacher, and Admin.
- Included all 16 use cases identified in the SRS.
- Added the PlantUML source and SVG diagram under `docs/diagrams/use-case/`.
- Created the initial Context Diagram for Note AI.
- Represented Student, Teacher, and Admin as external entities.
- Defined the main input and output data flows between the actors and Note AI.
- Established the Note AI system boundary.
- Added the PlantUML source and SVG diagram under `docs/diagrams/context/`.
- Created the initial Level 0 Data Flow Diagram with six major system processes and five logical data stores.
- Documented major data flows for authentication, document management, learning assistance, assessment, evaluation, and reporting.
- Added the Level 0 PlantUML, Graphviz DOT, SVG, and PNG files under `docs/diagrams/dfd/`.
- Created the Level 1 DFD for Process 1.0 — Authentication and User Management.
- Decomposed Process 1.0 into seven subprocesses.
- Added the Process 1.0 PlantUML, Graphviz DOT, SVG, and PNG files.
- Created the Level 1 DFD for Process 2.0 — Document Management and Text Extraction.
- Decomposed Process 2.0 into seven subprocesses covering upload, validation, storage, extraction, content preparation, retrieval, and soft deletion.
- Updated Level 0 document-management flows to include document listing, viewing, and deletion.
- Added the Process 2.0 PlantUML, Graphviz DOT, SVG, and PNG files.
- Created the Level 1 DFD for Process 3.0 — AI Learning Assistance and Document Q&A.
- Decomposed Process 3.0 into nine subprocesses covering request validation, document retrieval, summary generation, keyword and concept extraction, practice-question generation, document-grounded Q&A, and output delivery.
- Updated Level 0 to include explicit ownership and permission lookup flows for Process 3.0.
- Added the Process 3.0 PlantUML, Graphviz DOT, SVG, and PNG files.

### Changed

- Updated Level 0 authentication flows to include logout and profile management.
- Updated Level 0 document-management flows to maintain consistency with Process 2.0.
- Updated Level 0 learning-assistance flows to include permission validation for Process 3.0.
- Updated `PROJECT_DIARY.md` with system modelling activities and decisions.
- Updated the Phase 1 system analysis and modelling task tracker.

### Verification

- Checked all 16 use cases and actor associations.
- Reviewed the include relationships in the assessment submission workflow.
- Verified the three external entities and their data flows in the Context Diagram.
- Passed the Context Diagram source-content checks and SVG XML validation.
- Verified all six major processes and five logical data stores in the Level 0 DFD.
- Checked authentication, logout, profile-management, and permission flows.
- Verified all seven subprocesses and main data flows in Process 1.0.
- Verified all seven subprocesses and main data flows in Process 2.0.
- Checked consistency of upload, validation, and extraction status flows between diagram levels.
- Verified all nine subprocesses and their main data flows in Process 3.0.
- Compared the Process 3.0 DOT and PlantUML sources for consistency.
- Reviewed the rendered Level 0 and Level 1 diagrams for Processes 1.0, 2.0, and 3.0.
- Confirmed the generated diagram files have non-zero file sizes.

### Status

- Initial use-case diagram completed as a draft.
- Initial Context Diagram completed as a draft.
- Level 0 DFD completed as an initial draft.

- Level 1 DFDs for Processes 1.0, 2.0, 3.0, 4.0, 5.0, and 6.0 completed as initial drafts.
- Additional UML diagrams, system architecture, database design, and API/UI design remain pending.
- SRS and diagrams remain subject to supervisor review and approval.

### Level 1 DFD – Process 4.0

- Added Level 1 DFD for Process 4.0 — Assessment Management and Submission.
- Defined eight subprocesses (4.1–4.8) covering assessment creation, question management, assignment, retrieval, answer validation and submission.
- Included D1 User Accounts & Roles for permission validation.
- Included D4 Assessments, Questions & Rubrics for assessment configuration and assignment records.
- Included D5 Submissions & Evaluations for student submission records.
- Added teacher confirmation for assessment saving, assignment and publication.
- Added student submission receipt and status flows.
- Created Graphviz DOT and PlantUML source files.
- Generated SVG and PNG diagram outputs.
- Reviewed the rendered diagram for flow connectivity and readability.
- Excluded draft saving from the initial design.
- Kept AI evaluation and teacher review within Process 5.0.

### Level 1 DFD - Process 5.0

- Added Level 1 DFD for Process 5.0 - AI Evaluation and Teacher Review.
- Defined eight subprocesses covering evaluation requests, permission validation, submitted-answer retrieval, evaluation-criteria retrieval, AI evaluation, validation, teacher review and finalisation.
- Included D4 - Assessments, Questions and Rubrics.
- Included D5 - Submissions and Evaluations.
- Represented AI-generated evaluation estimates separately from teacher-finalised marks.
- Included validation and storage of AI evaluation records.
- Included teacher review, mark adjustment and finalisation flows.
- Created Graphviz DOT and PlantUML source files.
- Generated SVG and PNG diagram outputs.
- Reviewed the rendered diagram and verified all eight subprocesses.
- Validated the generated SVG XML.
- Retained the diagram as an initial draft pending supervisor review and approval.

### Level 1 DFD - Process 6.0

- Added Level 1 DFD for Process 6.0 - Results and Performance Reporting.
- Defined seven subprocesses covering report requests, access validation, evaluation retrieval, assessment retrieval, performance calculation, report generation and presentation.
- Included Student and Teacher as external entities.
- Included D1 - User Accounts and Roles.
- Included D4 - Assessments, Questions and Rubrics.
- Included D5 - Submissions and Evaluations.
- Represented student personal results and teacher class-performance reports.
- Created Graphviz DOT and PlantUML source files.
- Generated SVG and PNG diagram outputs.
- Reviewed the rendered diagram and verified all seven subprocesses.
- Validated the generated SVG XML.
- Retained the diagram as an initial draft pending supervisor review and approval.
### System Architecture - Initial Draft

- Added the initial Note AI System Architecture Design document under docs/architecture/.
- Defined four logical layers: Presentation, Application, AI Processing and Data.
- Documented component responsibilities and communication between the frontend, backend, AI service and data components.
- Defined backend-controlled authentication, authorisation, database operations and file-storage access.
- Documented major system workflows, security architecture, data responsibilities, deployment considerations and reliability requirements.
- Added nine provisional architectural decisions and ten open technical questions.
- Created the high-level architecture diagram using PlantUML.
- Generated PlantUML SVG and PNG exports under docs/diagrams/architecture/.
- Updated the Mermaid architecture diagram in the system architecture document to align with the rendered PlantUML diagram.
- Reviewed the rendered Version 3 architecture diagram.
- Validated the architecture document structure, security boundaries and storage responsibilities.
- Retained the architecture document and diagram as initial drafts pending supervisor review and approval.
## [0.5.0] — Planned
- Core frontend, backend, and database implementation.

## [0.7.0] — Planned
- AI and NLP service integration.

## [0.9.0] — Planned
- Testing, evaluation, and refinements.

## [1.0.0] — Planned
- Final project release and submission.

### Sequence Diagrams - Initial Drafts

- Added six sequence diagrams covering the major Note AI application workflows.
- Added authentication and user management sequence diagram (UC-001, UC-002 and UC-016).
- Added document upload and processing sequence diagram (UC-003).
- Added AI learning assistance and document Q&A sequence diagram (UC-004 to UC-007).
- Added assessment creation and assignment sequence diagram (UC-008 and UC-009).
- Added assessment submission, AI evaluation and teacher review sequence diagram (UC-010 to UC-013).
- Added results and performance reporting sequence diagram (UC-014 and UC-015).
- Created six PlantUML source files in docs/diagrams/sequence/.
- Generated six SVG diagram exports.
- Generated six PNG diagram exports.
- Reviewed all six rendered diagrams for readability and workflow representation.
- Validated the PlantUML source content using PowerShell checks.
- Retained all six diagrams as initial drafts pending supervisor review and approval.

### Database Design - Initial Draft

- Added the initial Note AI Database Design document under docs/database-design/.
- Defined a proposed ten-collection MongoDB design.
- Documented collection fields, relationships, indexes and validation rules.
- Added business rules for authentication, document ownership, assessment assignments, submissions, evaluation and result release.
- Documented AI evaluation estimates separately from teacher-finalised marks.
- Defined a separate evaluation review-history collection.
- Documented security, data ownership, access control and backend validation requirements.
- Added data workflow descriptions, DFD traceability, Mongoose implementation guidance and open design decisions.
- Validated the document structure and consistency using eight PowerShell checks.
- Retained the database design as an initial proposal pending supervisor review and approval.
- Database schemas and collections have not yet been implemented.

### Entity Relationship Diagram - Initial Draft

- Added the initial Note AI Entity Relationship Diagram under docs/diagrams/erd/.
- Represented the proposed ten MongoDB collections across the Document and AI Learning and Assessment and Evaluation domains.
- Included primary keys, foreign-key references and relationship cardinalities.
- Represented all six user-reference relationships, using solid and dashed connectors to distinguish the relationship groups.
- Represented questions[] in assessments and answers[] in submissions as embedded data.
- Added the cardinality legend and explanatory footer.
- Created the Graphviz DOT source and generated SVG and PNG exports.
- Retained the corresponding PlantUML source describing the same ten collections and relationships; final visual exports were generated using Graphviz.
- Validated the DOT source using Graphviz.
- Reviewed the final PNG for readability, layout and relationship representation.
- Retained the ERD as an initial draft pending supervisor review and approval.
- Database schemas and collections have not yet been implemented.
### API Design - Initial Draft

- Added the initial Note AI API Design document under docs/api-documentation/.
- Documented proposed REST API conventions, endpoint groups and detailed API contracts.
- Defined authentication and role-based authorisation requirements.
- Documented request validation, business rules, response formats and error handling.
- Described proposed document processing, AI learning assistance and document-grounded Q&A workflows.
- Documented assessment creation, assignment, submission, evaluation, teacher review and reporting workflows.
- Mapped proposed API operations to the database design.
- Included API security considerations and requirements traceability.
- Recorded unresolved design decisions and implementation considerations.
- Retained the API design as an initial draft pending supervisor review and approval.
- API endpoints have not yet been implemented or tested.

### UML Class Diagram - Initial Draft

- Added the initial Note AI UML Class Diagram under docs/diagrams/class/.
- Based the proposed domain model on SRS v1.0 and Database Design v1.0.
- Represented persistent entities, embedded value objects, attributes and relationships.
- Included relationship multiplicities and optional attributes.
- Created the Graphviz DOT source.
- Generated PNG and SVG exports.
- Copied the three files into the repository and regenerated the exports locally.
- Validated the DOT source and successful export generation.
- Identified remaining visual layout and title-encoding issues during PNG inspection.
- Retained the diagram as an initial draft pending supervisor review.
- No application models or database collections have been implemented yet.
### Document Processing and AI Learning - Implementation Milestone

- Implemented backend integration for document-grounded question answering.
- Added BM25-based extractive retrieval for specific document questions.
- Added question-term expansion using configured synonyms.
- Added document overview retrieval for broad document-level questions.
- Improved passage extraction to exclude standalone section headings.
- Preserved passage offsets and source-reference metadata.
- Added answerability handling for questions unsupported by the uploaded document.
- Stored generated Q&A materials and source references in MongoDB.
- Verified document overview, algorithm and database questions through the API.
- Verified rejection of an unrelated photosynthesis question.
- Confirmed successful generation status and relevant source references for tested requests.
- Frontend integration and broader system testing remain pending.


### Frontend Learning Workspace and Saved Practice Question History

- Integrated the React frontend with the implemented learning APIs.
- Added document learning interfaces for summaries, keywords, concepts, practice questions and document-grounded Q&A.
- Added practice-question answer checking, answer revealing and source-sentence display.
- Enabled regeneration of fresh practice-question sets using randomized selection among high-ranking YAKE candidates.
- Connected the existing generated-material retrieval endpoint to the frontend.
- Added a saved practice-question history selector showing generation dates and question counts.
- Enabled reopening previously generated question sets without generating them again.
- Verified retrieval of 23 saved question sets and persistence across browser refreshes.

### Assessment Management and Teacher-Reviewed Evaluation — Implementation Milestone

#### Added
- Implemented teacher assessment creation, including instructions, descriptive question content, maximum marks, reference answers and optional marking guidance.
- Implemented assignment and publication of assessments to selected student accounts.
- Implemented student assessment retrieval, answer submission and submission-status display.
- Implemented teacher submission review and provisional answer evaluation using reference-term coverage.
- Implemented teacher editing and saving of final marks separately from the provisional estimate.
- Implemented teacher-controlled result release and student access to released marks and feedback.
- Provisioned a dedicated active teacher account through a one-time local account-creation script; public registration remains student-only.

#### Verification
- Confirmed the backend health endpoint returns a healthy response.
- Confirmed the protected assessment API route rejects unauthenticated requests with HTTP 401.
- Confirmed the frontend production build succeeds.
- Tested assessment creation, assignment and publication using a teacher account.
- Verified the assigned assessment appears in the student account.
- Submitted a student answer and verified the submission appears in teacher review.
- Generated a provisional estimate, changed the mark as teacher, saved the final mark and released the result.
- Verified the student can view the released final mark (9/10) and teacher feedback.
- Registered a second student account and verified that the original assessment was not visible in that student's assessment list.
- Ran five authenticated API access-control checks using the second student account:
  - Direct access to the first student's assessment returned HTTP 404.
  - Attempted submission to the unassigned assessment returned HTTP 404.
  - Access to the first student's released result returned HTTP 404.
  - Access to the teacher-only submission-list endpoint returned HTTP 403.
  - Access to the teacher-only assessment-list endpoint returned HTTP 403.
- Confirmed that all five tested requests were rejected with the expected status codes.

#### Limitations and Remaining Work
- The current assessment creation interface supports one descriptive question per assessment; a multi-question builder remains outstanding.
- The current provisional estimate is a reference-term coverage heuristic, not semantic similarity or a validated AI grading model.
- Semantic similarity and robust AI-assisted answer evaluation remain pending.
- The tested cross-student and unassigned-assessment API access checks passed; broader security testing remains pending.
- Broader security, integration and usability testing remain pending.
- The SRS and design documents remain drafts unless and until formally reviewed and approved by the supervisor.

## Process 5.0 — AI Evaluation and Teacher Review Implementation

### Implemented
- Integrated Google Gemini API for rubric-based semantic assessment evaluation.
- Added structured question-level evaluation results.
- Added criterion-level marks and explanations.
- Added strengths, missing concepts, factual inaccuracies and detailed feedback.
- Stored AI estimates separately from teacher-final marks.
- Updated the teacher review interface to display complete evaluation evidence.
- Preserved teacher-controlled mark adjustment, finalisation and result release.
- Preserved the existing assessment and submission access controls.

### Verification
- Successfully evaluated two synthetic student answers.
- Verified semantic evaluation of both technical and alternative wording.
- Verified rubric-level scoring and detailed feedback.
- Verified teacher adjustment of a provisional 9/10 estimate to 8.5/10.
- Verified the released student result displayed the teacher-final 8.5/10.
- Verified the frontend production build.

### Limitations
- Gemini availability can be affected by temporary service errors and free-tier quotas.
- No paid model fallback is configured.
- Free-tier Gemini privacy restrictions must be considered before processing real student information.
- Broader evaluation-quality and security testing remains necessary.

## Process 6.0 — Results and Performance Reporting

### Added

- Added a reporting service for student results and teacher performance data.
- Added authenticated reporting routes under `/api/v1/reports`.
- Added the student released-results endpoint.
- Added the teacher performance overview endpoint.
- Added teacher assessment-level reporting.
- Added teacher student-level performance reporting.
- Added role-based access restrictions and authenticated-user data scoping.
- Added a student My Results interface showing released marks and teacher feedback.
- Added a teacher Performance interface showing overview metrics and assessment summaries.
- Added assessment-level submission reporting and individual student performance views.
- Added role-aware reporting navigation while preserving the existing assessment workflows.

### Verification

- Confirmed unauthenticated requests to all four reporting endpoints returned HTTP 401.
- Confirmed student access to teacher reporting returned HTTP 403.
- Confirmed teacher access to the student results endpoint returned HTTP 403.
- Verified authenticated responses for student results, teacher overview, assessment reports and student performance.
- Manually tested the teacher reporting interfaces and verified the displayed summary metrics, assessment details, student results and feedback.
- Confirmed role-aware navigation for teacher and student accounts.
- Confirmed the frontend production build completed successfully.

### Limitations and Remaining Work

- Cross-teacher ownership isolation has not yet been verified using two distinct teacher accounts.
- Broader reporting security, integration and usability testing remains necessary.
- Reporting test results are based on the available test accounts and dataset; they do not establish production-scale performance or a complete security audit.
## Administrator User Management - Implementation

### Added

- Added authenticated administrator API routes under `/api/v1/admin`.
- Added paginated registered-user listing.
- Added user search by name and email.
- Added role and account-status filtering.
- Added administrator controls for changing user roles and account statuses.
- Added protection against changing the current administrator's own account.
- Added last-active-administrator protection.
- Added session revocation following actual account role/status changes.
- Added role-aware login redirects and route protection.
- Added the administrator User Management interface with account listing, filters and pagination.
- Added administrator-only navigation while preserving student and teacher workspaces.

### Verification

- Confirmed all new administrator backend files passed Node.js syntax checks.
- Confirmed successful MongoDB Atlas connection and backend startup.
- Confirmed administrator login and redirection to the user-management page.
- Confirmed the interface retrieved and displayed four registered accounts.
- Manually verified administrator filtering, search, role/status filters and self-account restrictions.
- Confirmed the frontend production build completed successfully using Vite (2,238 modules transformed).

### Limitations and Remaining Work

- Role/status mutation operations and session revocation have not yet been independently tested.
- Last-active-administrator protection and concurrent transaction behaviour require dedicated tests.
- Non-administrator direct API access-denial tests remain pending.
- Broader integration, security and usability testing remains necessary.

## Administrator Account Security Verification

### Verification
- Verified that student and teacher accounts cannot access administrator user-management APIs (HTTP 403).
- Verified that the administrator cannot change their own role or account status (HTTP 403).
- Successfully changed a disposable student account to the teacher role.
- Verified that the previous access and refresh tokens were rejected after the role change (HTTP 401).
- Confirmed that a fresh login returned the updated teacher role.
- Suspended the disposable account and verified that its previous access session was rejected (HTTP 401).
- Confirmed that login was rejected while the account was suspended (HTTP 403).
- Reactivated the account and confirmed that a fresh login succeeded.
- Restored the disposable account to the student role and verified through the administrator API that its final status was active.
- Confirmed that the administrator user-list endpoint returned five accounts during verification.

### Limitations and Remaining Work
- Last-active-administrator protection has not been independently tested.
- Concurrent account-management transaction behaviour has not been stress-tested.
- Refresh-token revocation following account-status changes has not been independently verified.
- Broader integration, security and usability testing remains necessary; these targeted checks do not constitute a complete security audit.

## Process 5.0 — Automated Testing Environment Setup

### Added

- Declared the pinned Google GenAI SDK dependency in the AI-service production requirements.
- Added a separate AI-service development requirements file.
- Added pytest for automated Python testing.
- Added HTTPX for FastAPI TestClient support.

### Verification

- Verified successful import of the Note AI AI-service application.
- Verified FastAPI TestClient successfully retrieved the OpenAPI schema (HTTP 200).
- Confirmed six API paths were registered.
- Verified pytest 9.2.0, HTTPX 0.29.0 and Google GenAI SDK 3.12.0.
- Confirmed the installed Python environment reported no broken requirements.

### Limitations and Remaining Work

- Automated AI evaluation tests have not yet been implemented.
- Gemini failure handling, evaluation accuracy and backend integration testing remain pending.
- Establishing the testing environment does not constitute complete system validation.

## Process 5.0 - Automated AI-Service Assessment Testing

### Added

- Added an automated pytest suite for the Python AI-service assessment evaluation endpoint.
- Added FastAPI TestClient coverage for authentication, request validation and structured evaluation responses.
- Added mocked Gemini provider-error tests covering quota exhaustion, rate limiting, timeouts, service unavailability and unexpected failures.
- Added validation tests for estimated marks, criterion marks and criterion-total consistency.
- Added a regression test for the score-rounding inconsistency.

### Changed

- Removed independent half-mark rounding of the estimated total so it remains consistent with the criterion-level marks.
- Preserved the original precision of the AI-generated estimated score.

### Verification

- Executed the AI-service assessment test suite: 29 passed.
- Verified service-key authentication and request validation.
- Verified structured response handling and missing Gemini configuration behaviour.
- Verified score-range and criterion-total validation.
- Verified provider-error classification using mocked Gemini responses.
- Verified the score-rounding regression test.
- Confirmed the production source diff contains only the intended scoring change.

### Limitations and Remaining Work

- The automated suite uses mocked Gemini responses and does not establish live-provider reliability or semantic grading accuracy.
- Live Gemini retry behaviour, backend persistence integration, teacher-review integration and broader security testing remain pending.
- AI-generated marks still require teacher review and approval.

## Learning Workflow Scope Alignment - 29 December 2026

### Changed

- Removed dedicated keyword and concept extraction from the active learning workflow.
- Removed the dedicated Python extraction function and API endpoint.
- Removed the corresponding backend service, controller and route integration.
- Removed dedicated keyword-extraction interface references from the frontend.
- Renamed the Python text request model to `TextRequest`.
- Retained YAKE candidate extraction within practice-question generation.
- Retained assessment keyword/concept coverage and missing-concept feedback.
- Preserved the `keywords` and `concepts` generated-material types for compatibility with existing saved records.
- Updated the project task tracker to clarify the revised feature scope.

### Verification

- Python syntax compilation passed.
- Backend JavaScript syntax checks passed.
- Frontend Vite production build passed.
- Git whitespace validation passed.
- Confirmed the dedicated keyword-extraction endpoint and related function references are absent from the active source search.
- Confirmed YAKE remains used in practice-question generation.

### Limitations and Remaining Work

- These changes do not establish semantic assessment evaluation accuracy.
- Teacher review and approval of estimated marks remain required.
- Process 3.0 DOT and PlantUML sources have been aligned with the revised eight-process workflow; the regenerated PNG is technically valid but not visually approved.
- Broader integration, security, privacy and usability validation remain outstanding.

## Process 3.0 DFD Scope Alignment - 30 December 2026

### Changed

- Updated the Process 3.0 Graphviz DOT and PlantUML sources together.
- Removed the dedicated keyword and concept extraction subprocess.
- Retained the eight-process learning workflow, including summarisation, practice-question generation and document-grounded Q&A.
- Retained D1, D2 and D3 and the relevant exception/status flows.
- Preserved assessment keyword/concept coverage and missing-concept feedback as separate assessment functionality.
- Retained YAKE as an internal part of practice-question generation.

### Verification

- Graphviz DOT validation passed.
- SVG generation passed.
- PNG generation passed.
- Obsolete keyword-extraction references are absent from both updated source files.
- Git whitespace validation passed.

### Limitations and Remaining Work

- The regenerated PNG is technically valid but its layout is not visually approved.
- No additional diagram redesign is planned for this scope-alignment activity.
- Final diagram review and supervisor approval remain outstanding.
