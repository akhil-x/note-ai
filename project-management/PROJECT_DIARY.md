# Note AI — Project Diary

This document records actual project activities, decisions, challenges, and progress.

## Entry 001 — 04 December 2026

### Activities
- Finalised the project name as Note AI.
- Confirmed the official academic project title.
- Reviewed the academic project requirements and development phases.
- Created the public GitHub repository.
- Configured Git identity.
- Cloned the repository to the D drive.
- Verified the Git remote, branch, and initial commit.
- Prepared the initial project directory structure.

### Challenges
- The initially selected directory on the D drive did not exist.
- The repository was initially cloned under the C drive.
- Moved the working setup to the D drive by cloning the GitHub repository again.

### Decisions
- Local project directory: `D:\Note AI\note-ai`
- GitHub repository: `https://github.com/akhil-x/note-ai`
- Version control: Git and GitHub.

### Next Activities
- Complete project documentation setup.
- Prepare Phase 0 research and proposal.
- Identify and review at least 10 relevant research papers.
- Prepare the project proposal and Review 0 presentation.

---

## Entry 002 — 05 December 2026

### Activities
- Completed the selection and review of 10 research papers related to AI-powered education, automatic question generation, and automated answer assessment.
- Prepared the consolidated literature review.
- Created the research paper list and research comparison matrix.
- Identified the research gap and the proposed opportunity for the Note AI system.
- Prepared the project bibliography.
- Developed the project problem statement, aim, and objectives.
- Defined the project scope, limitations, and feasibility.
- Prepared the project methodology and identified the proposed tools and technologies.
- Documented the expected project outcomes.
- Prepared the project timeline and Gantt chart.
- Compiled the project proposal and abstract.
- Created the Phase 0 completion checklist.
- Prepared the Review 0 PowerPoint presentation with speaker notes.
- Reviewed the proposal, presentation, and supporting documentation.
- Verified the presence of the Phase 0 documents in the local project repository.

### Decisions
- Retained Note AI as the application name.
- Adopted an iterative and incremental development methodology.
- Selected React.js, Node.js, Express.js, MongoDB Atlas, and Python-based AI/NLP technologies as the proposed technology stack.
- Kept the automated assessment scoring weights provisional until they can be evaluated using teacher-assessed answers.
- Retained teacher oversight as part of the proposed assessment process.

### Challenges
- Refined the automated assessment explanation to clarify score normalisation and provisional scoring weights.
- Corrected documentation references to match the actual Review 0 PowerPoint filename.

### Next Activities
- Complete the remaining Phase 0 verification.
- Finalise and commit the Phase 0 documentation.
- Present the project proposal during Review 0.
- Record feedback from the project guide and review panel.
- Make any required corrections based on the review feedback.
- Proceed to Phase 1 after receiving approval.


---

## Entry 003 — 12 December 2026

### Activities
- Prepared the complete Software Requirements Specification (SRS) for the Note AI application.
- Structured the SRS into 10 major sections covering system introduction, overall description, functional requirements, non-functional requirements, interfaces, constraints, use cases, data requirements, acceptance criteria, and appendices.
- Documented 82 unique functional requirements across the system modules.
- Documented 64 unique non-functional requirements covering performance, security, usability, reliability, maintainability, scalability, compatibility, privacy, AI quality, and accessibility.
- Prepared 16 use-case specifications covering the main system workflows.
- Documented the proposed system interfaces, API groups, logical data entities, and acceptance criteria.
- Recorded unresolved technical and design decisions for future review.
- Verified the SRS document structure and unique requirement identifiers.
- Confirmed that the SRS contains 927 lines.
- Updated the Phase 1 requirements engineering and system modelling tasks in the project task tracker.

### Decisions
- Retained the project title "AI-Powered Smart Learning and Automated Assessment System" and application name "Note AI".
- Kept the SRS as a draft pending supervisor review and approval.
- Retained teacher review and finalisation as part of the proposed AI-assisted assessment workflow.
- Kept AI models, embedding models, vector storage, hosting, and other technical choices open for further evaluation.
- Retained proposed performance targets and assessment scoring weights as provisional until they can be validated.

### Verification
- Confirmed the presence of all 10 major SRS sections.
- Verified 82 unique functional requirement IDs.
- Verified 64 unique non-functional requirement IDs.
- Verified 16 unique use-case IDs.
- Ran `git diff --check` without reported whitespace errors.

### Challenges
- Distinguished between requirements documented in the SRS and features that still need to be designed, implemented, and tested.
- Identified technical decisions that require further evaluation before finalising the system architecture.

### Next Activities
- Review the SRS with the project supervisor.
- Resolve outstanding requirements and technical decisions.
- Prepare the use-case diagram.
- Create the Context Diagram and Data Flow Diagrams.
- Design the proposed system architecture.
- Prepare the ER diagram and MongoDB database design.
- Define API endpoints and frontend component structure.
- Continue Phase 1 system design documentation.

## Entry 004 — 12 December 2026

### Work Completed
- Created the initial Note AI use-case diagram.
- Represented the three system actors: Student, Teacher, and Admin.
- Included all 16 use cases defined in the SRS.
- Reviewed actor associations and use-case relationships.
- Removed inappropriate extend relationships between independent use cases.
- Added the relevant include relationships for the assessment submission workflow.
- Saved the PlantUML source and SVG diagram under `docs/diagrams/use-case/`.

### Validation
- Verified that all 16 use cases are represented in the PlantUML source.
- Verified the three actors and their associations.
- Verified the include relationships.
- Confirmed that no extend relationships remain.

### Current Status
- Initial use-case diagram created.
- Diagram and SRS are still drafts pending supervisor review and approval.

### Next Activities
- Create the Context Diagram.
- Create the Level 0 Data Flow Diagram.
- Create Level 1 Data Flow Diagrams.
- Continue system architecture and database design.

## Entry 005 — 12 December 2026

### Work Completed
- Created the initial Note AI Context Diagram.
- Represented Student, Teacher and Admin as external actors.
- Defined input and output data flows between each actor and Note AI.
- Established Note AI as the central system boundary.
- Identified the backend, AI service and database as internal components.
- Saved the PlantUML source and SVG diagram under `docs/diagrams/context/`.

### Validation
- Verified all three external actors.
- Verified the main input and output data flows.
- Passed all 10 PlantUML source-content checks.
- Validated the SVG XML structure successfully.

### Current Status
- Initial Context Diagram completed as a draft.
- Diagram remains subject to supervisor review and approval.
- Detailed process decomposition is pending in the DFD diagrams.

### Next Activities
- Create the Level 0 Data Flow Diagram.
- Identify the major system processes, data stores and external entities.
- Create Level 1 Data Flow Diagrams.
- Continue system architecture and database design.

---

## Entry 006 — 12 December 2026

### Work Completed
- Created the initial Note AI Level 0 Data Flow Diagram.
- Represented Student, Teacher and Admin as external entities.
- Identified six major system processes:
  - 1.0 Authentication and User Management.
  - 2.0 Document Management and Text Extraction.
  - 3.0 AI Learning Assistance and Document Q&A.
  - 4.0 Assessment Management and Submission.
  - 5.0 AI Evaluation and Teacher Review.
  - 6.0 Results and Performance Reporting.
