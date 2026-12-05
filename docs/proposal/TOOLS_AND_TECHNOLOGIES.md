# Tools and Technologies

## 1. Programming Languages

| Language | Purpose |
|---|---|
| JavaScript | Frontend and backend development |
| Python | AI, Machine Learning and NLP processing |
| HTML5 | Web page structure |
| CSS3 | Web page styling |
| SQL (optional) | Database query concepts, if required for experimentation |

## 2. Frontend Technologies

| Technology | Purpose |
|---|---|
| React.js | Develop interactive user interfaces |
| Tailwind CSS | Responsive and modern UI styling |
| HTML5 | Structure application pages |
| CSS3 | Additional styling |
| JavaScript (ES6+) | Application logic and interactions |
| Axios or Fetch API | Communicate with backend APIs |
| React Router | Navigation and routing |

## 3. Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Develop REST APIs and backend services |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication and session authorisation |
| bcrypt | Password hashing |
| Multer | Handle document uploads |
| CORS | Manage cross-origin requests |

## 4. Artificial Intelligence and Machine Learning

| Technology / Library | Purpose |
|---|---|
| Python | Main AI development language |
| Hugging Face Transformers | Use pretrained Transformer models |
| PyTorch | Deep learning framework |
| Sentence-Transformers | Generate sentence embeddings |
| Scikit-learn | Machine learning utilities and evaluation |
| NLTK | Natural Language Processing |
| KeyBERT | Extract important keywords |
| TF-IDF | Identify important terms based on document statistics |
| Cosine Similarity | Compare semantic vectors |

## 5. AI Models and Algorithms

The following models and algorithms are proposed for investigation.

| Model / Algorithm | Application in Note AI |
|---|---|
| BART | Text summarisation and possible question-generation experiments |
| T5 | Text-to-text tasks, including question generation |
| Sentence-BERT | Semantic similarity between student and reference answers |
| Retrieval-Augmented Generation (RAG) | Document-grounded question answering |
| TF-IDF | Keyword extraction and coverage analysis |
| Cosine Similarity | Semantic vector comparison |
| Rule-based and rubric-based scoring | Evaluate answer coverage against assessment criteria |

The final model selection will depend on performance, resource requirements, model availability and experimental results.

## 6. Document Processing Technologies

| Library | Purpose |
|---|---|
| PyMuPDF | Extract text from PDF files |
| python-docx | Read DOCX documents |
| Python built-in file handling | Process TXT documents |
| Regular Expressions | Clean and preprocess extracted text |
| NLTK | Sentence and word tokenisation |

For scanned PDF documents, OCR may be investigated as a future enhancement if required.

## 7. Database Technologies

**Primary database: MongoDB Atlas**

MongoDB will store:

- User accounts and roles.
- Uploaded document metadata.
- Document processing information.
- Generated summaries.
- Generated questions and answers.
- Assessments and rubrics.
- Student submissions.
- Assessment results.
- Teacher feedback.

**Vector storage for RAG:**

A vector database or vector index will be needed to store and retrieve document embeddings.

The following options will be evaluated:

| Technology | Purpose |
|---|---|
| FAISS | Efficient similarity search over vector embeddings |
| ChromaDB | Store and retrieve document embeddings |
| MongoDB Atlas Vector Search | Perform vector search using MongoDB Atlas |

One option will be selected based on compatibility, resource requirements and ease of integration. We do not need to use all three.

## 8. Development and Version Control Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Code editor and development environment |
| Git | Version control |
| GitHub | Source code and documentation repository |
| Postman | API development and testing |
| npm | JavaScript package management |
| pip | Python package management |
| Docker | Containerisation and application packaging |
| Docker Compose | Manage multiple application services |
| Google Colab | AI model experimentation and GPU access |

## 9. Testing and Evaluation Tools

| Tool / Library | Purpose |
|---|---|
| Jest or Vitest | JavaScript testing |
| Supertest | Backend API testing |
| Pytest | Python unit testing |
| Postman | API testing |
| ROUGE | Evaluate summarisation quality |
| Scikit-learn Metrics | Calculate precision, recall, F1-score, MAE and RMSE |
| Manual Teacher Evaluation | Assess question quality, answer accuracy and feedback usefulness |

## 10. Proposed Technology Stack Summary

| Layer | Selected / Proposed Technologies | Purpose |
|---|---|---|
| Frontend | React.js, Tailwind CSS | Interactive and responsive web application |
| Backend | Node.js, Express.js | REST APIs, authentication and business logic |
| AI / ML | Python, PyTorch, Hugging Face | NLP, summarisation, question generation and answer evaluation |
| Database | MongoDB Atlas | Application data and document metadata |
| Vector Search | FAISS / ChromaDB / MongoDB Atlas Vector Search | Document embedding retrieval for RAG |
| Development | VS Code, Git, GitHub, Docker | Development, version control and deployment preparation |

## 11. Conclusion

The proposed Note AI system will use a combination of modern web development technologies, database systems and AI/ML libraries.

React.js and Tailwind CSS will be used for the frontend, while Node.js and Express.js will handle backend operations. Python will be used for AI and NLP processing, with MongoDB Atlas serving as the primary database.

Pretrained Transformer models, sentence embeddings, retrieval techniques and assessment algorithms will be investigated to implement the intelligent learning and automated assessment features.

The final selection of AI models and supporting libraries will be confirmed during implementation and experimentation.