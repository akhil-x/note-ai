# Note AI -- Database Design

**Project:** Note AI\
**Project title:** AI-Powered Smart Learning and Automated Assessment
System\
**Document version:** 1.0\
**Date:** 16 December 2026\
**Status:** Proposed design -- pending supervisor review

## 1. Introduction

### 1.1 Purpose

This document defines the proposed MongoDB database design for Note AI.
It translates the Software Requirements Specification (SRS) and six
Level 1 Data Flow Diagrams (DFDs) into a logical collection design to
guide later Mongoose implementation.

### 1.2 Scope

The database supports user accounts and roles; uploaded documents and
processed content; AI-generated learning materials; teacher-created
assessments and assignments; student submissions; AI evaluation
estimates; teacher-finalised marks; review history; and controlled
result release.

### 1.3 Technology

-   Database: MongoDB Atlas (proposed).
-   ODM: Mongoose (proposed).
-   Backend: Node.js/Express.
-   AI processing: Separate Python service.
-   Identifiers: MongoDB ObjectId.
-   Dates: BSON Date values stored in UTC.

### 1.4 Status

This is a proposed design, not evidence of implementation, testing or
supervisor approval.

## 2. Design inputs and DFD mapping

  -------------------------------------------------------------------------
  DFD store               Responsibility          Collections
  ----------------------- ----------------------- -------------------------
  D1 -- User Accounts &   Accounts, profiles and  `users`
  Roles                   roles

  D2 -- Documents &       Document metadata,      `documents`,
  Processed Content       extracted text and      `processedContents`,
                          chunks                  `documentChunks`

  D3 -- Generated         Summaries, concepts,    `generatedMaterials`
  Learning Materials      practice questions and
                          Q&A

  D4 -- Assessments,      Assessments, questions, `assessments`,
  Questions & Rubrics     criteria and            `assessmentAssignments`
                          assignments

  D5 -- Submissions &     Answers, evaluations,   `submissions`,
  Evaluations             final marks and review  `evaluations`,
                          history                 `evaluationReviews`
  -------------------------------------------------------------------------

The DFD stores are logical groupings and do not map one-to-one to
MongoDB collections.

### 2.1 SRS entity mapping

  SRS logical entity                   Database representation
  ------------------------------------ ------------------------------------------------
  User                                 `users`
  Document                             `documents`
  ProcessedContent                     `processedContents`, `documentChunks`
  GeneratedMaterial                    `generatedMaterials`
  Assessment                           `assessments`
  Question                             Embedded question subdocument in `assessments`
  Submission                           `submissions`, with embedded answers
  Evaluation                           `evaluations`
  Supporting assignment relationship   `assessmentAssignments`
  Teacher review audit history         `evaluationReviews`

`assessmentAssignments` supports assignment-level tracking;
`evaluationReviews` preserves review history; `documentChunks` supports
retrieval of processed content.

## 3. Design principles

1.  Store explicit ownership and participant references and enforce
    resource-level authorisation in the backend.
2.  Embed bounded aggregate data: questions within assessments and
    answers within submissions.
3.  Reference independently queried or independently growing data:
    assignments, chunks, evaluations and review events.
4.  Keep AI estimates separate from teacher-finalised marks.
5.  Preserve teacher review history as append-only events.
6.  Enforce one submission per assessment assignment.
7.  Release results only through an authorised teacher action.
8.  Avoid unbounded arrays and MongoDB documents approaching the 16 MiB
    BSON document limit.
9.  Store password hashes, never plaintext passwords.
10. Keep database access in the Node.js backend; the Python AI service
    must not connect directly to MongoDB or original file storage.

## 4. Collection specifications

All collections use `_id: ObjectId` as the primary identifier. Enable
Mongoose timestamps on collections with creation/update tracking.

### 4.1 `users`

