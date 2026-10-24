# Khushi Pawar: Portfolio Text (Final)

All copy for the site, in page order. Text in [brackets] is a link or detail still to fill in before launch.

---

## 0. Site basics

- **Browser title:** Khushi Pawar | AI/ML Engineer & Python Developer
- **Meta description:** AI/ML Engineer and Python Developer specializing in production GenAI systems, multilingual NLP, and ML model serving with FastAPI.
- **Nav links:** Home · Projects · Experience · Skills · About · Contact · Resume (opens a modal)

---

## 1. Hero

- **Kicker (above the name, code-style):** `while True: learn(); build(); ship()`
- **Name:** Khushi Pawar
- **Rotating role line (typing animation):** AI/ML Engineer · Python Backend Developer · GenAI Builder
- **Subtext:** I build RAG pipelines, FastAPI backends, and ML models, and take them from experiment to production. Based in Pune, India.
- **Buttons:** View Projects · Resume
- **Quick links:** GitHub · LinkedIn · Email
- **Stats strip:**
  - 5 end-to-end AI/ML projects
  - 3 languages in my NLP work: English, Hindi, Marathi
  - 4 internships
  - CGPA 8.4
- **Status line:** Open to AI/ML Engineer and Python Developer roles

---

## 2. Projects

- **Section heading:** Projects
- **Subtext:** Five projects I built end to end. Each one starts with a problem.
- **Card layout:** category tag, date, story, stack chips, and two buttons: View Live · GitHub

### 2.1 RiskGuard AI
- **Category:** Fraud Detection
- **Date:** Aug 2026 – Sep 2026
- **One-liner:** Card-fraud detection that explains why a transaction was flagged.
- **Why I built it:** Fraud is rare, so a model can look accurate while missing the cases that cost money. I wanted to optimize for the cost of mistakes, not just the headline score.
- **What it does:** It scores card transactions and returns the top 3 reason codes for each one, through an inference engine with a Streamlit demo UI.
- **How I built it:** I compared SMOTE, class weighting, and undersampling, tuned XGBoost and LightGBM with stratified 5-fold cross-validation, and set the decision threshold with cost-sensitive optimization against PR-AUC and Recall@Precision. SHAP provides both global and per-transaction explanations.
- **Stack:** Python · XGBoost · LightGBM · SHAP · Scikit-learn · Streamlit
- **GitHub:** https://github.com/khushipawar-ux/riskguard-ai
- **Live demo:** [link]

### 2.2 RAG-Powered Document Q&A API
- **Category:** Generative AI
- **Date:** Apr 2026
- **One-liner:** Ask questions about your own PDFs and get answers grounded in them.
- **Why I built it:** LLMs answer confidently even when they're wrong. I wanted answers tied to real documents, and a measured comparison showing that retrieval actually helps.
- **What it does:** Upload PDFs, then ask questions through an `/ask` endpoint and get grounded answers.
- **How I built it:** PDFs are chunked, embedded with sentence-transformers, and stored in ChromaDB. The retrieved context goes to an LLM to generate the answer. I benchmarked RAG against a plain LLM on a domain-specific test set to measure the accuracy improvement.
- **Stack:** Python · FastAPI · LangChain · ChromaDB · OpenAI API · Streamlit
- **GitHub:** https://github.com/khushipawar-ux/RAG-Powered-Document-Q-A-API
- **Live demo:** [link]

### 2.3 Multilingual NLP Intent Classifier
- **Category:** NLP
- **Date:** Mar 2026 – Apr 2026
- **One-liner:** An intent classifier that understands Hindi, Marathi, and English.
- **Why I built it:** Most NLP demos stop at English. I wanted to see how well one model handles the languages I speak.
- **What it does:** It takes a message in any of the three languages and returns the intent label and a confidence score through a REST API.
- **How I built it:** I fine-tuned MuRIL, a multilingual BERT model, on an intent dataset spanning Hindi, Marathi, and English, and served it with FastAPI.
- **Stack:** Python · HuggingFace Transformers · MuRIL · PyTorch · FastAPI
- **GitHub:** https://github.com/khushipawar-ux/Multilingual-NLP-Sentiment-Intent-Classifier
- **Live demo:** [link]