- Identified five logical data stores covering user accounts, documents, generated learning materials, assessments, and submissions/evaluations.
- Defined the major data flows between external entities, processes and data stores.
- Included teacher review and finalisation of AI-generated assessment estimates.
- Saved the PlantUML source, Graphviz DOT source and SVG diagram under `docs/diagrams/dfd/`.

### Validation
- Verified the PlantUML start and end markers.
- Verified all three external entities.
- Verified all six major processes.
- Verified all five data stores.
- Verified the AI estimate and teacher-review note.
- Passed the SVG XML validation.
- Corrected the initial PowerShell data-store validation expression and confirmed all five stores were detected.

### Current Status
- Initial Level 0 DFD created and structurally validated as a draft.
- Diagram remains subject to supervisor review and approval.
- Level 1 DFDs and remaining system design diagrams are pending.

### Next Activities
- Create Level 1 Data Flow Diagrams.
- Define and validate detailed system workflows.
- Prepare the system architecture diagram.
- Design the ER diagram and MongoDB collections.
- Continue API and frontend design documentation.

---

## Entry 007 — 12–13 December 2026

### Work Completed
- Created the initial Level 0 Data Flow Diagram for Note AI.
- Identified six major system processes and five logical data stores.
- Represented Student, Teacher and Admin as external entities.
- Created the Level 1 DFD for Process 1.0 — Authentication and User Management.
- Decomposed Process 1.0 into seven subprocesses.
- Updated the Level 0 DFD to include logout and profile-management flows for consistency with Level 1.
- Saved PlantUML, Graphviz DOT and SVG files under `docs/diagrams/dfd/`.

### Validation
- Verified the presence of all six DFD files.
- Checked the three external actors and D1 data store references.
- Checked logout and profile-management flows in both diagram levels.
- Verified PlantUML source boundaries.
- Successfully validated both SVG files as XML.
- Successfully regenerated the Process 1.0 DFD PNG using Graphviz 16.1.3.
- Reviewed the rendered diagram for layout and readability.

### Current Status
- Level 0 DFD completed as an initial draft.
- Process 1.0 Level 1 DFD completed as an initial draft.
- Remaining Level 1 DFD processes are pending.
- Diagrams remain subject to supervisor review and approval.

### Next Activities
- Review the DFD diagrams for logical correctness and visual clarity.
- Create Level 1 DFDs for the remaining major processes.
- Continue system architecture and database design.

---

## Entry 008 — 13 December 2026

### Work Completed
- Reviewed the Document Management requirements in the SRS draft.
- Expanded the Level 0 DFD to include document listing, viewing and deletion flows.
- Updated the Level 0 DFD data flows to represent processed content and soft-deletion status.
- Created the Level 1 DFD for Process 2.0 — Document Management and Text Extraction.
- Decomposed Process 2.0 into seven subprocesses:
  - 2.1 Receive Document Upload.
  - 2.2 Validate Document and Permissions.
  - 2.3 Store Document and Metadata.
  - 2.4 Extract Document Text.
  - 2.5 Process and Prepare Content.
  - 2.6 Retrieve and Manage Documents.
  - 2.7 Delete Document (Soft Delete).
- Included ownership and permission checks using D1 — User Accounts and Roles.
- Represented document storage, extracted text, processed content and soft-deletion status using D2 — Documents and Processed Content.
- Updated the PlantUML and Graphviz DOT source files for both diagram levels.
- Generated the SVG and PNG versions using Graphviz.

### Validation
- Verified that all eight Level 0 and Level 1 Process 2.0 files exist and have non-zero file sizes.
- Reviewed the rendered Level 0 and Level 1 Process 2.0 diagrams.
- Verified the seven subprocesses and their main data flows.
- Checked that upload, validation and extraction status terminology is consistent between diagram levels.
- Confirmed that document listing, viewing and soft-deletion flows are represented.
- Confirmed that the diagrams remain based on the current SRS draft.

### Decisions
- Represented document deletion as soft deletion.
- Kept permanent deletion and retention-period rules as outstanding design decisions.
- Kept OCR and scanned-document processing outside the current diagram scope.

### Current Status
- Level 0 DFD updated as an initial draft.
- Level 1 Process 1.0 DFD completed as an initial draft.
- Level 1 Process 2.0 DFD completed as an initial draft.
- All three remain subject to supervisor review and approval.

### Next Activities
- Create Level 1 DFDs for the remaining major processes.
- Continue system architecture and database design.
- Review the diagrams against the SRS and supervisor feedback.

---

## Entry 009 — 14 December 2026

### Work Completed
- Reviewed the Learning Assistance and Document-Grounded Question Answering requirements in the Note AI SRS draft.
- Updated the Level 0 DFD to include explicit ownership and permission lookup flows between Process 3.0 and D1 — User Accounts and Roles.
- Updated the corresponding PlantUML and Graphviz DOT sources for Level 0.
- Regenerated and reviewed the Level 0 SVG and PNG diagrams.
- Created the Level 1 DFD for Process 3.0 — AI Learning Assistance and Document Q&A.
- Decomposed Process 3.0 into nine subprocesses:
  - 3.1 Receive Learning Request.
  - 3.2 Validate Request and Permissions.
  - 3.3 Retrieve Processed Document Content.
  - 3.4 Generate Document Summary.
  - 3.5 Extract Keywords and Concepts.
  - 3.6 Generate Practice Questions.
  - 3.7 Retrieve Relevant Passages.
  - 3.8 Generate Document-Grounded Answer.
  - 3.9 Store and Deliver Learning Outputs.
- Included permission validation using D1 before authorised document retrieval.
- Represented processed document content and relevant passage retrieval using D2 — Documents and Processed Content.
- Represented storage of generated summaries, concepts and practice questions using D3 — Generated Learning Materials.
- Included document-grounded question answering, source references, insufficient-content handling and permission-failure responses.
- Prepared matching PlantUML and Graphviz DOT source files for Level 1 Process 3.0.
- Generated the SVG and PNG diagrams using Graphviz.
- Reviewed the rendered Level 0 and Level 1 Process 3.0 diagrams.

### Validation
- Verified all nine Process 3.0 subprocesses.
- Verified Student and Teacher as external entities.
- Verified D1, D2 and D3 data-store references.
- Compared the PlantUML and DOT sources for consistency.
- Checked permission-validation, document-retrieval, learning-generation and Q&A data flows.
- Confirmed that the four Level 1 Process 3.0 files were generated and have non-zero file sizes.
- Reviewed the final rendered PNG for diagram structure and readability.

### Decisions
- Retained nine subprocesses for Process 3.0.
- Required permission validation before authorised document retrieval.
- Kept the embedding model, retrieval method, vector store and language model as open technical decisions.
- Did not introduce a separate vector database as a confirmed data store.
- Kept generated learning materials identified as AI-generated.
- Retained the SRS and DFD diagrams as drafts pending supervisor review and approval.

### Current Status
- Level 0 DFD updated with Process 3.0 permission flows.
- Level 1 Process 1.0 — Authentication and User Management completed as an initial draft.
- Level 1 Process 2.0 — Document Management and Text Extraction completed as an initial draft.
- Level 1 Process 3.0 — AI Learning Assistance and Document Q&A completed as an initial draft.
- All diagrams remain subject to supervisor review and approval.