**Purpose:** Student, teacher and administrator accounts.

  ------------------------------------------------------------------------
  Field            Type                          Required Constraints /
                                                          description
  ---------------- ---------------- --------------------- ----------------
  `_id`            ObjectId                           Yes Primary
                                                          identifier

  `name`           String                             Yes Trimmed,
                                                          non-empty

  `email`          String                             Yes Trimmed,
                                                          lowercase,
                                                          unique

  `passwordHash`   String                             Yes Secure password
                                                          hash

  `role`           String                             Yes `student`,
                                                          `teacher`,
                                                          `admin`

  `status`         String                             Yes `active`,
                                                          `inactive`,
                                                          `suspended`;
                                                          default `active`

  `lastLoginAt`    Date                                No Last successful
                                                          login

  `createdAt`      Date                              Auto Creation
                                                          timestamp

  `updatedAt`      Date                              Auto Update timestamp
  ------------------------------------------------------------------------

**Indexes:** Unique `email`; optional `role` and `status` indexes
according to query needs.

**Security:** Never return password hashes from APIs. Restrict role
changes and account suspension to authorised operations. Admin role does
not imply unrestricted access to private student content.

### 4.2 `documents`

**Purpose:** Uploaded document metadata, ownership, private storage
reference and lifecycle status.

  ------------------------------------------------------------------------------
  Field                Type                          Required Constraints /
                                                              description
  -------------------- ---------------- --------------------- ------------------
  `_id`                ObjectId                           Yes Primary identifier

  `ownerId`            ObjectId                           Yes Reference to
                                                              `users`

  `fileName`           String                             Yes Original/display
                                                              filename

  `fileType`           String                             Yes `pdf`, `docx`,
                                                              `txt`

  `fileSize`           Number                             Yes Positive bytes;
                                                              enforce configured
                                                              limit

  `storageReference`   String                             Yes Private storage
                                                              key, not public
                                                              URL

  `processingStatus`   String                             Yes `pending`,
                                                              `processing`,
                                                              `completed`,
                                                              `failed`

  `processingError`    String                              No Sanitised
                                                              error/status
                                                              detail

  `isDeleted`          Boolean                            Yes Default `false`

  `deletedAt`          Date                                No Soft-deletion
                                                              timestamp

  `deletedBy`          ObjectId                            No Reference to
                                                              `users`

  `uploadedAt`         Date                              Auto Upload timestamp

  `createdAt`          Date                              Auto Creation timestamp

  `updatedAt`          Date                              Auto Update timestamp
  ------------------------------------------------------------------------------

**Indexes:** `{ ownerId: 1, isDeleted: 1 }`; `processingStatus` if
needed.

**Rules:** Validate detected file type, extension and size on the
server. Soft deletion sets `isDeleted`, `deletedAt` and, where
applicable, `deletedBy`. Normal queries exclude deleted documents. File
access is mediated by backend authorisation.

### 4.3 `processedContents`

**Purpose:** Document-level extraction and processing metadata. Large
extracted text may be stored in private file storage and referenced
here.

  ---------------------------------------------------------------------------------------
  Field                    Type                          Required Constraints /
                                                                  description
  ------------------------ ---------------- --------------------- -----------------------
  `_id`                    ObjectId                           Yes Primary identifier

  `documentId`             ObjectId                           Yes Reference to
                                                                  `documents`

  `extractedText`          String                              No Text only when safely
                                                                  within document-size
                                                                  limits

  `textStorageReference`   String                              No Private reference for
                                                                  large extracted text

  `processingMethod`       String                             Yes Extraction/processing
                                                                  method

  `processingStatus`       String                             Yes `pending`, `completed`,
                                                                  `failed`

  `pageCount`              Number                              No Non-negative page count

  `processedAt`            Date                                No Completion time

  `createdAt`              Date                              Auto Creation timestamp

  `updatedAt`              Date                              Auto Update timestamp
  ---------------------------------------------------------------------------------------

**Indexes:** Unique `documentId` for one current processing record per
document; optional `processingStatus`.

**Versioning note:** If historical processing versions are required,
replace the unique `documentId` index with a version-aware compound key,
such as `{ documentId: 1, version: 1 }`.

### 4.4 `documentChunks`

