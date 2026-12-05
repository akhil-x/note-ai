# Project Methodology

## 1. Development Methodology

The project will follow an **Iterative and Incremental Development Methodology** combined with an AI/ML development and evaluation workflow.

This approach is suitable because the system can be developed and tested module by module before integrating everything into the complete application.

The development process will be divided into the following stages:

1. **Requirement Analysis**
   - Identify user requirements, system features, functional requirements and non-functional requirements.

2. **System Design**
   - Prepare system architecture, database design, UML diagrams, user interfaces and API specifications.

3. **Module Development**
   - Develop frontend, backend, database and AI processing modules independently.

4. **AI Model and Algorithm Implementation**
   - Implement document processing, summarisation, question generation, RAG and answer evaluation.

5. **System Integration**
   - Connect the React frontend, Node.js backend, MongoDB database and Python AI service.

6. **Testing and Evaluation**
   - Perform functional testing, integration testing and AI performance evaluation.

7. **Deployment and Maintenance**
   - Deploy the completed application, document the system and address identified issues.

## 2. Proposed System Architecture

Note AI will use a modular client-server architecture consisting of four main components.

| Component | Technology | Responsibility |
|---|---|---|
| Presentation Layer | React.js, Tailwind CSS | User interface and interaction |
| Application Layer | Node.js, Express.js | Authentication, business logic and API management |
| AI Processing Layer | Python | NLP, summarisation, question generation, RAG and assessment |
| Data Layer | MongoDB Atlas | User information, documents, assessments and results |

The frontend will communicate with the backend through REST APIs. The backend will communicate with the Python AI service for AI-related processing and with MongoDB for data storage.

## 3. AI Processing Methodology

The AI processing workflow will consist of the following modules.

### 3.1 Document Processing

- Accept PDF, DOCX and TXT files.
- Extract text using PyMuPDF and python-docx.
- Clean and preprocess extracted text.
- Divide large documents into smaller sections or chunks.
- Store the processed content for subsequent AI operations.

### 3.2 Text Summarisation

- Process extracted educational content.
- Apply an appropriate summarisation model or technique.
- Generate concise summaries.
- Support section-wise or chapter-wise summaries where document structure permits.

### 3.3 Keyword and Concept Extraction

- Apply NLP preprocessing.
- Extract important terms using TF-IDF or KeyBERT.
- Identify important concepts and topics.
- Present extracted information to students.

### 3.4 Automatic Question Generation

- Use educational text as the input source.
- Apply suitable Transformer-based question-generation models.
- Generate MCQs, short-answer questions and long-answer questions.
- Generate reference answers where supported.
- Validate generated questions for relevance and clarity.

### 3.5 Retrieval-Augmented Generation (RAG)

The document-based question-answering module will follow these steps:

1. Divide processed documents into smaller text chunks.
2. Convert chunks into vector embeddings.
3. Store embeddings in a searchable vector index.
4. Convert the student's question into an embedding.
5. Retrieve relevant document chunks.
6. Provide the retrieved context to a language model.
7. Generate an answer based on the retrieved information.
8. Return the answer with relevant source references where possible.

### 3.6 Automated Descriptive-Answer Assessment

The assessment module will evaluate student answers using multiple factors.

| Evaluation Factor | Proposed Technique | Purpose |
|---|---|---|
| Semantic Similarity | Sentence-BERT and cosine similarity | Measure similarity between student and reference answers |
| Keyword Coverage | Keyword matching and coverage analysis | Identify important terms included in the response |
| Rubric Alignment | Criterion-based evaluation | Measure coverage of teacher-defined assessment criteria |

A provisional scoring model will be investigated:

\[
S = M \times (0.40C + 0.25K + 0.35R)
\]

Where:

- \(S\) = Estimated student score
- \(M\) = Maximum marks
- \(C\) = Semantic similarity score
- \(K\) = Keyword coverage score
- \(R\) = Rubric coverage score

All three component scores will be normalised between 0 and 1.

**Important:** These weights are initial experimental values, not validated assessment parameters. They will be adjusted or compared with alternative weighting methods using teacher-labelled responses.

The system will provide estimated marks and feedback. Teachers will be able to review and modify the results.

## 4. Database and Application Development

The application will use MongoDB Atlas to store structured application information.

The planned data categories include:

- User accounts and roles.
- Uploaded document metadata.
- Processed document information.
- Generated summaries and questions.
- Assessments and reference answers.
- Assessment rubrics.
- Student submissions.
- Automated evaluation results.
- Teacher feedback and mark adjustments.

The frontend will be developed using React.js and Tailwind CSS. The backend will use Node.js and Express.js, while Python will handle AI and NLP operations.

## 5. Testing and Evaluation Methodology

The completed system will be evaluated using two categories of testing.

### 5.1 Software Testing

- Unit testing of individual modules.
- Integration testing between frontend, backend and AI services.
- System testing of complete workflows.
- Authentication and authorisation testing.
- Input validation and error-handling tests.
- Basic performance and security testing.

### 5.2 AI Model Evaluation

| AI Module | Proposed Evaluation Method |
|---|---|
| Text summarisation | ROUGE scores and human review |
| Question generation | Relevance, clarity and teacher evaluation |
| Keyword extraction | Precision, recall and F1-score where reference keywords are available |
| Document Q&A | Answer correctness, source relevance and groundedness |
| Descriptive-answer assessment | MAE, RMSE and agreement with teacher-assigned scores |

Teacher-reviewed answers will be used as reference data to examine the reliability of automated assessment.

## 6. Tools and Development Environment

The following development tools and technologies are proposed:

- Visual Studio Code for development.
- Git and GitHub for version control.
- React.js and Tailwind CSS for frontend development.
- Node.js and Express.js for backend development.
- Python for AI processing.
- MongoDB Atlas for database management.
- Hugging Face Transformers and Sentence-Transformers for NLP.
- PyMuPDF and python-docx for document processing.
- Docker for containerisation.
- Google Colab for AI experimentation where necessary.

## 7. Conclusion

The proposed methodology combines iterative software development with AI and NLP implementation and evaluation.

The system will be developed as separate modules and integrated progressively. Each module will undergo testing before being incorporated into the complete application.

The AI components will be evaluated using appropriate technical metrics and teacher-reviewed educational data. Human supervision will be maintained for automated descriptive-answer assessment.