### Next Activities
- Create the Level 1 DFD for Process 4.0 — Assessment Management and Submission.
- Continue the remaining Level 1 DFDs.
- Continue system architecture and database design.
- Review all DFDs against the SRS and supervisor feedback.


## Entry 010 — 14 December 2026

### Work Completed
- Reviewed the SRS requirements for Assessment Management and Submission (FR-ASSESS).
- Defined the Level 1 DFD decomposition for Process 4.0.
- Identified eight subprocesses covering assessment requests, permission validation, assessment creation, question management, assignment, retrieval, answer validation and submission storage.
- Included D1 User Accounts & Roles for user and permission validation.
- Included D4 Assessments, Questions & Rubrics for assessment configuration and assignment records.
- Included D5 Submissions & Evaluations for student answers and submission records.
- Created the Process 4.0 DFD using Graphviz DOT and PlantUML.
- Generated and reviewed the SVG and PNG diagram outputs.
- Added teacher confirmation for assessment saving, assignment and publication.
- Verified that submitted answers flow through validation before being stored.
- Excluded draft saving from the initial Process 4.0 design.
- Kept AI evaluation and teacher review within Process 5.0.

### Decisions
- Retained eight subprocesses for Process 4.0.
- Kept D1, D4 and D5 as the data stores used by this process.
- Required submission confirmation only after successful storage.
- Kept AI evaluation outside Process 4.0.
- Retained the SRS and DFD as drafts pending supervisor review.

### Verification
- Verified the presence of all eight subprocesses and three data stores.
- Reviewed the generated PNG for flow direction, connectivity and readability.
- Confirmed that the DOT and PlantUML sources contain the intended process structure.

### Next Activities
- Update the project changelog and task tracker.
- Continue with Level 1 DFD for Process 5.0 — AI Evaluation and Teacher Review.

---

## Entry 011 - 15 December 2026

### Work Completed
- Reviewed the SRS requirements related to AI Evaluation and Teacher Review.
- Created the Level 1 DFD for Process 5.0 - AI Evaluation and Teacher Review.
- Decomposed Process 5.0 into eight subprocesses:
  - 5.1 Receive Evaluation and Review Request.
  - 5.2 Validate Evaluation and Review Permissions.
  - 5.3 Retrieve Submitted Answers.
  - 5.4 Retrieve Evaluation Criteria.
  - 5.5 Generate AI Evaluation Estimate.
  - 5.6 Validate and Store AI Evaluation.
  - 5.7 Review and Finalise Marks.
  - 5.8 Store Final Evaluation and Review Status.
- Included D4 - Assessments, Questions and Rubrics.
- Included D5 - Submissions and Evaluations.
- Represented the teacher review and finalisation of AI-generated evaluation estimates.
- Prepared Graphviz DOT and PlantUML source files.
- Generated the SVG and PNG diagram outputs.

### Decisions
- Retained eight subprocesses for Process 5.0.
- Kept AI-generated marks as estimates subject to teacher review.
- Included validation before storing AI evaluation records.
- Represented teacher-finalised marks and review status in D5.
- Kept the SRS and DFD as drafts pending supervisor review and approval.

### Verification
- Verified the presence of all eight subprocesses.
- Verified D4 and D5 data-store references.
- Reviewed the rendered Process 5.0 PNG.
- Confirmed all four diagram files exist and have non-zero file sizes.
- Validated the generated SVG as XML.

### Current Status
- Level 1 Process 5.0 - AI Evaluation and Teacher Review completed as an initial draft.
- Process 6.0 - Results and Performance Reporting remains to be documented.
- All DFDs remain subject to supervisor review and approval.

### Next Activities
- Update the project changelog.
- Commit and push the Process 5.0 documentation.
- Complete and document Level 1 DFD for Process 6.0 - Results and Performance Reporting.
---

## Entry 012 - 15 December 2026

### Work Completed
- Reviewed the SRS requirements related to Results and Performance Reporting.
- Created the Level 1 DFD for Process 6.0 - Results and Performance Reporting.
- Decomposed Process 6.0 into seven subprocesses:
  - 6.1 Receive Results / Report Request.
  - 6.2 Validate Access and Reporting Scope.
  - 6.3 Retrieve Evaluation Records.
  - 6.4 Retrieve Assessment Details.
  - 6.5 Calculate Performance Metrics.
  - 6.6 Generate Results and Performance Report.
  - 6.7 Present Results and Report.
- Included Student and Teacher as external entities.
- Included D1 - User Accounts and Roles.
- Included D4 - Assessments, Questions and Rubrics.
- Included D5 - Submissions and Evaluations.
- Represented student personal results and teacher class-performance reports.
- Prepared Graphviz DOT and PlantUML source files.
- Generated SVG and PNG diagram outputs.

### Decisions
- Retained seven subprocesses for Process 6.0.
- Required access and reporting-scope validation before retrieving results.
- Used D5 for evaluation and submission records.
- Used D4 for assessment details and grading context.
- Kept student personal results separate from teacher class-performance reports.
- Retained the DFD as an initial draft pending supervisor review and approval.

### Verification
- Verified all seven subprocesses.
- Verified Student and Teacher external entities.
- Verified D1, D4 and D5 data-store references.
- Reviewed the rendered Process 6.0 PNG.
- Confirmed all four diagram files exist and have non-zero file sizes.
- Validated the generated SVG as XML.

### Current Status
- Level 1 Process 6.0 - Results and Performance Reporting completed as an initial draft.
- Level 1 DFDs for all six major processes have initial drafts.
- All DFDs remain subject to supervisor review and approval.

### Next Activities
- Commit and push the Process 6.0 documentation.
- Continue system architecture, database design and remaining UML documentation.
- Prepare the DFDs for supervisor review.

---

## Entry 013 - 15 December 2026

### Work Completed
- Created six sequence diagrams for the Note AI system.
- Diagram 01 - Authentication and User Management.
- Diagram 02 - Document Upload and Processing.
- Diagram 03 - AI Learning Assistance and Document Q&A.
- Diagram 04 - Assessment Creation and Assignment.
- Diagram 05 - Assessment Submission, AI Evaluation and Teacher Review.
- Diagram 06 - Results and Performance Reporting.
- Prepared PlantUML source files for all six diagrams.
- Generated SVG and PNG exports for all six diagrams.
- Reviewed the rendered diagrams for readability, participant clarity and workflow representation.
- Validated the source content using PowerShell checks.

### Design Decisions
- Used React Frontend, Node.js / Express Backend and MongoDB Atlas as the main application participants where applicable.
- Included the AI Service in workflows involving AI-powered learning and evaluation.
- Represented Student, Teacher and Admin as separate actors where their permissions and responsibilities differ.
- Kept AI-generated evaluation estimates separate from teacher-finalised marks.
- Included authentication, authorisation, validation and failure-handling flows.
- Preserved student result ownership and result-release restrictions.
- Preserved teacher access restrictions for student performance information.