**Purpose:** Individual text chunks for passage retrieval and
document-grounded Q&A.

  -----------------------------------------------------------------------------------
  Field                  Type                          Required Constraints /
                                                                description
  ---------------------- ---------------- --------------------- ---------------------
  `_id`                  ObjectId                           Yes Primary identifier

  `documentId`           ObjectId                           Yes Reference to
                                                                `documents`

  `processedContentId`   ObjectId                           Yes Reference to
                                                                `processedContents`

  `chunkIndex`           Number                             Yes Non-negative sequence
                                                                number

  `text`                 String                             Yes Non-empty chunk text

  `pageNumber`           Number                              No Source page

  `startOffset`          Number                              No Non-negative start
                                                                offset

  `endOffset`            Number                              No End offset

  `embeddingReference`   String                              No Optional reference in
                                                                a separately selected
                                                                vector store

  `createdAt`            Date                              Auto Creation timestamp
  -----------------------------------------------------------------------------------

**Indexes:** Unique `{ processedContentId: 1, chunkIndex: 1 }`;
`{ documentId: 1 }`.

**Rules:** Enforce unique chunk order within a processed version. Verify
document ownership before retrieving chunks. The backend must also verify
that `processedContentId` belongs to the same `documentId` recorded on the
chunk. Reject mismatched references. Embedding provider and dimensions
remain undecided.

### 4.5 `generatedMaterials`

**Purpose:** AI-generated learning outputs requested by a user for a
document.

  ------------------------------------------------------------------------------------
  Field                Type                          Required Constraints /
                                                              description
  -------------------- ---------------- --------------------- ------------------------
  `_id`                ObjectId                           Yes Primary identifier

  `documentId`         ObjectId                           Yes Reference to `documents`

  `userId`             ObjectId                           Yes Requesting user

  `materialType`       String                             Yes `summary`, `keywords`,
                                                              `concepts`,
                                                              `practice_questions`,
                                                              `qa_answer`

  `content`            Mixed                              Yes Type-specific validated
                                                              structure

  `sourceReferences`   Array                               No Source document/chunk
                                                              references

  `generationStatus`   String                             Yes `pending`, `completed`,
                                                              `failed`

  `modelMetadata`      Object                              No Provider/model/version
                                                              and relevant metadata

  `createdAt`          Date                              Auto Creation timestamp

  `updatedAt`          Date                              Auto Update timestamp
  ------------------------------------------------------------------------------------

**Indexes:** `{ userId: 1, documentId: 1, createdAt: -1 }`; optional
`{ documentId: 1, materialType: 1 }`.

**Rules:** Validate `content` according to `materialType`. Q&A should
retain source references when available. Before creating generated
materials, the backend must verify that `userId` matches the authenticated
requester, that the requester has permission to access `documentId`, and
that every referenced source chunk belongs to that document. Verify
document permissions before generation and retrieval.

### 4.6 `assessments`

**Purpose:** Teacher-created assessments. Questions are embedded because
they are normally created and retrieved with their assessment.

  Field            Type         Required Constraints / description
  ---------------- ---------- ---------- --------------------------------------
  `_id`            ObjectId          Yes Primary identifier
  `teacherId`      ObjectId          Yes Creator reference to `users`
  `title`          String            Yes Non-empty
  `description`    String             No Optional description
  `instructions`   String             No Student instructions
  `questions`      Array             Yes Embedded question records
  `totalMarks`     Number            Yes Sum of question maximum marks
  `availability`   Object            Yes Start/end availability configuration
  `status`         String            Yes `draft`, `published`, `closed`
  `createdAt`      Date             Auto Creation timestamp
  `updatedAt`      Date             Auto Update timestamp

