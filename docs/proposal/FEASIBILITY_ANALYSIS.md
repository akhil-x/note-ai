# Feasibility Analysis

## 1. Technical Feasibility

The proposed system is technically feasible using existing web development technologies, AI models and Natural Language Processing libraries.

| Component | Proposed Technology | Purpose |
|---|---|---|
| Frontend | React.js, Tailwind CSS | Responsive user interface |
| Backend | Node.js, Express.js | API development and application logic |
| Database | MongoDB Atlas | Store users, documents, assessments and results |
| AI service | Python | AI and NLP processing |
| Semantic analysis | Sentence-Transformers (SBERT) | Compare student answers semantically |
| Text processing | PyMuPDF, python-docx | Extract text from educational documents |
| Keyword extraction | TF-IDF, KeyBERT | Identify important concepts and keywords |
| Question generation | Transformer-based models | Generate educational questions |
| Document Q&A | Retrieval-Augmented Generation (RAG) | Answer questions using uploaded documents |
| Version control | Git and GitHub | Source code and project documentation |
| Containerisation | Docker | Package application services |

The system will use a modular architecture in which the frontend, backend and AI service operate as separate components and communicate through APIs.

Existing open-source libraries and pretrained models will reduce the need to develop AI algorithms entirely from scratch.

**Conclusion:** The project is technically feasible, provided that suitable models, computing resources and integration methods are selected according to the available hardware and project requirements.

## 2. Economic Feasibility

The project can be developed primarily using free and open-source software, reducing initial development expenses.

| Resource | Proposed Platform or Tool | Expected Cost |
|---|---|---|
| Code editor | Visual Studio Code | Free |
| Frontend development | React.js, Tailwind CSS | Free |
| Backend development | Node.js, Express.js | Free |
| Database | MongoDB Atlas Free Tier | Free within limits |
| AI/NLP libraries | Hugging Face Transformers, Sentence-Transformers | Free and open source |
| Document processing | PyMuPDF, python-docx | Free |
| Version control | Git and GitHub | Free within plan limits |
| AI experimentation | Google Colab Free Tier | Free within usage limits |
| Hosting | Free-tier hosting services | Free within usage limits |
| Domain name | Optional custom domain | May require payment |

Potential expenses may arise from increased cloud storage, AI API usage, computing requirements or purchasing a custom domain.

The initial prototype will prioritise free-tier resources and locally available computing facilities wherever practical.

**Conclusion:** The project is economically feasible as an academic prototype because its core technologies and development tools are available without mandatory licensing costs. Free-tier limitations will need to be considered.

## 3. Operational Feasibility

Note AI is intended to provide a simple and accessible interface for students, teachers and administrators.

The system will support the following operations:

- Students can upload learning materials and obtain AI-generated summaries.
- Students can generate practice questions and ask questions about their documents.
- Students can attempt assessments and receive estimated marks and feedback.
- Teachers can upload learning materials and create assessments.
- Teachers can define reference answers and assessment rubrics.
- Teachers can review automated assessment results and adjust marks.
- Administrators can manage users and monitor the platform.

The system will be designed with a responsive interface so that users can access its main functions through desktop and mobile browsers.

Basic technical knowledge will be sufficient to operate the platform.

**Conclusion:** The project is operationally feasible because its intended functions address common learning and assessment activities and can be accessed through a web interface.

## 4. Schedule Feasibility

The project will be developed in stages according to the academic project phases.

| Phase | Major Activities | Expected Deliverables |
|---|---|---|
| Phase 0 | Domain study, literature review, research gap, feasibility analysis and proposal preparation | Approved project proposal |
| Phase 1 | Requirements analysis, SRS, system architecture, database design and diagrams | System design documentation |
| Phase 2 | Frontend, backend, AI service development and integration | Functional application prototype |
| Phase 3 | Testing, AI evaluation, performance analysis and improvements | Tested application and evaluation report |
| Final Submission | Documentation, presentation, demonstration and viva preparation | Final project submission |

Development will follow an iterative approach, allowing individual modules to be implemented and tested before integrating them into the complete application.

The project will prioritise essential features first, followed by additional improvements if sufficient time is available.

**Conclusion:** The project is schedule-feasible if development is divided into manageable modules, progress is monitored regularly and advanced features are prioritised according to academic deadlines.

## 5. Legal and Ethical Feasibility

The proposed system will process educational documents and student assessment data. Therefore, appropriate legal and ethical considerations must be followed.

The following measures will be considered:

1. **Data Privacy:** User information and uploaded educational documents must be handled securely.
2. **Authentication:** Access to student, teacher and administrator functions must be restricted according to user roles.
3. **Document Copyright:** Users should upload documents they are authorised to use. Copyrighted educational materials should not be distributed without permission.
4. **AI Transparency:** Users should be informed that generated summaries, questions, answers and marks may contain errors.
5. **Assessment Fairness:** Automated marks should be treated as estimates rather than unquestionable final grades.
6. **Teacher Supervision:** Teachers should be able to review and adjust assessment results.
7. **Data Security:** Sensitive information, passwords and API credentials must be protected.
8. **Responsible AI Usage:** The system should be designed to minimise misleading feedback, unsupported answers and unfair assessment outcomes.

**Conclusion:** The project is ethically feasible provided that appropriate data protection, copyright, security and human-supervision measures are implemented.

## 6. Overall Feasibility Conclusion

Based on the technical, economic, operational, schedule, and legal and ethical assessments, the proposed Note AI system is considered feasible as an academic software development project.

The use of existing open-source technologies, pretrained AI models, modular application architecture and free development tools makes it possible to develop an initial working prototype within the available academic resources.

However, the performance of AI-based functions will depend on model selection, computing resources, input document quality and the availability of suitable evaluation data.

The project will therefore prioritise the development of core functionalities and evaluate their effectiveness through testing and teacher-reviewed assessment results.