### Verification
- Confirmed six PlantUML source files exist.
- Confirmed six SVG exports exist.
- Confirmed six PNG exports exist.
- Confirmed all six diagrams passed their respective PowerShell content-validation checks.
- Reviewed all six rendered PNG diagrams.

### Current Status
- All six sequence diagrams completed as initial drafts.
- All source and exported diagram files are available in docs/diagrams/sequence/.
- Sequence diagrams remain subject to supervisor review and approval.
- No formal supervisor approval has been recorded.

### Next Activities
- Review the sequence diagrams with the project supervisor.
- Incorporate any supervisor feedback.
- Continue system architecture and database design documentation.
- Commit and push the sequence diagram documentation and project-management updates.

---

## Entry 014 - 15 December 2026

### Work Completed
- Prepared the initial Note AI System Architecture Design document.
- Created the architecture document at docs/architecture/NOTE_AI_SYSTEM_ARCHITECTURE.md.
- Defined the proposed presentation, application, AI processing and data layers.
- Documented component responsibilities and communication workflows.
- Defined proposed security, authentication, authorisation and data-ownership boundaries.
- Documented major system workflows, deployment considerations and reliability requirements.
- Recorded nine provisional architectural decisions and ten open technical questions.
- Created the high-level system architecture diagram using PlantUML.
- Generated SVG and PNG exports of the architecture diagram.
- Updated the Mermaid architecture diagram in the system architecture document to match the rendered architecture diagram.
- Reviewed the rendered Version 3 architecture diagram.

### Design Decisions
- Kept Node.js/Express as the central application backend.
- Established backend-controlled access to MongoDB Atlas and original uploaded files.
- Defined the Python AI service as a separate processing component receiving authorised content through the backend.
- Preserved teacher review and finalisation of AI-assisted assessment marks.
- Retained file-storage provider, embedding model, retrieval method, vector storage and deployment topology as open decisions.

### Verification
- Verified all 12 main sections of the architecture document.
- Verified nine provisional architectural decisions and ten open technical questions.
- Validated the architecture's backend access-control and data-storage responsibilities.
- Confirmed consistency between the PlantUML and Mermaid architecture diagrams.
- Reviewed the rendered Version 3 architecture diagram.
- Ran Git whitespace validation without reported errors.

### Current Status
- System Architecture Design completed as an initial draft.
- High-level architecture diagram completed as an initial draft.
- Architecture document and diagram remain pending supervisor review and approval.
- No formal supervisor approval has been recorded.

### Next Activities
- Review the architecture document and diagram with the project supervisor.
- Incorporate supervisor feedback and resolve relevant open technical decisions.
- Continue database design, API design and remaining technical documentation.
- Commit and push the reviewed Phase 1 documentation when ready.

## Entry 015 - 16 December 2026

### Work Completed
- Prepared the initial Note AI Database Design document at docs/database-design/NOTE_AI_DATABASE_DESIGN.md.
- Defined a proposed MongoDB database design consisting of ten collections.
- Documented collection fields, relationships, indexes, validation rules and security considerations.
- Mapped the proposed database collections to the six major processes represented in the Level 0 and Level 1 DFDs.
- Documented the main data workflows and Mongoose implementation guidance.
- Recorded assumptions, limitations and open design decisions.
- Reviewed the document for consistency across its collection specifications, business rules, workflows and design decisions.

### Proposed Collections
- users
- documents
- processedContents
- documentChunks
- generatedMaterials
- assessments
- assessmentAssignments
- submissions
- evaluations
- evaluationReviews

### Design Decisions
- Enforced a single submission attempt per assessment assignment.
- Kept AI-estimated marks separate from teacher-finalised marks.
- Maintained a separate evaluation review-history collection.
- Retained manual teacher-controlled result release.
- Defined overdue assignment status as dynamically calculated rather than stored.
- Kept uploaded files and sensitive document access under backend control.
- Retained unresolved technical choices as documented open design decisions.

### Verification
- Verified that all 14 main document sections are present.
- Verified all ten collection subsections.
- Checked that the duplicate evaluationStatus schema field is absent.
- Verified the overdue assignment and teacher-finalisation rules.
- Confirmed that outdated wording from reviewed design decisions was removed.
- Passed all eight final PowerShell validation checks.

### Current Status
- Initial Database Design document completed as a proposal.
- Document is pending supervisor review and approval.
- Database schemas and collections have not yet been implemented.
- Entity Relationship Diagram (ERD) remains pending.
- No formal supervisor approval has been recorded.

### Next Activities
- Commit and push the initial database design documentation and project-management updates.
- Create and visually review the proposed ERD.
- Review the database design and ERD with the project supervisor.
- Incorporate supervisor feedback before implementation.

## Entry 016 - 17 December 2026

### Work Completed
- Completed the initial Entity Relationship Diagram (ERD) for Note AI.
- Created the ERD using the proposed ten-collection MongoDB logical data model.
- Represented the Document and AI Learning domain and the Assessment and Evaluation domain.
- Included the users collection and its six user-reference relationships.
- Represented primary user relationships using solid connectors and additional user references using dashed connectors.
- Included primary keys, foreign-key references, embedded questions and answers, and relationship cardinalities.
- Added the cardinality legend and explanatory footer.
- Created the Graphviz DOT source and generated SVG and PNG exports under docs/diagrams/erd/.
- Reviewed the corresponding PlantUML source and checked that it represents the same ten collections and user-reference relationships.
- Used Graphviz for the final rendered exports; the PlantUML source has not been independently rendered or validated using PlantUML.
- Validated the DOT source using Graphviz.
- Reviewed the final rendered PNG for readability, relationship representation and layout consistency.

### Design Decisions
- Kept the ERD as a logical representation of the proposed MongoDB collections.
- Represented questions[] within assessments and answers[] within submissions as embedded data rather than separate collections.
- Used solid connectors for primary user relationships and dashed connectors for additional user references.
- Retained backend validation of ObjectId references.

### Current Status
- Initial ERD draft completed.
- ERD is consistent with the proposed ten-collection database design.
- ERD and database design remain pending supervisor review and approval.
- Database schemas and collections have not yet been implemented.
- No formal supervisor approval has been recorded.

### Next Activities
- Review the database design and ERD with the project supervisor.
- Incorporate supervisor feedback and resolve relevant design decisions.
- Continue the remaining Phase 1 technical design documentation.
## Entry 017 - 17 December 2026

### Work Completed
- Prepared the initial Note AI API Design document at docs/api-documentation/NOTE_AI_API_DESIGN.md.
- Defined the proposed REST API conventions and endpoint structure.
- Documented authentication and role-based authorisation requirements.
- Prepared the endpoint catalogue and detailed API contracts.
- Documented request validation, business rules, response formats and error handling.
- Described the proposed document upload, processing, learning assistance and document-grounded Q&A workflows.
- Documented assessment creation, assignment, submission, evaluation, teacher review and reporting workflows.
- Mapped the proposed API operations to the database design.
- Documented API security considerations and requirements traceability.
- Recorded open design decisions and implementation considerations.
- Reviewed the document as an initial API design proposal.