**Embedded question fields**

  ----------------------------------------------------------------------------
  Field               Type                          Required Description
  ------------------- ---------------- --------------------- -----------------
  `_id`               ObjectId                           Yes Question
                                                             identifier

  `questionText`      String                             Yes Question content

  `questionType`      String                             Yes `mcq`,
                                                             `short_answer`,
                                                             `long_answer`

  `options`           Array                      Conditional MCQ options

  `correctAnswer`     Mixed                      Conditional Correct answer;
                                                             teacher-only

  `referenceAnswer`   String                     Conditional Expected answer;
                                                             teacher-only

  `maximumMarks`      Number                             Yes Must be valid and
                                                             greater than zero
                                                             for marked
                                                             questions

  `rubric`            Array                               No Teacher-only
                                                             marking criteria

  `order`             Number                             Yes Non-negative
                                                             display order
  ----------------------------------------------------------------------------

**Availability object**

| Field | Type | Description |
|---|---|---|
| `availableFrom` | Date | Start of the assessment availability window |
| `availableUntil` | Date | End of the assessment availability window, if applicable |

**Question subdocument details**

- `options`: array of objects containing an option identifier (String), option text (String) and display order (Number). Used for MCQ questions.
- `rubric`: array of objects containing a criterion (String), description (String) and marks/weight (Number). The exact rubric scoring model must be standardised before implementation.
- `correctAnswer`: type-specific answer value; keep teacher-only. For MCQs, store the correct option identifier rather than relying on display text.
- `referenceAnswer`: teacher-only expected answer for descriptive questions.

**Indexes:** `{ teacherId: 1, status: 1 }`.

**Rules:** Validate type-specific fields and ensure `totalMarks` equals the sum of question maximum marks. Validate `availableUntil` is later than `availableFrom` when both are present. The backend must check the assessment availability window when a student starts and submits an assessment. For MCQ questions, validate that `correctAnswer` identifies an option that actually exists in the question's `options` array. Student API responses must omit answer keys, reference answers and private rubrics.

**Question version protection:** Once an assessment has assignments or submissions, its published question content and marking criteria must remain immutable for those assignments. Any necessary changes must create a new assessment version or preserve a question-and-marking-criteria snapshot for existing assignments. Submitted answers must always be evaluated against the question version applicable to that assignment.

### 4.7 `assessmentAssignments`

**Purpose:** One record for each student assigned to an assessment.

  Field            Type         Required Constraints / description
  ---------------- ---------- ---------- ------------------------------------
  `_id`            ObjectId          Yes Primary identifier
  `assessmentId`   ObjectId          Yes Reference to `assessments`
  `studentId`      ObjectId          Yes Student reference to `users`
  `assignedBy`     ObjectId          Yes Assigning teacher reference
  `assignedAt`     Date             Auto Assignment timestamp
  `dueDate`        Date               No Optional deadline
  `status`         String            Yes `assigned`, `submitted`

**Indexes:** Unique `{ assessmentId: 1, studentId: 1 }`;
`{ studentId: 1, status: 1 }`.

**Rules:** Verify teacher permission and student role. Calculate `overdue`
dynamically when querying assignments rather than relying on a scheduled
status update. An assignment is `overdue` when it has not been submitted
and its `dueDate` has passed. It remains `assigned` when it has not been
submitted and its deadline has not passed. A submitted assignment has
status `submitted`. The overdue state is derived and does not need to be
stored.

### 4.8 `submissions`

**Purpose:** One student's single submission for an assignment. Answers
are embedded because they belong to the submission and are read
together.

  -------------------------------------------------------------------------------------
  Field                Type                          Required Constraints / description
  -------------------- ---------------- --------------------- -------------------------
  `_id`                ObjectId                           Yes Primary identifier

  `assessmentId`       ObjectId                           Yes Reference to
                                                              `assessments`

  `studentId`          ObjectId                           Yes Submitting user

  `assignmentId`       ObjectId                           Yes Reference to
                                                              `assessmentAssignments`

  `answers`            Array                              Yes Embedded answer records

  `status`             String                             Yes `submitted`, `evaluated`,
                                                              `reviewed`


  `resultStatus`       String                             Yes `not_released`,
                                                              `released`; default
                                                              `not_released`

  `submittedAt`        Date                               Yes Submission timestamp

  `releasedAt`         Date                                No Result release timestamp

  `releasedBy`         ObjectId                            No Releasing teacher
                                                              reference

  `createdAt`          Date                              Auto Creation timestamp

  `updatedAt`          Date                              Auto Update timestamp
  -------------------------------------------------------------------------------------

