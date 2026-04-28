// Update GITHUB_USERNAME to your actual GitHub handle
export const GITHUB_USERNAME = "prudhvi2k24";

export const personalInfo = {
  name: "Prudhvi S Chundru",
  title: "Generative AI & ML Engineer",
  location: "Dallas, TX",
  email: "prudhvichundru01@gmail.com",
  phone: "(806) 559-6739",
  github: `https://github.com/${GITHUB_USERNAME}`,
  linkedin: "https://www.linkedin.com/in/prudhvi-s-chundru/",
  summary:
    "Generative AI and ML Engineer with 6+ years of experience building and productionizing LLM and Retrieval-Augmented Generation (RAG) systems in regulated enterprise environments. Architected AI platforms improving retrieval accuracy by 27% and reducing manual workflows by 32% across 12M+ monthly financial transactions. Expert in deploying scalable, low-latency AI microservices achieving sub-1.8s latency and 99.9% uptime across AWS, Azure, and GCP.",
};

export const stats = [
  { label: "Years Experience", value: "6+", suffix: "" },
  { label: "Monthly Transactions", value: "12M", suffix: "+" },
  { label: "Healthcare Docs Indexed", value: "1.8M", suffix: "+" },
  { label: "Uptime SLA", value: "99.9", suffix: "%" },
];

export const skills: Record<string, string[]> = {
  "Generative AI & LLM": [
    "LangChain", "LangGraph", "LlamaIndex", "AutoGen", "RAG",
    "Prompt Engineering", "Agentic Workflows", "LoRA/PEFT Fine-Tuning",
    "OpenAI GPT-4", "Anthropic Claude", "Transformers", "BERT",
  ],
  "Programming": ["Python", "SQL", "Java", "Bash"],
  "Data Engineering": [
    "ETL Pipelines", "Apache Spark", "PySpark", "Airflow",
    "Azure Databricks", "Pandas", "NumPy", "Data Governance",
  ],
  "Databases & Warehousing": [
    "PostgreSQL", "Snowflake", "Amazon Redshift", "Google BigQuery", "MongoDB",
  ],
  "Vector & Graph DBs": [
    "Pinecone", "FAISS", "Qdrant", "pgvector", "Vertex AI Vector Search", "Neo4j",
  ],
  "Cloud Platforms": [
    "AWS (S3, Glue, SageMaker, Bedrock)",
    "Azure (Databricks, ML, IL5)",
    "GCP (Vertex AI, BigQuery, GKE)",
  ],
  "Backend & APIs": [
    "FastAPI", "REST APIs", "gRPC", "Microservices", "Docker", "Kubernetes",
  ],
  "MLOps & DevOps": [
    "MLflow", "CI/CD", "GitHub Actions", "Jenkins",
    "Terraform", "Model Monitoring", "Drift Detection",
  ],
};