### Design Decisions
- Kept the API design aligned with the proposed Note AI system architecture and database design.
- Documented backend-controlled authentication, authorisation and access validation.
- Retained the API contracts as proposed specifications rather than implemented endpoints.
- Kept unresolved design decisions documented for supervisor review.

### Current Status
- Initial API Design document completed.
- API design is pending supervisor review and approval.
- API endpoints have not yet been implemented or tested.
- No formal supervisor approval has been recorded.

### Next Activities
- Review the API Design document with the project supervisor.
- Resolve relevant open API and technical design decisions.
- Incorporate supervisor feedback and make required corrections.
- Continue the remaining Phase 1 technical design documentation.

## Entry 018 - 17 December 2026

### Work Completed
- Prepared the initial UML Class Diagram for Note AI using the SRS v1.0 and proposed Database Design v1.0.
- Represented the proposed domain entities and embedded value objects.
- Included attributes, data types, optionality, relationships and multiplicities.
- Represented User roles through the User.role attribute rather than separate subclasses.
- Included embedded Question, Answer, Option, RubricCriterion and AvailabilityWindow structures.
- Created the Graphviz DOT source under docs/diagrams/class/.
- Generated PNG and SVG exports.
- Copied the three diagram files into the repository and regenerated the exports locally using Graphviz.
- Validated the DOT source and confirmed successful local PNG and SVG generation.
- Reviewed the rendered diagram and identified layout and title-encoding issues for possible later refinement.

### Design Decisions
- Kept the class diagram aligned with the proposed ten-collection database design.
- Preserved the distinction between persistent entities and embedded value objects.
- Did not introduce additional classes or features beyond the existing proposed design.

### Current Status
- Initial UML Class Diagram draft completed.
- DOT, PNG and SVG files are present under docs/diagrams/class/.
- Visual refinement remains optional and is not blocking the start of application development.
- Diagram remains pending supervisor review and approval.
- No application implementation was performed as part of this activity.

### Next Activities
- Begin backend development using the proposed architecture, API design and database design.
- Incorporate supervisor feedback into the design documents when received.
## Entry 019 - 20 December 2026

### Work Completed
- Implemented document-grounded question answering in the Note AI Python AI service.
- Implemented BM25-based extractive passage retrieval and question-term expansion using a configured synonym dictionary.
- Implemented document overview retrieval for broad questions about document contents.
- Implemented source references containing passage text, sentence indexes, relevance scores and character offsets.
- Implemented answerability checks to reject questions that cannot be answered using the uploaded document.
- Improved passage extraction to exclude standalone document section headings while preserving source offsets.
- Integrated the question-answering functionality with the Node.js backend and generated-material storage.
- Tested document overview questions, algorithm questions and database questions using the uploaded sample PDF.
- Tested an unrelated photosynthesis question and verified that the system correctly rejected it.
- Verified successful API responses, completed generation status and relevant source references.

### Design Decisions
- Used BM25 extractive retrieval rather than introducing an external generative language model for document-grounded answers.
- Preserved document-grounded answers and source references to support traceability.
- Returned an explicit insufficient-information response when relevant document passages could not be retrieved.
- Kept the document overview retrieval strategy separate from specific-question BM25 retrieval.

### Current Status
- Document-grounded Q&A implementation completed and functionally tested.
- Overview, specific-question retrieval and unrelated-question rejection verified.
- Frontend integration and broader application testing remain pending.
- This milestone is ready for Git commit and push.

### Next Activities
- Continue frontend development and integrate the completed learning APIs.
- Proceed with the remaining assessment and evaluation functionality.
- Perform broader integration, security and usability testing.


## Entry 020 - 22 December 2026

### Work Completed
- Integrated the React frontend with the existing Node.js backend and Python AI service for the implemented learning workflows.
- Implemented the document learning workspace with summary, keyword, concept, practice-question and document-grounded Q&A interfaces.
- Integrated practice-question generation using the existing YAKE-based extractive question generator.
- Implemented answer checking, answer revealing and source-sentence display in the practice interface.
- Added randomized selection from high-ranking YAKE candidates to allow fresh practice-question sets during regeneration.
- Connected the saved learning-material retrieval endpoint to the frontend.
- Implemented saved practice-question history, including generation dates and question counts.
- Enabled students to select and reopen previously generated practice-question sets without invoking AI generation again.
- Verified retrieval of 23 saved practice-question sets from MongoDB.
- Verified that older sets can be opened and that saved sets remain available after browser refresh and reopening the document.

### Design Decisions
- Reused the existing GeneratedMaterial MongoDB collection and authenticated document-material retrieval endpoint.
- Preserved separate generated-material records for each practice-question set.
- Kept saved-set selection independent from question generation so reviewing an older set does not create another record.
- Retained the existing extractive BM25 approach for document-grounded Q&A.

### Current Status
- Implemented learning-workspace frontend integration completed for the available learning tools.
- Practice-question generation, regeneration and saved-history retrieval functionally verified.
- Assessment creation, submission, AI-assisted evaluation and teacher review remain pending.
- Broader application integration and testing remain pending.

### Next Activities
- Continue implementation of the assessment and evaluation workflows required by the approved project scope.
- Integrate assessment submission and answer evaluation with the existing application.
- Proceed with results and performance reporting after evaluation functionality is implemented.

## Entry 021 — 22 December 2026

### Work Completed
- Implemented the assessment-management workflow in the Note AI application.
- Added teacher-facing assessment creation with title, instructions, a descriptive question, maximum marks, reference answer, optional rubric and student assignment.
- Implemented assessment publication and student-facing retrieval of assigned assessments.
- Implemented student answer submission and submission-status display.
- Implemented teacher access to submitted answers and provisional evaluation generation.
- Implemented teacher editing and saving of final marks separately from the provisional estimate.
- Implemented teacher-controlled result release.
- Verified that students can view released final marks and teacher feedback.
- Provisioned a dedicated active teacher test account (teacher@gmail.com) using a one-time local script; public registration continues to create student accounts only.
- Verified the backend health endpoint and confirmed the protected assessment route returns HTTP 401 when requested without authentication.
- Ran the frontend production build successfully.
- Completed an end-to-end manual test using one teacher account and one student account:
  - Created and published "Data Structures – Assessment 1".
  - Confirmed the assessment appeared in the assigned student's assessment list.
  - Submitted the student's answer.
  - Confirmed the teacher could review the submitted answer.
  - Generated a provisional estimate of 7/10 with 61% reference-term coverage.
  - Changed and saved the teacher-finalised mark as 9/10.
  - Released the result and confirmed the student could view 9/10 and the teacher feedback.

### Design Decisions
- Kept reference answers and marking guidance as teacher-side assessment data rather than exposing them in the student assessment view.
- Kept the provisional estimate separate from the teacher-finalised mark.
- Required teacher review and explicit result release before the student could view the final result.
- Retained student-only public registration; teacher access is provisioned through an authorised account-creation process.
- Described the current estimate accurately as a reference-term coverage heuristic. It is not semantic similarity and has not been validated as an AI grading model.

### Limitations and Outstanding Verification
- The current frontend assessment form supports one descriptive question per assessment; a multi-question builder remains to be implemented.
- Semantic similarity and a validated AI-assisted answer-evaluation method remain outstanding.
- Cross-student submission isolation and access to unassigned assessments have not yet been tested with a second student account.
- Broader security, integration and usability testing remain outstanding.
- The SRS and design documents remain drafts pending supervisor review and approval.