**Embedded answer fields**

  Field              Type            Required Description
  ------------------ ---------- ------------- ------------------------------
  `questionId`       ObjectId             Yes Embedded question identifier
  `answerText`       String       Conditional Written answer
  `selectedOption`   String       Conditional Selected MCQ option
  `answeredAt`       Date                  No Answer timestamp

**Indexes:** Unique `assignmentId`; `{ studentId: 1, submittedAt: -1 }`.

**Rules:** Assignment, assessment and student references must agree.
The backend must verify that the assignment belongs to the authenticated
student before accepting a submission. Each answer must reference a
question in the assessment. Reject a second submission using both
application validation and the unique `assignmentId` index.

Keep `status` as the submission lifecycle field with values `submitted`,
`evaluated` and `reviewed`. Do not maintain a separate `evaluationStatus`
field because it duplicates this lifecycle.

**Result release:** Release results only when all required question
evaluations are finalised and an authorised teacher has approved release.
Update `resultStatus`, `releasedAt` and `releasedBy` together. Student
result queries must verify ownership and require
`resultStatus = released`.

### 4.9 `evaluations`

**Purpose:** One current evaluation per question per submission. AI
estimates remain distinct from teacher-finalised marks.

  Field                Type         Required Constraints / description
  -------------------- ---------- ---------- ------------------------------------
  `_id`                ObjectId          Yes Primary identifier
  `submissionId`       ObjectId          Yes Reference to `submissions`
  `questionId`         ObjectId          Yes Embedded question identifier
  `aiEstimatedMarks`   Number             No AI-estimated marks
  `aiFeedback`         String             No AI feedback
  `evaluationMethod`   String             No Evaluation method identifier
  `modelMetadata`      Object             No Model/provider/version metadata
  `finalMarks`         Number             No Teacher-finalised marks
  `teacherFeedback`    String             No Teacher feedback
  `reviewStatus`       String            Yes `pending`, `reviewed`, `finalised`
  `reviewedBy`         ObjectId           No Reviewing teacher
  `reviewedAt`         Date               No Latest review timestamp
  `createdAt`          Date             Auto Creation timestamp
  `updatedAt`          Date             Auto Update timestamp

**Indexes:** Unique `{ submissionId: 1, questionId: 1 }`; optional
`reviewStatus`.

**Rules:** Verify that the question belongs to the assessment for the
submission. Validate AI and final marks against maximum marks. AI output
must never overwrite `finalMarks`. Only authorised teachers can
set/finalise marks. Each review action must append an
`evaluationReviews` record.

### 4.10 `evaluationReviews`

**Purpose:** Append-only history of teacher review actions.

  ------------------------------------------------------------------------------
  Field             Type                          Required Constraints /
                                                           description
  ----------------- ---------------- --------------------- ---------------------
  `_id`             ObjectId                           Yes Primary identifier

  `evaluationId`    ObjectId                           Yes Reference to
                                                           `evaluations`

  `reviewedBy`      ObjectId                           Yes Reviewing teacher

  `previousMarks`   Number                              No Previous final marks

  `revisedMarks`    Number                              No New final marks

  `feedback`        String                              No Review explanation

  `reviewAction`    String                             Yes `initial_review`,
                                                           `mark_changed`,
                                                           `feedback_updated`,
                                                           `finalised`

  `reviewedAt`      Date                              Auto Review action
                                                           timestamp
  ------------------------------------------------------------------------------

**Indexes:** `{ evaluationId: 1, reviewedAt: -1 }`;
`{ reviewedBy: 1, reviewedAt: -1 }`.

**Rules:** Verify that `reviewedBy` is an authorised teacher for the
assessment associated with the evaluation. Normal application
operations must not update or delete prior review records. Write review
events atomically together with their corresponding evaluation updates
using a transaction where supported.

