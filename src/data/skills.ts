import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "SQL", "C", "C++", "HTML", "CSS"],
  },
  {
    category: "AI/ML",
    skills: [
      "LLMs", "RAG", "LangChain", "LangGraph", "Prompt Engineering",
      "Fine-tuning", "NLP", "Vector Embeddings", "Deep Learning",
      "CNNs", "RNNs", "LSTMs", "Transformers", "Transfer Learning",
      "Feature Engineering", "Model Evaluation", "Scikit-learn",
      "XGBoost", "LightGBM", "SHAP", "PyTorch", "TensorFlow",
      "Keras", "HuggingFace Transformers", "ONNX",
    ],
  },
  {
    category: "Backend",
    skills: [
      "FastAPI", "REST API Design", "API Documentation",
      "Runbooks", "Orchestration Workflows", "Streamlit",
    ],
  },
  {
    category: "Data",
    skills: [
      "Pandas", "NumPy", "Matplotlib", "Power BI", "Excel",
      "ETL Pipelines", "PostgreSQL", "MySQL", "SQL Server",
      "SQLite", "Redis", "ChromaDB",
    ],
  },
  {
    category: "Cloud & Tools",
    skills: [
      "Docker", "Git/GitHub", "MLflow", "Optuna",
      "AWS", "Microsoft Azure", "Azure AI",
      "UiPath", "Power Automate",
    ],
  },
];

export const learningNow = ["JavaScript (ES6+)", "React.js", "Next.js"];

export const workStyle = [
  "Cross-functional collaboration",
  "Clear technical communication",
  "Ownership and accountability",
  "Adaptability",
];