### Current Status
- Core assessment creation, assignment, publication, student submission, teacher review, final-mark saving and result release have passed the documented manual end-to-end test.
- Student visibility of the released final mark and feedback has been verified.
- Process 4.0 functional implementation is in place, but the remaining limitations and security checks must be addressed before declaring the full assessment requirements complete.
- The implementation milestone is ready for review and Git commit after the remaining checks and project changes are inspected.

### Next Activities
- Implement the multi-question assessment builder if required by the project scope.
- Implement and validate semantic answer evaluation rather than treating reference-term coverage as semantic grading.
- Test access isolation using a second student account, including unassigned assessments and another student's submission.
- Perform broader integration and security checks.
- Update the task tracker as each remaining requirement is completed.
- Commit and push the verified assessment implementation milestone after review.

## Entry 022 — 22 December 2026

### Work Completed
- Registered a second student test account (`student2@gmail.com`) using the normal student registration workflow.
- Verified that the second student did not see the assessment assigned to the first student in the My Assessments interface.
- Ran authenticated API access-control tests using the second student's account against the first student's existing assessment and released submission.
- Verified that direct access to the unassigned assessment returned HTTP 404.
- Verified that attempting to submit to the unassigned assessment returned HTTP 404.
- Verified that attempting to view the first student's released result returned HTTP 404.
- Verified that the second student was denied access to the teacher-only submission-list endpoint with HTTP 403.
- Verified that the second student was denied access to the teacher-only assessment-list endpoint with HTTP 403.
- Confirmed that all five tested API access-control checks returned the expected rejection status.

### Verification Evidence
- Assessment tested: `Data Structures – Assessment 1`.
- Assessment ID: `6b2a20fcdf26e53e6ee057e7`.
- Existing released submission ID: `6b2a2390482e5b0f21f561d1`.
- Student 2 account: `student2@gmail.com`.
- Direct assessment, submission attempt and result requests returned HTTP 404.
- Teacher-only submission and assessment endpoints returned HTTP 403.
- No passwords, access tokens or refresh tokens were recorded in project documentation.

### Decisions
- Retained dynamic account and assignment checks based on the authenticated user identity; new student registrations do not require source-code changes.
- Kept broader security testing separate from the five access-control checks completed in this test.
- Did not treat the successful endpoint checks as a complete security audit.

### Current Status
- Student-to-student assessment visibility isolation passed for the tested accounts.
- The five direct API access-control checks passed.
- Broader security, integration and usability testing remain outstanding.
- Assessment implementation limitations recorded in Entry 021 remain applicable, including the single-question assessment interface and provisional reference-term coverage evaluation.

### Next Activities
- Continue the remaining assessment and system integration checks.
- Review the Process 4.0 implementation and its documented limitations before committing the milestone.

## Entry 023 — 22 December 2026

### Work Completed
- Integrated the Google Gemini API into the Python AI service for assessment evaluation.
- Implemented rubric-based semantic evaluation of student answers.
- Added structured evaluation output containing provisional marks, criterion-level scores, explanations, strengths, missing concepts, factual inaccuracies and feedback.
- Integrated the Python evaluation endpoint with the Node.js assessment controller.
- Extended submission evaluation storage to retain detailed evaluation evidence.
- Updated the teacher review interface to display the complete Gemini evaluation.
- Preserved the distinction between AI-generated provisional estimates and teacher-final marks.

### Verification
- Evaluated two synthetic student answers for the Stack and Queue assessment.
- Verified that an answer using informal analogies could receive a meaningful evaluation without relying on exact technical wording.
- Verified a technically complete answer received a 10/10 provisional estimate.
- Verified rubric-level scoring and detailed feedback were displayed in the teacher interface.
- Verified the teacher could override a provisional 9/10 estimate with a final mark of 8.5/10.
- Verified the student-facing released result displayed the teacher-final 8.5/10.
- Verified the frontend production build completed successfully.

### Decisions and Limitations
- Gemini estimates remain provisional and cannot independently finalise or release results.
- Teacher review and approval remain mandatory.
- No paid API fallback was introduced.
- Temporary Gemini service unavailability and free-tier quota restrictions must be handled.
- Synthetic answers were used for evaluation testing.
- Real student information must not be sent through the unpaid Gemini tier without an appropriate privacy and data-processing arrangement.
- Broader evaluation-quality testing across multiple question types remains pending.

### Current Status
- Process 5.0 AI evaluation integration and teacher review interface implemented and functionally tested.
- Teacher-controlled finalisation and result release verified.
- Further evaluation-quality, reliability and security testing remains pending.

## Entry 024 — 25 December 2026

### Work Completed — Results and Performance Reporting

- Implemented the backend reporting service, controller and routes for Process 6.0.
- Mounted the reporting routes under `/api/v1/reports`.
- Implemented the student results endpoint, returning released results belonging to the authenticated student.
- Implemented the teacher performance overview, assessment-level report and individual student performance endpoints.
- Applied authentication and role-based authorisation to the reporting routes.
- Scoped report retrieval using the authenticated user identity rather than accepting a user identity from the frontend.
- Restricted student-facing results to released submissions and kept teacher-final marks distinct from provisional AI estimates.

### Frontend Integration

- Added role-aware reporting navigation.
- Implemented the student My Results interface with released marks, assessment details and teacher feedback.
- Implemented the teacher Performance interface with overview metrics and assessment summaries.
- Added assessment-level submission reporting and individual student performance views.
- Preserved the existing assessment components and routes.

### Verification

- Confirmed the backend health endpoint returned a healthy response.
- Confirmed all four reporting endpoints rejected unauthenticated requests with HTTP 401.
- Confirmed a student was denied access to teacher reporting with HTTP 403.
- Confirmed a teacher was denied access to the student results endpoint with HTTP 403.
- Verified authenticated student results, teacher overview, assessment report and student performance responses.
- Verified the teacher overview returned two assessments, two assigned students, three submissions and two released results in the test dataset.
- Verified the teacher overview displayed average marks of 8.75 and an average percentage of 87.5% for the returned data.
- Verified the Data Structures assessment report displayed one submission, one released result and an average of 9 marks.
- Verified the tested student performance report displayed two assigned assessments, one released result and an average of 9/10.
- Manually tested the teacher reporting interfaces and confirmed that the overview, assessment details, student performance and released feedback displayed as expected.
- Confirmed the student and teacher reporting navigation was role-aware.
- Ran the frontend production build successfully using Vite.

### Decisions and Outstanding Verification

- Student reports expose released results only; unreleased teacher evaluations are not presented as official student results.
- Teacher reporting is scoped to the authenticated teacher's permitted assessment and student records.
- AI-generated estimates remain separate from teacher-final marks.
- The attempted cross-teacher ownership test was not completed because both login attempts used the same teacher account. This test remains pending.
- Broader reporting security, integration and usability testing remains outstanding.
- The reporting implementation has passed the documented endpoint checks and manual interface tests, but this does not constitute a complete security audit.

### Current Status