## 5. Relationship summary

  ---------------------------------------------------------------------------------------------------------------
  Parent/source             Child/target              Relationship         Implementation
  ------------------------- ------------------------- -------------------- --------------------------------------
  `users`                   `documents`               One-to-many          `documents.ownerId`

  `documents`               `processedContents`       One-to-one in        Unique `processedContents.documentId`
                                                      initial design

  `processedContents`       `documentChunks`          One-to-many          `documentChunks.processedContentId`

  `documents`               `documentChunks`          One-to-many          `documentChunks.documentId`

  `documents`               `generatedMaterials`      One-to-many          `generatedMaterials.documentId`

  `users`                   `generatedMaterials`      One-to-many          `generatedMaterials.userId`

  `users`                   `assessments`             One-to-many          `assessments.teacherId`

  `assessments`             Questions                 One-to-many          Embedded subdocuments

  `assessments`             `assessmentAssignments`   One-to-many          `assessmentAssignments.assessmentId`

  `users` (student)         `assessmentAssignments`   One-to-many          `assessmentAssignments.studentId`

  `assessmentAssignments`   `submissions`             One-to-zero-or-one   Unique `submissions.assignmentId`

  `submissions`             Answers                   One-to-many          Embedded subdocuments

  `submissions`             `evaluations`             One-to-many          `evaluations.submissionId`

  `evaluations`             `evaluationReviews`       One-to-many          `evaluationReviews.evaluationId`
  ---------------------------------------------------------------------------------------------------------------

ObjectId references are not automatic foreign-key constraints. The
application must validate existence, ownership and consistency. Use
transactions for multi-document updates where supported.

## 6. Index plan

  -------------------------------------------------------------------------------------------------
  Collection                Index                                           Purpose
  ------------------------- ----------------------------------------------- -----------------------
  `users`                   Unique `{ email: 1 }`                           Login lookup

  `documents`               `{ ownerId: 1, isDeleted: 1 }`                  Owner-scoped listing

  `documents`               `{ processingStatus: 1 }`                       Processing status

  `processedContents`       Unique `{ documentId: 1 }`                      Current processing
                                                                            record

  `documentChunks`          Unique                                          Unique ordered chunks
                            `{ processedContentId: 1, chunkIndex: 1 }`

  `documentChunks`          `{ documentId: 1 }`                             Document retrieval

  `generatedMaterials`      `{ userId: 1, documentId: 1, createdAt: -1 }`   User/document history

  `assessments`             `{ teacherId: 1, status: 1 }`                   Teacher listing

  `assessmentAssignments`   Unique `{ assessmentId: 1, studentId: 1 }`      Prevent duplicate
                                                                            assignment

  `assessmentAssignments`   `{ studentId: 1, status: 1 }`                   Student assignment
                                                                            listing

  `submissions`             Unique `{ assignmentId: 1 }`                    Single attempt

  `submissions`             `{ studentId: 1, submittedAt: -1 }`             Student history

  `evaluations`             Unique `{ submissionId: 1, questionId: 1 }`     One evaluation per
                                                                            question

  `evaluationReviews`       `{ evaluationId: 1, reviewedAt: -1 }`           Review history

  `evaluationReviews`       `{ reviewedBy: 1, reviewedAt: -1 }`             Teacher review activity
  -------------------------------------------------------------------------------------------------

These are proposed indexes. Confirm them against actual query patterns
and explain plans. Additional indexes increase storage use and write
overhead.

## 7. Business rules and validation

### 7.1 Users and roles

-   Normalise email before uniqueness checks.
-   Accept only defined roles and statuses.
-   Authenticate and authorise every protected operation.
-   Check account status during authentication and relevant protected
    operations.

### 7.2 Documents

-   Validate file extension, detected MIME type and configured size
    limit server-side.
-   Check ownership before viewing, processing, generating materials,
    downloading or deleting.
-   Exclude soft-deleted documents from normal queries.
-   Keep storage private.

### 7.3 Learning materials

-   Generate only from documents the requester may access.
-   Retain requesting user and source document associations.
-   Validate source references and material-type-specific content.

