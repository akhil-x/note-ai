# Note AI

### AI-Powered Smart Learning and Automated Assessment System

**Learn smarter. Assess better.**

Note AI is a proposed web-based educational platform designed to help students learn more effectively through AI-powered study assistance and automated assessment. The planned system will allow teachers to upload learning materials, generate assessments, evaluate student answers with AI assistance, and monitor academic performance.

## Project Information

| Field | Details |
|---|---|
| Project Name | Note AI |
| Official Project Title | AI-Powered Smart Learning and Automated Assessment System |
| Programme | BCA Honours |
| Semester | Semester 6 |
| Institution | KMM College of Arts and Science |
| University | Mahatma Gandhi University |
| Project Type | Individual Academic Project |

## Objectives

- Simplify learning through AI-generated summaries.
- Extract important concepts and keywords from study materials.
- Generate questions from uploaded educational documents.
- Provide document-based question answering.
- Automate the preliminary evaluation of descriptive answers.
- Give students useful feedback on their performance.
- Help teachers manage assessments and review AI-generated evaluations.

## Main Features

### Student
- Access learning materials.
- Generate summaries and important notes.
- Ask questions about uploaded study materials.
- Attempt assessments.
- Submit descriptive answers.
- View marks, feedback, and performance reports.

### Teacher
- Upload PDF, DOCX, and TXT documents.
- Generate summaries and questions.
- Create and manage assessments.
- Set reference answers and marking rubrics.
- Review AI-assisted answer evaluations.
- Monitor student performance.

### Admin
- Manage users and roles.
- Monitor platform activity.
- Manage system-level settings.

### AI and NLP
- Document text extraction.
- Text summarisation.
- Keyword and concept extraction.
- Automatic question generation.
- Retrieval-Augmented Generation (RAG).
- Semantic similarity analysis.
- Rubric-based answer evaluation.

## Technology Stack
The following technologies are planned for the development of Note AI. Final model and library selections may be refined based on experimental results and implementation feasibility.

| Component | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| AI Service | Python |
| NLP / ML | Hugging Face Transformers, Sentence-Transformers |
| Document Processing | PyMuPDF, python-docx |
| Version Control | Git, GitHub |
| Containerisation | Docker, Docker Compose |

## High-Level Architecture

```text
             STUDENT / TEACHER / ADMIN
                       |
                       v
                React Frontend
                       |
                       v
              Node.js + Express API
                 /           \
                v             v
          MongoDB Atlas    Python AI Service
                                |
                      NLP / ML Processing
                                |
                --------------------------------
                |              |               |
             Summary       Question         Answer
             Generation    Generation      Evaluation
                |              |               |
                --------------------------------
                                |
                                v
                       Results and Feedback
                                |
                                v
                        React Frontend
```

The architecture follows a modular approach, separating the frontend, backend, database, and AI processing components. The Node.js backend manages application logic and communication with the Python AI service, while MongoDB Atlas stores application data.