- Process 6.0 backend reporting endpoints and frontend reporting interfaces are implemented.
- Authenticated role restrictions and the tested reporting workflows passed.
- The frontend production build succeeded.
- Cross-teacher ownership isolation and broader security testing remain pending.

### Next Activities

- Repeat the teacher ownership test using two distinct teacher accounts.
- Complete broader reporting and assessment security checks.
- Review the implementation and documentation changes before committing the reporting milestone.
## Entry 025 - 27 December 2026

### Work Completed - Administrator User Management

- Implemented the administrator user-management backend service, controller and routes.
- Mounted the administrator API under `/api/v1/admin`.
- Restricted administrator routes to authenticated users with the administrator role.
- Implemented paginated user listing with search by name or email and role/status filters.
- Implemented administrator operations for changing account roles and statuses.
- Added protection against changing the currently authenticated administrator's own account.
- Added protection against removing or deactivating the last active administrator.
- Added session revocation when an account's role or status is changed.
- Added a shared account-management guard for coordinating account-management transactions.
- Integrated administrator API methods into the frontend.
- Implemented the administrator User Management interface.
- Added role-aware login redirects and application home routing.
- Restricted the administrator interface to administrator accounts and the learning workspace to student and teacher accounts.
- Added administrator-only navigation.

### Verification

- Confirmed all new administrator backend files passed Node.js syntax validation.
- Confirmed the backend connected successfully to MongoDB Atlas and started on port 5000.
- Confirmed the frontend production build completed successfully using Vite, with 2,238 modules transformed.
- Signed in using the existing administrator account.
- Confirmed successful redirection to `/admin/users`.
- Confirmed the user-management interface retrieved and displayed four registered accounts.
- Manually verified administrator role filtering, search, role/status filters and the current administrator account restrictions.
- Confirmed the administrator interface was integrated with the running backend.

### Limitations and Outstanding Verification

- Account role/status mutation workflows have not yet been exercised against a test account.
- Session revocation following account changes has not yet been independently verified.
- The last-active-administrator protection and concurrent account-management transaction behaviour require dedicated tests.
- Direct API denial tests for non-administrator accounts remain necessary.
- Broader integration, security and usability testing remains outstanding.

### Current Status

- Administrator user-management backend and frontend are implemented.
- Administrator login, role-aware routing, user listing and the manually tested interface workflows are working.
- The frontend production build and backend syntax checks passed.
- Account mutation, session revocation and broader security tests remain pending.

### Next Activities

- Test administrator API access restrictions using non-administrator accounts.
- Verify account role/status changes, last-active-administrator protection and session revocation.
- Review all Phase 2 implementation changes before committing the milestone.

## Entry 026 - 27 December 2026

### Work Completed - Administrator Account Security Verification
- Conducted targeted security verification of the administrator user-management API using the existing administrator account and separate student and teacher test sessions.
- Used a disposable student account for role-change, session-revocation, suspension and reactivation tests.
- Verified that student and teacher accounts were denied access to the administrator user-list endpoint with HTTP 403.
- Verified that the administrator could retrieve the registered-user list successfully; five accounts were returned during this test.
- Verified that an administrator could not change their own role or account status; both requests returned HTTP 403.
- Changed the disposable account from student to teacher and confirmed that the operation succeeded.
- Verified that the account's previous access token and refresh token were rejected with HTTP 401 after the role change.
- Confirmed that a fresh login reflected the updated teacher role.
- Suspended the disposable account and verified that its previous access token was rejected with HTTP 401.
- Verified that login was rejected with HTTP 403 while the account was suspended.
- Reactivated the account and confirmed that a fresh login succeeded.
- Restored the disposable account to the student role.
- Performed a final administrator API lookup and confirmed that the disposable account had the student role and active status.

### Verification Results
- Student access to administrator APIs: denied as expected (HTTP 403).
- Teacher access to administrator APIs: denied as expected (HTTP 403).
- Administrator self-role and self-status changes: denied as expected (HTTP 403).
- Role-change session revocation: previous access and refresh tokens rejected (HTTP 401).
- Fresh login after role change: successful and returned the updated teacher role.
- Account suspension: previous access session rejected (HTTP 401), and login denied (HTTP 403).
- Account reactivation: fresh login succeeded.
- Test-account restoration: final administrator API response confirmed student role and active status.
- No existing administrator, teacher or student account was intentionally modified by the test; the disposable test account was restored to its original role and active status.

### Limitations and Outstanding Verification
- The last-active-administrator protection was not independently exercised, to avoid risking the existing administrator account.
- Concurrent account-management transaction behaviour was not stress-tested.
- Refresh-token revocation following an account-status change was not independently tested.
- The successful targeted checks do not constitute a complete security audit.
- Broader integration, security and usability testing remains outstanding.

### Current Status
- The targeted administrator access-control, self-change protection, role-change, session-revocation, suspension, reactivation and test-account restoration checks passed.
- The disposable security-test account was confirmed to be active with the student role.
- Last-active-administrator protection, concurrent transaction behaviour and broader security testing remain pending.

### Next Activities
- Plan a safe, isolated test for last-active-administrator protection.
- Test concurrent account-management operations in a controlled environment.
- Verify refresh-token behaviour following account-status changes.
- Continue broader integration, security and usability testing.

## Entry 027 - 29 December 2026

### Work Completed - Automated Testing Environment Setup

- Inspected the existing AI-service Python environment and production dependency declarations.
- Identified that the Google GenAI SDK was installed locally but missing from the production requirements file.
- Added the pinned Google GenAI SDK dependency to the AI-service production requirements.
- Installed and verified pytest 9.2.0 for automated Python testing.
- Installed and verified HTTPX 0.29.0 for FastAPI TestClient support.
- Created a separate development requirements file for test dependencies.
- Imported the Note AI AI-service application successfully using the project virtual environment.
- Verified FastAPI TestClient compatibility by requesting the OpenAPI schema.
- Confirmed that the OpenAPI endpoint returned HTTP 200 and exposed six registered API paths.
- Confirmed that the installed Python dependencies passed pip consistency checks.

### Verification Results

- AI-service application import: successful.
- FastAPI TestClient request: HTTP 200.
- OpenAPI schema retrieval: successful.
- Registered API paths: six.
- pytest installation: successful (9.2.0).
- HTTPX installation: successful (0.29.0).
- Google GenAI SDK: verified installed (3.12.0).
- Python dependency consistency: no broken requirements reported.

### Limitations and Outstanding Work

- Automated evaluation endpoint tests have not yet been implemented.
- Gemini responses and provider failures have not yet been tested using mocked responses.
- Backend integration tests and evaluation-quality comparisons remain pending.
- This milestone establishes the testing environment; it does not establish assessment accuracy or complete system validation.

### Current Status

- The AI-service automated testing environment is established.
- Production and development dependency declarations have been prepared.
- The existing AI evaluation implementation remains unchanged.
- Process 5.0 automated test implementation and broader Phase 3 validation remain outstanding.

### Next Activities

- Create automated tests for AI evaluation request validation and response handling.
- Test rubric scoring, criterion consistency and invalid model responses.
- Test Gemini quota exhaustion, temporary failures and error classification.
- Verify backend persistence and teacher-controlled evaluation workflows.
- Compare AI-generated estimates with independently reviewed reference marks.