export const experience = [
  {
    company: "U.S. Bank",
    role: "AI / Generative AI Engineer – Enterprise AI Platforms",
    period: "Mar 2025 – Present",
    bullets: [
      "Architected a scalable Generative AI platform with LLM reasoning, RAG, and multi-agent orchestration across 12M+ monthly financial transactions, accelerating AI-driven workflows by 32%.",
      "Optimized hybrid RAG pipelines using LangChain, LlamaIndex, and cross-encoder reranking, increasing multi-domain retrieval relevance by 27%.",
      "Built multi-agent systems using LangGraph and AutoGen, improving multi-step task completion accuracy from 68% to 86%.",
      "Engineered AI microservices achieving sub-1.8s inference latency and 99.9% uptime, cutting release cycles from 2 hours to 20 minutes.",
      "Developed automated LLM/RAG evaluation frameworks reducing production AI defects by 25%.",
    ],
    tech: ["Python", "LangChain", "LangGraph", "LlamaIndex", "AutoGen", "OpenAI GPT-4", "FastAPI", "Docker", "Kubernetes", "Pinecone", "AWS", "MLflow"],
  },
  {
    company: "Health Care Service Corporation",
    role: "AI / ML Engineer",
    period: "May 2024 – Mar 2025",
    bullets: [
      "Led deployment of a PHI-compliant Generative AI retrieval platform indexing 1.8M+ clinical documents, reducing manual search time by 45%.",
      "Architected ETL pipelines with semantic chunking and automated PHI redaction, improving data throughput by 38%.",
      "Applied LoRA/PEFT fine-tuning across Azure OpenAI, Vertex AI, and Hugging Face, reducing model degradation incidents by 40%.",
      "Achieved 100% regulatory compliance with audit-ready data processing pipelines.",
      "Engineered containerized deployments (Docker + AKS) with 99.95% deployment success rate.",
    ],
    tech: ["Python", "Azure OpenAI", "Vertex AI", "Hugging Face", "LoRA/PEFT", "AWS Glue", "Snowflake", "MLflow", "Docker", "AKS", "Qdrant", "pgvector"],
  },
  {
    company: "Tata Consultancy Services (TCS)",
    role: "Data Engineer / Machine Learning Engineer",
    period: "Jan 2021 – Dec 2023",
    bullets: [
      "Spearheaded redesign of a distributed fraud detection platform processing 2TB+ daily transactions, improving throughput by 25%.",
      "Deployed ensemble ML models (XGBoost, LightGBM) with threshold calibration, reducing false positives by 18%.",
      "Led cloud migration of legacy pipelines to AWS Redshift ensuring 99.8% data accuracy.",
      "Optimized ML training on AWS SageMaker, reducing training time by 40% and accelerating experimentation 3×.",
    ],
    tech: ["Python", "SQL", "AWS Glue", "AWS Redshift", "SageMaker", "XGBoost", "LightGBM", "PySpark", "Apache Spark", "Airflow"],
  },
  {
    company: "IBM",
    role: "Data Engineer / ML Engineer Intern",
    period: "Jan 2019 – Dec 2020",
    bullets: [
      "Deployed enterprise anomaly detection pipelines using PySpark and REST/gRPC APIs, reducing latency by 50%.",
      "Automated infrastructure provisioning via Terraform, reducing manual deployment effort by 60%.",
      "Built AWS CloudWatch monitoring frameworks, improving pipeline reliability and cutting failure resolution time by 45%.",
    ],
    tech: ["Python", "PySpark", "REST APIs", "gRPC", "MLflow", "AWS CloudWatch", "Terraform", "Jenkins"],
  },
];

export const featuredProjects = [
  {
    name: "Intelligent Document Retrieval & QA System",
    subtitle: "RAG AI Assistant",
    description:
      "Hybrid RAG system combining dense embeddings (FAISS) and lexical retrieval, supporting multi-domain document search across 500K+ documents with sub-1s query latency.",
    highlights: [
      "Benchmarked OpenAI, BGE-large, E5 embeddings — improved Precision@5 by 18% via cross-encoder reranking",
      "LoRA fine-tuning + containerized FastAPI on Kubernetes, 99.9% uptime, 200+ concurrent users",
      "Reduced hallucination rate by 22%, end-to-end retrieval accuracy of 91%",
    ],
    tech: ["LangChain", "LlamaIndex", "FAISS", "OpenAI", "Hugging Face", "PEFT", "FastAPI", "Docker", "Kubernetes", "Pinecone", "MLflow"],
    github: `https://github.com/${GITHUB_USERNAME}`,
  },
  {
    name: "Hope Speech Detection",
    subtitle: "Transformer-based NLP System",
    description:
      "Multi-class NLP classifier trained on 50K+ labeled social media samples to detect hope speech under noisy real-world conditions, achieving 87% classification accuracy.",
    highlights: [
      "Addressed 1:6 class imbalance with weighted cross-entropy and focal loss strategies",
      "Benchmarked TF-IDF, BiLSTM, BERT, RoBERTa — improved macro-F1 by 12% over baseline",
      "Dockerized FastAPI inference service reducing average inference time by 35%",
    ],
    tech: ["PyTorch", "Hugging Face", "BERT", "RoBERTa", "BiLSTM", "FastAPI", "Docker", "scikit-learn"],
    github: `https://github.com/${GITHUB_USERNAME}`,
  },
];

export const education = [
  {
    degree: "Master of Science, Computer Science",
    school: "Texas Tech University",
    period: "Jan 2024 – Dec 2025",
    location: "Texas, USA",
  },
  {
    degree: "Bachelor of Technology, Electronics & Communication Engineering",
    school: "Pragati Engineering College",
    period: "May 2016 – Dec 2020",
    location: "India",
  },
];

export const certifications = [
  { name: "AWS Solutions Architect Associate", issuer: "Amazon Web Services", icon: "☁️" },
  { name: "Meta Back-End Developer", issuer: "Meta", icon: "⚙️" },
  { name: "Linux Fundamentals", issuer: "Linux Foundation", icon: "🐧" },
];