### 7.4 Assessments

- Restrict creation, editing, assignment, publication and closure to
  authorised teachers.
- Validate question type, text, order and marking configuration.
- Ensure total marks equal the sum of question maximum marks.
- Prevent or version edits to questions and criteria after
  assignments/submissions exist.
- Do not expose teacher-only answers or rubrics to students.
- Students may access an assessment only within its configured
  availability window.
- Validate the availability window when a student starts and submits
  an assessment.
- Verify that the student has an assignment for the assessment before
  allowing access or submission.
### 7.5 Submissions

- Only the assigned student may submit.
- Verify that the authenticated student owns the assignment before
  accepting a submission.
- Permit one submission per assignment.
- Verify that the assignment, assessment and student references agree.
- Verify each answer references a question in the assigned assessment.
- Coordinate submission creation and assignment status updates
  atomically where supported.
### 7.6 Evaluations and release

- AI marks are estimates, not final marks.
- Validate AI and final marks against question maximum marks.
- Only authorised teachers may review and finalise marks.
- Verify that the reviewing teacher is authorised for the relevant
  assessment.
- Append every review action to `evaluationReviews`.
- Require all necessary question evaluations to be finalised before
  releasing results.
- Only an authorised teacher may manually release results.
- Record `releasedBy` and `releasedAt` together with the
  `resultStatus = released` update.
- Keep results unavailable until an authorised teacher releases them.
- Enforce result visibility in the backend, not merely the frontend.
## 8. Security, privacy and retention

1.  Store password hashes only.
2.  Enforce role-based and resource-level authorisation in the backend.
3.  Scope document, submission and result queries to the authenticated
    user and permitted teaching relationships.
4.  Keep uploaded files and extracted content in private storage.
5.  Do not expose password hashes, internal storage references, answer
    keys, private rubrics or unreleased marks.
6.  Keep credentials and API keys outside source control.
7.  Use HTTPS in production and secure database connection settings.
8.  Validate uploads and user input server-side.
9.  Avoid logging passwords, tokens, full document content or
    unnecessary personal data.
10. Define backup, retention, recovery and deletion policies before
    production.
11. Restrict administrative account-management operations.
12. Give the AI service only the data necessary for an authorised task;
    it must not directly access MongoDB or original file storage.

## 9. Main data workflows

### 9.1 Document upload and processing

1.  Authenticate user and verify permission.
2.  Validate file type and size.
3.  Store the file privately and create `documents`.
4.  Extract text and create/update `processedContents`.
5.  Split text into ordered `documentChunks`.
6.  Update processing status and return status to the owner.

### 9.2 Learning assistance and Q&A

1.  Authenticate requester and verify document access.
2.  Retrieve authorised processed content/chunks.
3.  Perform generation/retrieval through the AI service.
4.  Validate AI output and source references.
5.  Store output in `generatedMaterials`.
6.  Return the output to the requester.

### 9.3 Assessment creation and assignment

1.  Authenticate teacher and verify permission.
2.  Create assessment and embedded questions.
3.  Validate question fields and total marks.
4.  Publish assessment.
5.  Create one assignment record per student.
6.  Enforce unique assessment/student assignment.

### 9.4 Submission

1.  Authenticate student.
2.  Verify assignment ownership and assessment availability.
3.  Validate answers against assessment questions.
4.  Create one submission.
5.  Enforce unique `assignmentId`.
6.  Update assignment status to `submitted`.

### 9.5 Evaluation and teacher review

1.  Retrieve submitted answers and authorised criteria.
2.  Generate AI estimates and feedback.
3.  Validate AI output and mark ranges.
4.  Store one evaluation per question.
5.  Allow authorised teacher review.
6.  Update current evaluation and append review-history event.
7.  Mark the submission as reviewed only when all required question
    evaluations have been finalised by an authorised teacher.

### 9.6 Result release and reporting

1.  Teacher verifies final evaluations.
2.  Teacher explicitly releases the result.
3.  Record `resultStatus`, `releasedAt` and `releasedBy`.
4.  Return results only to the authenticated student who owns the
    submission and only after release.