## Entry 028 - 29 December 2026

### Work Completed - Automated AI-Service Assessment Tests

- Created an automated pytest suite for the Python AI-service assessment evaluation endpoint.
- Added FastAPI TestClient coverage for service-key authentication and request validation.
- Tested missing and invalid request fields, including question, answer, reference answer, rubric and maximum marks.
- Tested structured Gemini evaluation responses and default model selection.
- Tested handling of missing Gemini API configuration and empty structured responses.
- Tested estimated-mark range validation and criterion-level mark validation.
- Tested consistency between the estimated total and the sum of criterion marks.
- Tested provider-error classification for quota exhaustion, rate limiting, timeouts, service unavailability and unexpected provider failures using mocked Gemini responses.
- Confirmed that the Gemini client is not initialized when the API key is missing.
- Added a regression test for the score-rounding inconsistency discovered during testing.
- Corrected the evaluation endpoint so the returned estimated score retains its original precision and remains consistent with the criterion total.
- Restored the production source file's original encoding and verified that the production diff contains only the intended scoring change.

### Verification Results

- Automated assessment tests: 29 passed.
- Request validation and service-key checks: passed.
- Structured evaluation response checks: passed.
- Estimated-mark and criterion consistency checks: passed.
- Provider-error mapping tests with mocked responses: passed.
- Score-rounding regression test: passed.
- Git whitespace check: passed.
- No live Gemini evaluation was performed as part of this automated test suite.

### Limitations and Outstanding Work

- Real-world semantic evaluation accuracy has not yet been established.
- Gemini quota, timeout and service-failure tests use mocked provider responses; live-provider behaviour and retry behaviour remain to be verified.
- Backend integration tests for evaluation persistence and teacher review remain pending.
- Comparison of AI-generated marks with teacher-assigned marks remains pending.
- Broader assessment security, privacy, integration and usability verification remains outstanding.

### Current Status

- The automated Python AI-service assessment endpoint test suite is implemented and passing.
- The score and criterion-total consistency issue is corrected and covered by a regression test.
- The test suite verifies endpoint behaviour without making live Gemini API calls.
- Process 5.0 evaluation-quality validation and broader Phase 3 testing remain in progress.

### Next Activities

- Add backend integration tests for evaluation persistence and teacher review.
- Test live Gemini behaviour and retry handling in a controlled environment.
- Evaluate answer-scoring quality across different question types and answer styles.
- Compare AI-generated estimates with independently reviewed teacher marks.
- Continue broader integration, security, privacy and usability testing.

## Entry 029 - 29 December 2026

### Work Completed - Learning Workflow Scope Alignment

- Removed dedicated keyword and concept extraction from the active learning-feature scope.
- Removed the dedicated keyword-extraction function and API endpoint from the Python AI service.
- Removed the corresponding backend service, controller and route references.
- Removed the dedicated keyword-extraction interface references from the frontend.
- Renamed the shared Python request model from `KeywordRequest` to `TextRequest` to reflect its general text-input purpose.
- Retained YAKE-based candidate extraction within practice-question generation.
- Retained assessment keyword and concept coverage analysis and missing-concept feedback.
- Preserved the existing `keywords` and `concepts` generated-material types for compatibility with previously saved records.
- Added a scope clarification to the project task tracker.
- Prepared Process 4.0 implementation notes documenting its initial assessment-management implementation and provisional evaluation limitation.

### Verification Results

- Python syntax compilation: passed.
- Backend JavaScript syntax checks: passed.
- Frontend production build: passed.
- Frontend build completed successfully with Vite.
- Git whitespace validation: passed.
- Confirmed no remaining dedicated keyword-extraction endpoint or function references in the active Python, backend and frontend source search.
- Confirmed YAKE remains used within practice-question generation.

### Limitations and Outstanding Work

- Assessment semantic evaluation accuracy has not been established by these changes.
- The provisional reference-term coverage estimate must not be represented as semantic AI evaluation.
- Teacher review and approval of estimated assessment marks remain required.
- Existing saved keyword and concept records are retained for compatibility; their historical data has not been migrated or deleted.
- The Process 3.0 DOT and PlantUML sources have been updated to reflect the revised eight-process workflow; the regenerated PNG is technically valid but its layout has not received visual approval.
- Broader integration, security, privacy and usability testing remain outstanding.

### Current Status

- Dedicated keyword and concept extraction is no longer part of the active learning workflow.
- Practice-question generation continues to use YAKE internally.
- Assessment keyword/concept coverage and missing-concept feedback remain in scope.
- Legacy generated-material compatibility is preserved.
- Process 5.0 evaluation-quality validation and broader Phase 3 verification remain in progress.

### Next Activities

- Review and validate the complete learning workflow after removal of the dedicated extraction feature.
- Verify assessment coverage and missing-concept feedback.
- Continue Process 5.0 evaluation-quality and backend integration testing.
- Retain the updated Process 3.0 source files and address visual refinement only if required during the overall diagram review.
- Continue broader Phase 3 integration and system validation.

---

## Entry 030 - 30 December 2026

### Work Completed - Process 3.0 DFD Scope Alignment

- Inspected and updated the existing Process 3.0 Graphviz DOT and PlantUML sources together.
- Removed the dedicated keyword and concept extraction subprocess and its related data flows.
- Retained the eight-process learning workflow:
  - 3.1 Receive Learning Request.
  - 3.2 Validate Request and Permissions.
  - 3.3 Retrieve Processed Document Content.
  - 3.4 Generate Document Summary.
  - 3.5 Generate Practice Questions.
  - 3.6 Retrieve Relevant Passages.
  - 3.7 Generate Document-Grounded Answer.
  - 3.8 Store and Deliver Learning Outputs.
- Retained D1 - User Accounts and Roles, D2 - Documents and Processed Content, and D3 - Generated Learning Materials.
- Retained document summarisation, practice-question generation, document-grounded Q&A and relevant exception/status flows.
- Regenerated the Process 3.0 SVG and PNG from the updated DOT source.

### Verification Results

- Graphviz DOT validation and SVG generation: passed.
- PNG generation: passed.
- Confirmed obsolete keyword-extraction references are absent from the updated DOT and PlantUML sources.
- Git whitespace validation: passed.
- Confirmed the four Process 3.0 diagram files exist.

### Limitations and Decisions

- The regenerated PNG is technically valid but its layout has not received visual approval.
- The generated layout differs from the preferred visual reference.
- No further diagram redesign is planned as part of this scope-alignment activity.
- The updated DOT and PlantUML files are retained as the current source versions.
- Final diagram review and supervisor approval remain outstanding.

### Current Status

- Process 3.0 source files reflect the revised eight-process learning workflow.
- Dedicated keyword and concept extraction is excluded from the active learning workflow.
- YAKE-based candidate extraction remains internal to practice-question generation.
- Assessment keyword/concept coverage and missing-concept feedback remain in scope.

### Next Activities

- Continue remaining project documentation and implementation work.
- Include Process 3.0 in the overall DFD review for supervisor feedback.
- Continue Process 5.0 evaluation-quality and integration testing.