### 2.4 SQL Analytics Engine with AI-Generated Insights
- **Category:** GenAI · Data
- **Date:** Apr 2026 – May 2026
- **One-liner:** Ask a database a question in plain English and get the answer plus a written insight.
- **Why I built it:** Most people who need data can't write SQL, and LLM-written queries can be wrong or unsafe if nobody checks them.
- **What it does:** You type a question, an agent turns it into validated SQL, runs it against a real dataset, and an LLM summarizes what the results mean, all through a `/query` endpoint.
- **How I built it:** A LangChain agent handles query generation and validation before anything is executed, with FastAPI and SQLite behind it.
- **Stack:** Python · LangChain · FastAPI · SQLite · OpenAI API
- **GitHub:** https://github.com/khushipawar-ux/SQL-Analytics-Engine-with-AI-Generated-Insights
- **Live demo:** [link]

### 2.5 Image Classifier with Transfer Learning & ONNX
- **Category:** Computer Vision
- **Date:** Jul 2026
- **One-liner:** An image classifier taken all the way from training to a lightweight API.
- **Why I built it:** I wanted to cover the full path, not just training: fine-tune, optimize, and serve.
- **What it does:** Send an image to the `/classify` endpoint and get a prediction back.
- **How I built it:** I fine-tuned ResNet-50 with transfer learning on a domain-specific image dataset, converted the model to ONNX for lightweight inference, served it with FastAPI, and reviewed misclassified samples to understand where it fails.
- **Stack:** Python · PyTorch · ResNet-50 · ONNX · FastAPI
- **GitHub:** https://github.com/khushipawar-ux/Image-Classifier-with-Transfer-Learning
- **Live demo:** [link]