5.  Restrict teacher reports to permitted assessments and students.

## 10. Mongoose implementation guidance

-   Define one Mongoose model per collection.
-   Use `Schema.Types.ObjectId` with explicit `ref` values.
-   Define embedded schemas for assessment questions and submission
    answers.
-   Use enums, required fields, trimming, lowercasing and numeric
    bounds.
-   Enable timestamps where required.
-   Define and verify indexes during deployment.
-   Do not rely on Mongoose validation alone for security or
    cross-document consistency.
-   Perform ownership and role checks in service/controller logic.
-   Use transactions for multi-document operations where supported.
-   Use explicit response DTOs/projections to prevent sensitive-field
    leakage.
-   Validate AI service output before persistence.

## 11. DFD traceability

  -----------------------------------------------------------------------
  DFD process                         Collections
  ----------------------------------- -----------------------------------
  Process 1.0 -- Authentication and   `users`
  User Management

  Process 2.0 -- Document Management  `users`, `documents`,
  and Text Extraction                 `processedContents`,
                                      `documentChunks`

  Process 3.0 -- AI Learning          `users`, `documents`,
  Assistance and Document Q&A         `processedContents`,
                                      `documentChunks`,
                                      `generatedMaterials`

  Process 4.0 -- Assessment           `users`, `assessments`,
  Management and Submission           `assessmentAssignments`,
                                      `submissions`

  Process 5.0 -- AI Evaluation and    `users`, `assessments`,
  Teacher Review                      `submissions`, `evaluations`,
                                      `evaluationReviews`

  Process 6.0 -- Results and          `users`, `assessments`,
  Performance Reporting               `submissions`, `evaluations`
  -----------------------------------------------------------------------

## 12. Assumptions and limitations

-   MongoDB Atlas and Mongoose are proposed technologies.
-   Initial document formats are PDF, DOCX and TXT.
-   Roles are student, teacher and admin.
-   Questions are embedded in assessments; answers are embedded in
    submissions.
-   Each assignment permits one submission.
-   Each submission has one current evaluation per question.
-   Teacher review actions are retained separately.
-   Teachers manually release results.
-   Vector database/provider and embedding model are not selected.
-   This document does not define final API contracts, production
    infrastructure or implementation code.
-   The design remains subject to supervisor review and implementation
    testing.

## 13. Open design decisions

  -----------------------------------------------------------------------------
  ID                Decision                Current position  Follow-up
  ----------------- ----------------------- ----------------- -----------------
  DB-OD-01          Vector storage provider Not selected      Evaluate
                                                              retrieval and
                                                              infrastructure
                                                              needs

  DB-OD-02          Embedding               Not selected      Decide with
                    model/dimensions                          vector technology

  DB-OD-03          Historical document     One current       Decide whether
                    processing versions     record proposed   reprocessing
                                                              history is needed

  DB-OD-04          Assessment edits after  Must be           Define edit-lock
                    assignment/submission   restricted or     or snapshot
                                            versioned         strategy

  DB-OD-05          Reopening finalised     Not defined       Decide permission
                    evaluation                                and audit
                                                              behaviour

  DB-OD-06          File storage provider   Not selected      Select private
                                                              storage and
                                                              access mechanism

  DB-OD-07          Retention and deletion  Not defined       Define
                    periods                                   institutional
                                                              retention
                                                              requirements

  DB-OD-08          Overdue assignment      Decided           Calculate dynamically
                    handling                query-time        at query time; do not
                                                              store overdue status
  -----------------------------------------------------------------------------

## 14. Conclusion

This document proposes a ten-collection MongoDB design for Note AI. It
maps the SRS entities and DFD data stores to collections, embeds bounded
assessment questions and submission answers, and references
independently queried records.

The design supports ownership and role-based access, single-attempt
submissions, separate AI and teacher marks, teacher review history and
teacher-controlled result release.

**Document status: Proposed design -- pending supervisor review.**
