import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "AI/ML Engineer Intern",
    company: "Thynk Technology India",
    location: "Pune",
    period: "Aug 2025 – Mar 2026",
    bullets: [
      "Built a production multilingual voice billing system (English, Hindi, Marathi) in Python, integrating voice and language models behind backend services. It reduced cashier processing time by ~40% and extended access to non-English retail operators.",
      "Architected a centralized FastAPI backend orchestrating 4+ model workflows for an AI chat platform, consolidating siloed API calls into a single orchestration layer and cutting inter-service latency.",
      "Wrote API documentation and internal engineering runbooks for the orchestration layer, standardizing onboarding for new interns and team members.",
      "Built reading-evaluation and chapter-wise reward-generation backend modules for a learning platform, with validation checks on grading logic, automating assessment at 1,000+ interactions per month and eliminating manual grading.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Edu-versity",
    location: "Remote",
    period: "Feb 2025 – Mar 2025",
    bullets: [
      "Delivered 3 end-to-end SQL analytics projects on real-world datasets, with automated query pipelines that turned multi-hour manual analysis into repeatable runs and produced executive-ready insight reports.",
      "Built ETL pipelines integrating 5+ heterogeneous data sources, improving data quality and reducing pipeline failures through structured transformation and validation layers.",
      "Documented pipeline architecture and validation logic in a shared knowledge base, and coordinated daily standups and async updates with a fully remote team.",
    ],
  },
  {
    role: "Data Visualization Intern",
    company: "Anudip Foundation",
    location: "Pune",
    period: "Aug 2024 – Mar 2025",
    bullets: [
      "Designed 4+ interactive Power BI dashboards that replaced weekly manual Excel reports, enabling same-day KPI-driven decisions for non-technical stakeholders.",
      "Cleaned and transformed 50,000+ raw records with Python (Pandas, Matplotlib) and EDA, removing inconsistencies that had skewed KPI outputs.",
    ],
  },
];