- **Button under the section:** See all repositories on GitHub (https://github.com/khushipawar-ux)

---

## 3. Experience

- **Section heading:** Experience
- **Subtext:** Four internships across ML engineering, data science, data visualization, and automation.

### AI/ML Engineer Intern: Thynk Technology India
Pune · Aug 2025 – Mar 2026
- Built a production multilingual voice billing system (English, Hindi, Marathi) in Python, integrating voice and language models behind backend services. It reduced cashier processing time by ~40% and extended access to non-English retail operators.
- Architected a centralized FastAPI backend orchestrating 4+ model workflows for an AI chat platform, consolidating siloed API calls into a single orchestration layer and cutting inter-service latency.
- Wrote API documentation and internal engineering runbooks for the orchestration layer, standardizing onboarding for new interns and team members.
- Built reading-evaluation and chapter-wise reward-generation backend modules for a learning platform, with validation checks on grading logic, automating assessment at 1,000+ interactions per month and eliminating manual grading.

### Data Science Intern: Edu-versity
Remote · Feb 2025 – Mar 2025
- Delivered 3 end-to-end SQL analytics projects on real-world datasets, with automated query pipelines that turned multi-hour manual analysis into repeatable runs and produced executive-ready insight reports.
- Built ETL pipelines integrating 5+ heterogeneous data sources, improving data quality and reducing pipeline failures through structured transformation and validation layers.
- Documented pipeline architecture and validation logic in a shared knowledge base, and coordinated daily standups and async updates with a fully remote team.

### Data Visualization Intern: Anudip Foundation
Pune · Aug 2024 – Mar 2025
- Designed 4+ interactive Power BI dashboards that replaced weekly manual Excel reports, enabling same-day KPI-driven decisions for non-technical stakeholders.
- Cleaned and transformed 50,000+ raw records with Python (Pandas, Matplotlib) and EDA, removing inconsistencies that had skewed KPI outputs.

---

## 4. Skills

- **Section heading:** Tech Stack
- **Filter tabs:** All · Languages · AI/ML · Backend · Data · Cloud & Tools

- **Languages:** Python, SQL, C, C++, HTML, CSS
- **AI / ML:** LLMs, RAG, LangChain, LangGraph, prompt engineering, fine-tuning, NLP, vector embeddings, deep learning (CNNs, RNNs, LSTMs, Transformers), transfer learning, feature engineering, model evaluation, Scikit-learn, XGBoost, LightGBM, SHAP, PyTorch, TensorFlow, Keras, HuggingFace Transformers, ONNX
- **Backend & APIs:** FastAPI, REST API design, API documentation and runbooks, orchestration workflows, Streamlit
- **Data:** Pandas, NumPy, Matplotlib, Power BI, Excel, ETL pipelines, PostgreSQL, MySQL, SQL Server, SQLite, Redis, ChromaDB
- **Cloud & Tools:** Docker, Git/GitHub, MLflow, Optuna, AWS, Microsoft Azure, Azure AI, UiPath, Power Automate
- **Currently learning:** JavaScript (ES6+), React.js, Next.js
- **How I work:** cross-functional collaboration, clear technical communication, ownership and accountability, adaptability

---

## 5. About

- **Section heading:** About Me
- **Body:** I'm an AI/ML engineer and Python developer from Pune. I studied Computer Engineering at SPPU, graduating in 2025 with a CGPA of 8.4, and I've spent the last couple of years learning by building: four internships and five end-to-end projects. At Thynk Technology India I worked on production AI systems, from multilingual voice features to LLM-powered backends. I like the part of ML that starts after the notebook: making models reliable, explainable, and easy to call from an API. I was also elected College President of the Students Committee, leading initiatives across a 200+ student body. Right now I'm learning JavaScript and Next.js so I can build AI products end to end.

---

## 6. Education 

- **Section heading:** Education

**Education**
- **B.E. Computer Engineering**: Shree Ramchandra College of Engineering, Pune (SPPU) · Aug 2022 – Jun 2025 · CGPA 8.4, First Class with Distinction
- **Diploma in Computer Technology**: Government Polytechnic Ahmednagar (MSBTE) · Aug 2019 – Apr 2022 · 85.26%, First Class with Distinction

---

## 7. Certifications

- **Section heading:** Certifications

**Certifications** (each with a "View Credential" link: [add URLs])
- Deep Learning Specialization: DeepLearning.AI (Andrew Ng)
- Machine Learning Specialization: DeepLearning.AI & Stanford Online
- Google Data Analytics Professional Certificate (Foundations): Google & Coursera
- MS SQL Server Certification (Microsoft Certified Database Administrator): Edureka & Microsoft

---

## 8. Profiles

- GitHub: https://github.com/khushipawar-ux
- LinkedIn: https://linkedin.com/in/khushipawar12
- Hugging Face: [optional, add once your demos are live]

---

## 9. Resume modal

- **Title:** My Resume
- **Tabs:** AI/ML Engineer · Python Developer
- **Buttons:** Download PDF (one per tab)
- **Files:** Khushi_Pawar_AIML_Resume.pdf · Khushi_Pawar_Python_Developer_Resume.pdf

---

## 10. Closing banner (near the end of the page, above Contact)

- **Big text:** Your model works in a notebook. I make it work in production.
- **Button:** Get in touch

---

## 11. Contact

- **Heading:** Let's build something
- **Body:** I'm looking for AI/ML and Python developer roles. If you're working on RAG, NLP, or ML in production, I'd like to hear from you.
- **Email:** pawarkhushi.1204@gmail.com
- **Location:** Pune, Maharashtra, India
- **Buttons:** Send Email · LinkedIn · GitHub

---

## 12. Footer

© 2026 Khushi Pawar. Built with Next.js and Tailwind CSS.

---

## Before launch

- Add a live demo link for each project (Hugging Face Spaces or Streamlit Community Cloud), or remove the "View Live" button on cards without one.
- Add credential URLs for the four certifications.
- Put both resume PDFs in `public/resume/`.
- Add a one-line description and topics to each GitHub repo, and check that each README has a screenshot, run instructions, and results.
- Update your GitHub profile README: the Thynk internship is still listed as current, and it links Instagram and Pinterest.
- Read each "Why I built it" line and edit any that doesn't match your real motivation.